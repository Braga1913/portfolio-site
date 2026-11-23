---
title: Theming ImGui with RAII scopes
date: 2026-11-23
excerpt: ImGui gives you global mutable style and nothing else. Treating a style as a resource a scope owns for its duration turns styling from bookkeeping into a structural guarantee.
tags:
  - ImGui
  - C++
  - Theming
  - Rygnome
---

How do you keep a UI's styling from leaking between panels when the style itself is one global blob?

ImGui has no styling structure. Style lives in a single global `ImGuiStyle`, every widget reads it at draw time, and if you want one panel to look different you push values by hand and pop them back. Fine for a toy. For an editor with docked panels, nested children and popups, it's a bookkeeping problem that quietly fails: an early return skips a pop, a nested scope unwinds in the wrong order, and style bleeds into whatever draws next.

## The problem with global style

The real issue wasn't any one bug. I was treating style as something you *set*, when it behaves like something that *exists for a while and then ends*.

## Reframing style as a resource

A localized style has a natural boundary — the region of the frame it governs. That boundary is a lexical scope, and C++ already has an idiom for state whose lifetime is tied to a scope: a resource. So I rebuilt the layer around it.

> A style scope owns the style state for its duration — entering acquires it, leaving releases it, and the destructor unwinds deterministically so release stays symmetric with acquisition, early return or exception included.

The caller never writes a pop.

## What a scope has to own

The hard part is that "style" isn't one thing. Colors and most vars are pushable; ImGui keeps the stack. But some fields have no `PushStyleVar` equivalent, so a scope has to save the previous value itself and write it back on exit. Fonts ride their own stack.

Destruction has to reverse acquisition exactly, or the stack drifts and the next frame starts from a corrupted baseline — and the corruption shows up three widgets later, not where you caused it.

Nesting adds the priority rule: a narrower scope overrides only what it defines; everything else falls through. Reads the same way it draws.

## Declarative styles and tradeoffs

The declarative half keeps *what* a style is out of the call sites:

```yaml
styles:
  button.danger:
    inherits: [button.base]
    colors:
      Button: "#C0392B"
      ButtonHovered: "#E74C3C"
```

```cpp
{
    ScopedStyle danger(theme, "button.danger");
    if (ImGui::Button("Delete")) { /* ... */ }
}
```

A missing style is a no-op, so themes stay partial. The same pattern wraps windows and child regions, so the matching `End` is never forgotten.

Some constraints I accepted on purpose: no hot reload; directly-mutated fields are global and not thread-safe; scopes must not outlive their frame; no palette interpolation.

**The hardest part wasn't the styling — it was finding the right ownership model. Once a scope owned the style for its duration, most of the bugs I'd chased stopped being possible.**

RAII didn't make theming clever. It made it boring, which is exactly what you want in the layer everything else draws on.

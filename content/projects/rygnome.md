---
title: Rygnome
role: Animation Programmer
year: 2026
summary: A C++ animation engine with an OpenGL 3.3 Core viewport, Assimp import, a deterministic frame tick, and a sequencer with record mode and multiple interpolation types.
stack:
  - C++
  - OpenGL 3.3 Core
  - Lua 5.4.7
cover: /projects/rygnome/cover.svg
gallery:
  - /projects/rygnome/cover.svg
  - /projects/rygnome/screenshot-01.png
  - /projects/rygnome/screenshot-02.png
  - /projects/rygnome/screenshot-03.png
---

## What Rygnome is

Rygnome is a C++17 / OpenGL 3.3 Core desktop editor with an ImGui shell, a YAML module system, and a Lua 5.4 scripting host. It is positioned as an animation engine — not a game engine and not a general-purpose renderer.

## Why use it

- **Dedicated animation tool.** The project is built around an animation workflow rather than broad DCC or game-engine feature breadth. The stated prime directive is ease of access and scalability.
- **Animator-first intent.** Design decisions are aimed at the animator's workflow rather than at matching Blender or Maya on feature count.
- **Separate editor and frame ticks.** The engine runs an Editor tick and a deterministic Frame tick as distinct update paths, keeping deterministic evaluation separate from editor updates.
- **Concrete tooling.** The build includes a PBR viewport for skinned meshes, Lua scripting with LSP completions, and undo/redo-backed editor commands.
- **Intent for later extensibility.** AI motion is planned as a non-destructive layer.

**Intended audience:** animators and riggers in game and film production.

## What it offers

**Stack.** C++, OpenGL 3.3 Core, GLFW, glad, ImGui + ImGuizmo, EnTT, Assimp, spdlog + fmt, yaml-cpp, Lua 5.4.7, stb_image, and a custom math library (no GLM).

**Architecture.** YAML module system with dependency ordering, `ServiceContext` injection, and a two-tick system with a separate Editor tick and deterministic Frame tick.

**Rendering.** PBR with GGX, Smith, and Fresnel-Schlick; directional, point, and rect lights; normal mapping; emissive and hemispheric ambient; a framebuffer pool; a render command buffer/queue; and uniform-location caching.

**Import and assets.** Thread-safe Assimp import with filters for `.gltf`, `.glb`, `.fbx`, `.obj`, `.dae`, and `.3ds`; skeletal mesh and skeleton extraction with inverse bind poses; binary `.rsm`, `.rskm`, `.rskel`, and `.rmat` assets, plus `.ranim` and `.rsq`.

**Scenes.** `.rpz` YAML scene serialization with a versioned schema (`version=1`) and two-pass entity loading.

**Editor panels.** Viewport, Details, Outliner, Content Browser, Console, Material Editor, World Settings, Sequencer, and Graph Editor (9 panels). VectorEditor is not implemented.

**Scripting.** Lua 5.4 with asynchronous execution and cancel hooks, scene/entity/component bindings, and LSP completions.

**Tooling.** Undo/redo with commands and transactions; thread pool, job graph, and parallel-for; console/log system; and an event bus with about 34 event types.

**Animation.** Keyframes, clips, tracks, layers, sampling, and frame-tick evaluation, including glTF animation import.

**Sequencer.** Frame ruler, track lanes, keyframe diamonds, scrubbing, keyframe dragging, record mode, Animation/CameraCut/Transform sections, and Step, Linear, Bezier, Auto, Plateau, Break, Flat, and Aligned interpolation with segment blending.

**Skinning and bones.** Shader-side skinning driven by a double-buffered RGBA32F bone-matrix texture, with skeleton visualization through `BoneRenderer`.

## Releases

**Current release: vertical slice.** The code contains the Build 3 animation and sequencer systems, alongside the rendering, import, asset, scene, editor, and scripting systems described above.

**Rigging is not implemented in the animation engine yet.** Build 3 is planned to end with rigging integrated with scripts and everything.

**Build milestones.** Build 1 (2026-06-22) and Build 2 (2026-06-26) are complete, and Build 3 animation/editor tooling is in progress.

## Next Release

**Retargetting:** Build 4 will offer an extensive retargetting system before integration of Nvidia Komodo and RGB Mocap.

**Baking Vertex Animation Maps:** Targetting optimized workflows, Vertex Animation Maps will also be part of build 4 release.

**Exporting Animations:** A multi engine optimized workflow for a export config including most dcc profiles is planned.

**Polish before beta:** A final performance test and closed testing beta release of the product will be destributed to known animators to track experience and criques of the product.

## Future plans

- AI motion as a non-destructive layer using NVIDIA Komodo (Apache-2.0), after the planned release dates.
- RGB mocap integration, explored as a separate skeleton feed to the evaluator.
- Build 4 as the final build before beta, containing the whole feature set except AI integrations, with export and polish work. A beta release follows. Target timing: Build 3 by end of 2026 or early 2027; Build 4 by mid-2027.

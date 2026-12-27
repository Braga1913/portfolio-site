---
title: XIAO Head Tracker Live Link
role: Animation Programmer
year: 2026
summary: An Unreal Engine plugin that reads OpenTrack / FreeTrack shared-memory head tracking into Live Link and drives a weighted bone chain, Persona preview, and CineCamera.
stack:
  - Unreal Engine
  - C++
  - Live Link
cover: /projects/xiao-head-tracker/cover.jpg
gallery:
  - /projects/xiao-head-tracker/head-tracking.mp4
  - /projects/xiao-head-tracker/cine-camera.mp4
---

## What XIAO Head Tracker Live Link is

XIAO Head Tracker Live Link is an Unreal Engine plugin that reads head tracking from OpenTrack's FreeTrack 2.0 Enhanced shared-memory output (`FT_SharedMem`) and publishes it as a Live Link Transform subject named `XIAO_HeadTracker`. Version 0.3.0 ships as a runtime module plus an editor module, and includes three consumers for the stream: a weighted bone-chain AnimGraph node, a Persona Live Link retarget asset, and a camera component for CineCamera actors.

## Why use it

- **Uses the FreeTrack block OpenTrack already publishes.** There is no custom streaming protocol; point it at `FT_SharedMem` (the default) and it pushes frames over Live Link.
- **Weighted bone chain, not a single head rotation.** Rotation is spread across any set of bones — for example `spine_02`, `neck_01`, and `head` — with per-bone weight and axis mapping.
- **Three consumers in one plugin.** Character animation in the Anim Graph, live preview in Persona, and CineCamera rotation or translation in game and Sequencer.
- **Handles the plumbing.** Reconnects to shared memory once per second, ignores duplicate FreeTrack data IDs, and exposes connection status in the Live Link panel.

**Intended audience:** animation programmers and virtual production artists using OpenTrack (FreeTrack output) with Unreal Engine.

## What it offers

**Live Link source.** Registered as `XIAO Head Tracker (FreeTrack)`. Reads the 60-byte FreeTrack 2.x layout — `DataID`, camera width and height, Yaw/Pitch/Roll, X/Y/Z, and raw values — and converts FreeTrack coordinates (X right, Y up, Z back) into Unreal's (X forward, Y right, Z up). A connection string can override the subject name or shared-memory block name. Retries the shared-memory connection every second and reports `Waiting for FreeTrack shared memory` or `Receiving`.

**XIAO Head Tracker Chain (AnimGraph node).** A skeletal-control node under `Live Link | Head Tracker`. Each entry in `BoneInfluences` sets a bone reference, a blend weight (0–2), a primary and secondary source axis (None/Yaw/Pitch/Roll with per-axis scale), a target bone axis (X/Y/Z), and additive-or-replace blending. Node-level controls include `MasterAlpha`, `GlobalRotationScale`, and rotation space: Bone Local or Character Component (X=Roll, Y=Pitch, Z=Yaw). Bones are evaluated parent-first so component-space deltas propagate down the chain.

**Persona preview retargeting.** `XIAO Head Tracker Retarget Asset` is a `ULiveLinkRetargetAsset` for Persona's Live Link Preview Controller. It uses the same weighted bone chain with invert flags for Yaw/Pitch/Roll, a default `head` mapping (Yaw to Z, Pitch to Y, Roll to X, additive), a `head` to `head_x` name fallback, and optional once-per-second rotation logging.

**CineCamera component.** `XIAO Head Tracker Camera` drives the owning actor's root — for example a CineCameraActor — with rotation and optional translation. It supports world-space or base-relative placement, `RotationScale` and `LocationScale`, per-axis invert flags, a fixed `OffsetTransform`, and an optional `MappingAsset` to reuse a retarget asset's mapping. It ticks in game, editor, and Sequencer preview worlds.

**Plugin setup.** Runtime module `XIAOHeadTrackerLiveLink` plus an UncookedOnly module `XIAOHeadTrackerLiveLinkEditor` for the AnimGraph node UI. The plugin is in the Virtual Production category, depends on the `LiveLink` plugin, and is disabled by default.

## Setup

1. In OpenTrack, use the **FreeTrack 2.0 Enhanced** output so it publishes `FT_SharedMem`.
2. Enable **XIAO Head Tracker Live Link** in Unreal Engine and add the **XIAO Head Tracker (FreeTrack)** source in the Live Link panel. The subject `XIAO_HeadTracker` appears once frames arrive.
3. Consume the subject with the **XIAO Head Tracker Chain** node in an Anim Graph, the **XIAO Head Tracker Retarget Asset** in Persona's Live Link Preview Controller, or the **XIAO Head Tracker Camera** component on a camera actor.

## Releases

**Current release: v0.3.0.** Lives in the AnimPG project under `Plugins/XIAOHeadTrackerLiveLink` as a source plugin with both modules and the editor node integration.

**Platform note.** The FreeTrack shared-memory reader is implemented for Windows only.

**Distribution.** The plugin is not yet published as a standalone download.

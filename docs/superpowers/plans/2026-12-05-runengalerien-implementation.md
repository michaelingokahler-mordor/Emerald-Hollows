# Runengalerien 71–80 Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans for integration; independent owned modules may use superpowers:dispatching-parallel-agents. Track completion with checkboxes.

**Goal:** Implement the approved chapter design as ten playable, replay-verified caves with magic walls and a sealed discoverable elf antechamber.

**Architecture:** Add versioned magic-wall simulation, separate chapter-eight-a/b modules, and isolated rendering/help. Integrate with current 01–70 without rewriting previous definitions. Work in the shared checkout requested alongside other chats; use narrow patches and reread shared files before edits. No commit, deployment, or broad regeneration of other chapters.

**Tech Stack:** TypeScript, Phaser, Vitest, existing Simulation and solution runner.

**Spec:** ../../KAPITEL-8-ENTWURF-71-80.md

## Global constraints

- Read docs/LEVELDESIGN-REGELN.md before maps. Preserve historical map hashes and replay behavior.
- Rules version MAGIC_RULES_VERSION = emerald-hollows/10; legacy versions retain behavior.
- LevelDefinition.magic = {groups: Array<{id:string; label:string; durationTicks:number; tiles:Point[]}>}.
- GameState.magic = {groups:Record<string,{startedAt?:number}>; converted:number; lost:number}.
- Terrain magic-wall is overlaid on authored # tiles; no new map glyph is required.
- Falling rock → emerald → diamond → rock; each group starts once on first eligible hit, even blocked output; active s through s+N−1. Expired wall holds arriving objects unchanged.
- Output must be empty/dry without device, portal, figure or entity. New product moves next tick. No rewards before collection; no output duplication.
- 75 contains a discoverable sealed twisted-elves branch only. E1–E10 remain separately scoped.
- DE/EN hints, readable group identifiers/status/time and desktop/touch inspection are required.

## Review focus

- Shared files may change concurrently: preserve latest roots/hydrology logic and other chat edits.
- Snapshot/restore at activation/expiry must produce the same replay hash.
- Case 73 must permit closing its gate between deliveries.
- Case 75 distinguishes source-portal collection from occupied destination blocking.
- Case 80 counts substitute supports and intermediate gem harvesting against quota.

## Task 1: Versioned magic simulation

Files: src/core/magic.ts, src/core/types.ts, src/core/simulation.ts, rule allowlists in core, tests/magic.test.ts.

- [x] Add failing small Simulation tests for each conversion, blocked output, first/last tick, shared/independent groups, stationary input, unsupported objects and snapshot restore.
- [x] Implement validateMagic(level), initializeMagic(level,state), magic phase/status helper, and conversion hook in the normal falling pass.
- [x] Extend existing capability checks for v10 without adding fields to historical definitions/states.
- [x] Run magic tests and historical simulation/replay tests.

## Task 2: Caves 71–75

Files: src/chapter-eight-a.ts, tests/chapter-eight-a.test.ts. Export RUNE_CAVES_A and RUNE_ROUTES_A (Record<string,Record<string,string>>).

- [x] Author explicit map geometry per approved design, successful main route and named recovery/alternative routes.
- [x] Use Simulation/executeSolution with normal timed mode for each; record parTicks only from successful runs.
- [x] Countertest each mandatory action with structural reachability and maximum alternative yield, plus adversarial routes.
- [x] Include sealed 75 elf antechamber, no active transition.

## Task 3: Caves 76–80

Files: src/chapter-eight-b.ts, tests/chapter-eight-b.test.ts. Export RUNE_CAVES_B and RUNE_ROUTES_B with same contract.

- [x] Build refinement, tool creation, delayed feed, water harvest and final support chain with physical dependencies.
- [x] Establish successful timed main/alternative routes and adversarial bypass tests before declaring caves ready.
- [x] Verify 77 raw rocks cannot reach offset key target; 80 harvested intermediates plus substitute support cannot reach quota.

## Task 4: Integration, presentation and delivery verification

Files: src/magic-view.ts, src/magic-help.ts, src/scene.ts, src/main.ts, src/levels.ts, src/replay-choices.ts, passage UI/type, tools/verify-magic.ts, tools/browser-magic.js, public/replays/71–80*.json, docs/PRUEFBERICHT-RUNENGALERIEN-71-80.md.

- [x] Render recognizable sleeping/active/expired walls with group identifiers, seconds and blocked-output marker; show DE/EN mechanic help.
- [x] Append all ten levels, alternatives and v10 server validation; preserve prior map hashes.
- [x] Generate only this chapter's timed replay artifacts and report variants, phases, bypass evidence and design changes.
- [x] Run chapter checks, complete test suite and build; resolve attributable regressions without overwriting concurrent work.
- [x] Inspect desktop and touch layouts, final independent review, report measured automated times separately from unperformed human/device playtests.

## Progress / rulings

- Approved design and explicit implementation request received on 2026-12-05.
- Parallel chat implementations already supply hydrology v8 and roots v9. The shared uncommitted state is the baseline; do not reset or stage unrelated files.
- Window durations and exact quota/geometries may be tuned by real Simulation evidence; record material design changes in the chapter report.

- Completed locally as 0.15.0: 1,023 source tests across 41 files; final production build and 50 targeted tests pass after rune camera framing change.
- 25 routes verified at three start offsets, with restore/restart and server chunk verification; prior 01–70 hashes match the agreed concurrent baseline.
- Browser checks cover desktop DE and touch EN replays; live keyboard/touch tests cover activation, pause, reload, resume and restart. Physical phone and human difficulty acceptance remain open.
- Final evidence and deviations: docs/PRUEFBERICHT-RUNENGALERIEN-71-80.md. No deployment or commit performed.

# Five review fixes

> **For agentic workers:** Use test-first implementation and independent final review. Independent storage and transport tasks may run in parallel.

**Goal:** Fix the five verified review findings while retaining saves, records, unlocks, replay compatibility and offline submissions.

**Architecture:** Keep simulation, map hashes and save schema unchanged. Guard renderer-specific filters, avoid replay simulation during backup rotation, align the transport limit with all supported replay sizes, retry failed online configuration and ignore stale leaderboard responses.

**Tech Stack:** Existing TypeScript, Phaser, Vitest, Vite and Cloudflare Worker; no new dependencies.

**Spec:** User request in this chat: fix all five findings, test thoroughly, preserve existing saves and records.

## Global constraints

- Retain `emerald-hollows.save.v2`, legacy migration, checksums, backup recovery and stored account/queue data.
- Do not change cave definitions, rule versions, historical snapshots, map hashes or record compatibility.
- Preserve pending submissions on transient failures. A permanent upload failure must not starve other submissions.
- Work locally; no publication or production data changes. Leave the implementation reviewable without committing/pushing.

## Review focus

- Corrupt and legacy saves must still recover without rotating corrupt data over a good backup.
- Long supported historical proofs must be admitted; oversized malformed requests must still be bounded.
- Offline and transient server failures must preserve retries, credentials and best results.
- Older successful or failed ranking responses must not overwrite a later selection.
- Canvas must render white/golden/trapped beetles while retaining WebGL colours and warnings.

## Tasks

### 1. Canvas-safe beetle rendering
- [x] Add a regression test that renders affected beetles with a Canvas-like null filter controller and fails at the existing filter access.
- [x] Guard filter creation and retain a renderer-compatible fallback tint.
- [x] Run the targeted test and exercise actual Canvas and WebGL games in a local browser.

### 2. Bounded checkpoint work
- [x] Test backup rotation without replaying the entire suspended attempt; retain strict full validation on actual load/import.
- [x] Implement lightweight integrity validation for backup rotation.
- [x] Test corrupt backup protection, legacy migration, records, profile, queue and resumable attempts; measure long practice checkpoints.

### 3. Replay transport and queue progress
- [x] Reproduce a valid historical proof above 250,000 bytes and permanent-error queue starvation.
- [x] Admit every supported proof within a finite byte bound and let later runs progress after permanent errors.
- [x] Test large valid submissions, oversize/malformed bodies, transient errors and unaffected local records.

### 4. Online configuration retry
- [x] Test offline startup followed by online synchronization.
- [x] Retry configuration when needed without changing stored profiles or pending results.
- [x] Verify reconnect behavior and transient retry preservation.

### 5. Leaderboard response ordering
- [x] Test out-of-order success and failure responses for different cave selections.
- [x] Guard each request with its generation so only the latest request can update the visible state.
- [x] Verify the real menu wiring and results in the browser.

### Final validation
- [x] Run the complete Vitest suite, TypeScript and production build.
- [x] Verify immutable current/historical JSON proofs through serialized server chunks and compare cave hashes with the baseline.
- [x] Run browser regressions and an independent review; address material findings and inspect the final diff.

## Evidence

Baseline `05c4259`: 467 tests and TypeScript passed during the immediately preceding review. Actual Canvas cave 09 crashed at `src/scene.ts:159`; historical cave 20 produced an accepted 252,395-byte proof rejected by the old HTTP cap.

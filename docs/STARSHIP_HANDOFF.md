# Starship handoff — 2026-12-01

Current acceptance status is authoritative in `docs/STARSHIP_CHECKPOINTS.md`.
Checkpoints 1–4 are complete locally. Ready for Phase 8 Research Agent.
No autonomous agent runtime has been implemented.

Release `f847093` is merged and pushed to `origin/main` as of 2026-12-01.
Use the primary project on `main` for the Phase 8 handoff.

## Where work lives

- Primary project (approved ship integration target): `/Users/kaedinvizitiu/Documents/Financial Tracker`.
- Experimental worktree: `/Users/kaedinvizitiu/Documents/Financial Tracker Starship Experimental`.
- Approved for commit, push and merge by the user on 2026-12-01.
- Release branch: `codex/starship-integration`; original art commit: `fa0a179`.
- Begin Phase 8 from `main` in the primary project.
  Experimental worktree remains as historical scratch work; preserve its
  untracked variants/backups. Do not use its older status as authoritative.
- Runtime/dependencies/build output: `~/.local/share/financial-tracker/starship-web`.
- Run from the primary project: `bash scripts/starship-web.sh build`, then
  `bash scripts/starship-web.sh start`. Development: same script with `dev`.
- Port 3011, route `/showroom`. Wrapper synchronizes current source and GLB.
- Permanent pnpm store: `~/.local/share/financial-tracker/pnpm-store`.
- Runtime lock matches workspace web resolutions. See
  `docs/LOCAL_STARSHIP_RUNTIME.md` and `scripts/starship-runtime-lock.cjs`.
- Stop the server before building, then restart; do not build under a running
  production preview. Source scenes, generator and generated GLB are included in the release.

## Approved direction

Preserve the conventional Quantum Violet text/financial dashboard. Hybrid
architecture: Blender ship assets + Three.js interaction and React panels.
The repaired showroom now uses an R3F Canvas host with Three.js scene controls.
shadcn controls and a reduced-motion-aware free Aceternity accent are installed;
21st public catalog patterns inform navigation. User chose LOCAL review only;
do not upload source for optional hosted review. Shared recorded mission data now feeds dashboard and ship
panels through a server-only route. No autonomous agent runtime is connected.

Use dark metallic Blender materials with modest violet/cyan lighting, readable
shadows, bright background stars, compact lowercase controls and small labels
that shrink with distance. Keep the ship open. No fabricated agent activity.

Reference brief: attachment
`/Users/kaedinvizitiu/.codex/attachments/41e2fc4b-fe3f-4dab-8f93-4bb67f4b38ab/Pasted text.txt`.
RSI Galaxy hull/interior; Nomad corridor; Polaris industrial detailing;
Expanse research operations; Perseus computing; Terrapin consoles.

## Implemented

Blender generator `assets/blender/build_ship_architecture.py` creates the
architecture blend and browser GLB. Connected hull, room frames, ventilation,
archives, processor cartridges, radiator fins, sensor housings and aft service
modules. Procedural bay workstations remain in `ShipBays.ts`.

Airlock telescopes upward rather than intersecting side walls. Actuator has
inspection and pause/resume controls; these control demonstration machinery,
not agents. Stars are an equirectangular background, never finite particles.

## Checkpoint 4 results and changes

Build/TypeScript, ESLint, five web tests and diff check passed. Browser tested
1280×800 and 390×844, no horizontal overflow, panel placement/focus, all bay
controls, Research agent raycast, full orbit/max zoom, airlock, actuator pause,
reduced motion, missing-model and missing-configuration recovery, and shared
recorded fixture on dashboard. Local rendering measured 60 fps. The primary project docs are authoritative. Detailed
limits/evidence are in STARSHIP_CHECKPOINTS.md; no disabled-GPU hardware test
or long-duration memory soak was performed.

Research stays a rounded solid cyan scout. Analysis is a magenta utility robot.
Portfolio is now an angular green officer with cap/shoulder pads. Detached
rectangles behind Research/Analysis were replaced with flush rear wall vents.
Panels explain saved AMD tests and collapse detailed records by default.
Those categories become real source/report/risk history when agents are built.

## Phase 8 starting point

Read AGENTS.md, STATUS, ROADMAP, AGENT_ARCHITECTURE, SAFETY and relevant decisions.
Start with one permitted SEC filings/XBRL source adapter, deterministic
normalization, provenance/timestamps, caching and explicit freshness/conflict
states. Check current official source rules before implementation. Keep the
AMD fixture and no-order regression. Expand only after this slice works.
Exactly three primary agents; Codex is development/control, not required
runtime. Agent 2 uses a later benchmarked local Ollama model; no paid external
AI/data services or live brokerage without separate explicit authorization.

Planned cadence already agreed in DECISIONS: market/risk checks every 15 minutes
during market hours, evidence-driven analysis plus major-event triggers,
overnight evidence/news hourly where source terms and caching permit. The old
AGENTS initial end-of-day note is superseded by that later decision. Scheduling
and bots are not yet operational; do not label fixture activity as live.

The current mission endpoint deliberately reads ONLY the fixed AMD test.
Phase 8 must intentionally add real-mission selection/read paths and distinguish
fixture history from fresh evidence. Preserve the old conventional dashboard.
Do not turn agent LLM output into risk enforcement or execution authority.

## New chat prompt

Continue Financial Tracker with Phase 8 Research Agent. Read AGENTS.md,
docs/STATUS.md, docs/STARSHIP_HANDOFF.md, docs/ROADMAP.md and relevant agent,
safety and decision docs first. Pre-Phase-8 checkpoints 1–4 are complete.
Use `main` in the primary project with its permanent runtime, preserve the
Quantum Violet dashboard and ship, and keep optional source review local.
Begin with the first permitted SEC filings/XBRL vertical slice and test it.

Known non-blocker: R3F emits an upstream Three.Clock deprecation warning.
Removed shadow-map constant was corrected to PCFShadowMap. Do not patch
node_modules or change rendering dependencies solely to hide this warning.

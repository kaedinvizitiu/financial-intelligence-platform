# Project status

Last updated: 2026-12-01

## Approved Starship release — 2026-12-01

Release `f847093` is committed, merged and pushed to `origin/main`.
User approved promoting the preferred Starship on 2026-12-01.
`codex/starship-integration` combines the earlier protected ship fixes/project
choices with experimental art commit `fa0a179`. Release includes editable
Blender scenes/generator, architecture GLB, hybrid React workspaces and shared
read-only mission data. Phase 8 starts from this primary project
on main; the experimental worktree is historical. Saved workspace records stay
fixtures until real agents intentionally populate/select fresh missions.
No live trading or new agent runtime is enabled. See STARSHIP_HANDOFF.md.
Final smoke check: dashboard and showroom HTTP 200; fixture endpoint HTTP 200
with simulated=true, NO_ACTION and zero paper orders.
Release verification: integrated production build/TypeScript, ESLint, five web
tests and diff checks passed on 2026-12-01. Credential scan found no local
privileged values in the 38 changed release files. Cloud duplicate files and
local dependencies/backups are excluded.

## Current state

- The public GitHub repository is connected at
  `https://github.com/kaedinvizitiu/financial-intelligence-platform`.
- `main` tracks `origin/main`; the first project-foundation commit has been
  pushed.
- The local server-only Supabase credential is stored in the ignored local
  environment file; no privileged credential is committed or exposed to the
  browser.
- A Free Supabase organization and project now exist for Financial Tracker at
  `vtacthvtjcyrqfdexvkx` in `us-east-1`; the server-only secret remains outside
  chat and is stored in the ignored local environment file.
- The Supabase CLI is installed as a project dev dependency, initialized, and
  linked to hosted project `vtacthvtjcyrqfdexvkx`.
- The Phase 4 migration is applied. Local Python code successfully wrote a
  harmless `phase4-connectivity-check` record through the server-only client.
- The remote Supabase migration history is reconciled with the checked-in
  migration; local and remote version `20261112160000` now match.
- Unused temporary CLI tokens were revoked. The active browser-authenticated
  CLI token remains in Supabase and is not stored in the repository.
- Phase 5 data-model migration `20261113090000` is applied to Supabase and
  generated TypeScript database types are checked in.
- Phase 5 now models paper portfolios, strategies, research missions, sources,
  normalized facts, agent runs, reports, signals, approvals, paper orders,
  fills, positions, and append-only events with provenance, freshness, and
  versioning fields.
- The deterministic simulated AMD mission replay completed against Supabase:
  evidence was recorded, the report returned `INSUFFICIENT_DATA`, the signal
  was `NO_ACTION`, and zero paper orders were created.
- `pnpm agents:replay` is idempotent for the fixture; immutable events are
  inserted with duplicate-ignore semantics so replay never updates audit
  history.
- Phase 6 dashboard shell is implemented with Quantum Violet tokens,
  conventional navigation, a responsive layout, paper-mode guardrails, and a
  shared-state dashboard/2D ship-view toggle.
- Phase 7 vertical slice is complete: the dashboard reads the hosted AMD
  mission trace through a protected local API and exposes evidence, facts,
  agent runs, report outcome and score, signal, approval, audit events, paper
  orders, and the fail-closed explanation through dashboard and ship stations.
- The user-approved 3D ship extension now has a procedural React Three Fiber
  scene with orbit/zoom controls, animated agent figures, clickable stations,
  moving telemetry beads, truthful simulated-state labeling, and a dashboard
  fallback. It uses no third-party art assets.
- The next ship refinement adds a starship interior layout with room modules,
  planet windows, distinct robot/hologram/crew forms, and floating in-world
  station panels. Ship navigation now keeps the user inside Ship View instead
  of sending station clicks to the dashboard.
- The latest interaction pass widened the clickable hit zones for rooms and
  agents and added structural hull/ceiling detail, console faces, and room
  framing so clicking the visible geometry is no longer dependent on a tiny
  label target.
- The original ship has now received an additive detail pass: floor panels,
  bulkhead inserts, station console controls, and smooth camera focus
  transitions were added without changing the Quantum Violet shell or the
  original three-station composition. The Ship View copy now describes the
  world as a living ship in formation.
- Camera focus transitions now stop after reaching their destination so
  OrbitControls retains ownership of orbit and zoom instead of snapping the
  camera back to the middle. The Phase 7 mission replay was rechecked against
  Supabase and remains idempotent with zero paper orders.
- Replaced in-canvas HTML roots with native Drei 3D text for ship labels,
  removing the repeated React unmount console errors in development. Room
  labels no longer duplicate clickable station labels such as Exchange Bridge.
- The ship now keeps its telemetry panel hidden on the default command-deck
  view, showing it only after a station or agent is selected. OrbitControls
  also allows a wider zoom-out range so the full ship can be inspected.
- Browser inspection showed the initial wider zoom made rear bulkhead geometry
  read as opaque black foreground pillars. The camera framing was raised and
  the bulkhead inserts were reduced, moved rearward, and given restrained
  violet emission so the full deck remains readable when zoomed out.
- Orbit controls now allow a full vertical orbit around the ship, while the
  scene uses wider fog limits and global hemisphere light so the interior does
  not fade away at the far zoom distance.
- Selected station and agent details now sit in a compact lower overlay instead
  of covering the upper ship, and the in-world station labels were raised and
  enlarged so Observatory, Strategy Core, and Exchange Bridge remain legible
  above their structures.
- A browser pass added another separation buffer above the station structures
  and a heavier label outline, especially for the rear Strategy Core marker.
- The ship scene now has a brighter, denser exterior star field with planets
  placed beyond the rear hull in the sky rather than on the deck. Station
  consoles now include desk slabs, angled displays, keyboard strips, side
  controls, and illuminated interface trim.
- Station focus now synchronizes the camera and OrbitControls target, so a
  clicked station remains centered on its detail view instead of drifting back
  to the command-deck center. The ship header overlay was also reduced so the
  Dashboard control takes up less of the visible ship.
- Before Phase 8 agent expansion, the frontend architecture is now explicitly
  locked as hybrid: React Three Fiber supplies the immersive ship layer and
  accessible React 2D components supply dashboards, charts, controls, research,
  portfolio, and audit interfaces. Both layers must share state and remain
  independently usable.
- Stage 1 proof-of-quality production has begun in the separate
  `codex/starship-experimental` worktree. The first Blender showroom contains
  an original bridge structure, interactive-console model, animated actuator,
  modular corridor/door frame, and Quantum Violet lighting/material test. It
  is not integrated into Ship View yet and no agent logic has changed.
- Stage 0–1 of the new Starship specification is complete as an inspection and
  design proposal in `docs/STARSHIP_DESIGN_PROPOSAL.md`. Substantial 3D asset
  production is intentionally paused pending approval and a separate
  experimental worktree.
- Product discovery is sufficiently complete to create the repository and
  scaffold, while several implementation choices remain intentionally open.
- Root project guidance and durable context documents now exist locally.
- Phase 3 was merged into `main` through pull request #1: a minimal Quantum
  Violet Next.js dashboard, local FastAPI health service, safe worker CLI,
  shared commands, tests, and production build.
- `pnpm agents:daily` is deliberately a no-side-effect scaffold command. It
  fetches no data and creates no orders.

## Active phase

Phase 8 Research Agent — ready to begin. Pre-Phase-8 Starship checkpoints 1–4
are complete for the local build; no autonomous agent implementation started.

## Next action

Use `docs/STARSHIP_HANDOFF.md` for the new-chat handoff. Begin with a small,
permitted SEC filings/XBRL adapter and preserve the simulated AMD regression.
Read agent architecture and safety docs before implementing it. Runtime must
remain independent of Codex; no paid services or live trading.

Checkpoint 4 completed locally: production build/TypeScript, lint and five web
tests passed; browser desktop/mobile, no panel overlap, focus return, reduced
motion, orbit/max zoom, door/actuator, asset/data failure and dashboard shared
mission checks passed. Observed 60 fps locally. Portfolio officer now differs
from Research scout; detached rear rectangles replaced with flush vents.
Workspace records are collapsed and explained as saved tests, with real agents
to populate the same categories later. Runtime lock and permanent pnpm store
reconciled. Review stayed local as requested; no 21st upload, commit or merge.
See STARSHIP_CHECKPOINTS.md for evidence and testing limits. Historical entries
below describe earlier work and do not override this active status.

Workspace clutter fix: panels now flow below a shortened ship viewport rather
than overlaying geometry. Typography/readouts are compact; Escape/focus remains.
Browser measured panel.top == ship.bottom (no overlap), visually inspected
Research and checked Escape; build/TypeScript passed with no console errors.
User's Chrome catalog tabs were discovered, but 21st content inspection timed
out on CDP focus; web login has not resolved CLI authentication.

Component foundation: added components.json with explicit free Aceternity
registry; official shadcn CLI generated Button/Badge, reviewed and integrated
into workspace panels using existing Quantum Violet semantic tokens. Added
cn/radix-ui/class-variance-authority dependencies to experimental package.json.
Production build/TypeScript passed; browser confirmed data-slot components,
Escape/focus restoration and no console errors. Aceternity effect docs reviewed
but no effect installed; 21st CLI still needs login. Shared workspace lockfile
has not yet been reconciled with the standalone runtime install.

Interaction checkpoint progress: bay camera presets now interpolate and stop
at their destination; orbit input cancels camera travel, and reduced motion
uses immediate positioning. Workspace panels gain labeled regions, initial
close-button focus, Escape dismissal and focus restoration. Browser verified
Escape returns focus to Research navigation and inspected Portfolio travel
settling, with no console errors; build/TypeScript passed. Full interaction
acceptance, component-library setup and data integration remain outstanding.

Research appearance correction: removed hologram scan lines and translucent
material in favor of a solid cyan rounded scout with visor and grounded feet.
Moved it inward/forward away from archive cabinets and side rail. Browser
checked Research view; production build and TypeScript passed.

Agent contrast adjustment: dedicated brighter body materials use existing
Research cyan, Analysis magenta and Portfolio green tokens, separate from
ship metal materials. Build/TypeScript passed; browser inspected magenta and
green figures against the deck. Research retains its cyan projection material.

Portfolio clearance/agent refinement: raised both aft service nacelles above
the hull on explicit mounting feet, including their vanes/apertures. Browser
inspected Portfolio-side clearance. Agent previews now include rounded heads,
robot shoulder/knee joints, officer visor and a translucent Research projection.
Build/TypeScript passed; Research and Portfolio browser inspection found no
console errors. These remain early character previews, not final Blender rigs.

Agent appearance preview: placed three original selectable procedural figures
in their bays (Research projection, Analysis utility robot, Portfolio officer).
They are static visual stand-ins, not runtime-connected agents or final Blender
characters. Selecting their named geometry opens the matching bay preview;
panels disclose appearance and disconnected runtime state. Build/TypeScript
passed; browser inspected Analysis figure and verified Research/Portfolio
appearance states with no console errors. Agent art refinement/customization
and state-driven motion remain in the pre-Phase-8 checkpoints.

Latest hybrid step: bay navigation and named bay console raycasts now select
room-specific React preview panels rather than always showing bridge copy.
Browser confirmed Research/Analysis/Portfolio headings and close controls;
no console errors. Build/TypeScript passed via permanent runtime. Panels
truthfully disclose no live agent/data connection. Read STARSHIP_HANDOFF.md
for current worktree/runtime commands and the four remaining pre-Phase-8
acceptance checkpoints. 21st search was attempted but requires CLI login;
full shadcn/Aceternity component integration remains unfinished.

Permanent experimental runtime: dependencies/build output moved from /private/tmp
to ~/.local/share/financial-tracker/starship-web outside iCloud. Experimental
apps/web/node_modules links there; old dependencies preserved in ignored
node_modules.cloud-backup. Use bash scripts/starship-web.sh build/start/dev in
the experimental worktree to synchronize current source/config/GLB and run.
Production build/TypeScript passed quickly; browser verified updated hull,
bay navigation and no console errors. Added Blender forward navigation sensor
housings, aft service nacelles/thermal vanes and thrust aperture surrounds.
This fixes the experimental preview runtime, not the protected main runtime.
Blender remains the asset tool; shadcn/21st/Aceternity remain the selected 2D
stack, with actual use reported per task rather than claiming hull work uses UI libraries.

Verification recovered: original cloud-synced dependencies remained dataless
despite Keep Downloaded. Copied web source and latest GLB to
/private/tmp/starship-web-local and installed fresh local dependencies. Core
Next/React/Three/TypeScript versions match; some allowed-range tooling versions
were freshly resolved, so this is not a frozen-lockfile verification.
Production build and TypeScript passed. Production server runs on port 3011
from that temporary copy. Browser verified visible new equipment, all three
bay views, airlock open/close, terminal open/close; console error log empty.
Original repository files are preserved. Future edits must be synchronized
to the preview copy; durable dependency-location repair remains outstanding.

Verification diagnosis after reconnect: Browser RPC now connects and lists IAB,
but new tabs remain about:blank and CDP navigation/focus commands time out.
Showroom dev server started on 3011. Production compilation succeeded; type
checking remains stalled on cloud-offloaded node_modules files (confirmed via
dataless file flags and lsof). Requested brctl downloads for dependencies,
including prioritized TypeScript declarations. Full build and visual checks
remain unconfirmed; do not report this pass complete.

Verification follow-up: found and stopped stale overlapping build processes.
Webpack retry stalled reading a Next dependency; standard Turbopack retry is
running alone but has not completed. Browser bootstrap was attempted through
the installed browser-client runtime and failed with "Trusted RPC service is
not configured: browser". Browser verification cannot currently be claimed.

2026-11-27 Blender equipment pass: generated eight Research archive drawers,
twelve Analysis processor cartridges, cooling risers, Portfolio workstation
pedestals, twelve exterior radiator fins and fourteen perimeter armor rails.
The GLB was regenerated and inspected for expected objects; the door and
actuator animation clip are retained. Browser automation is unavailable in
this session, so visual verification remains pending. No commit or merge.

Blender architecture pass produced assets/blender/starship_architecture.blend
and a browser GLB using the checked-in build_ship_architecture.py generator in
the experimental worktree. Original chamfered continuous hull, beveled armor,
bay stanchions/service rails, bulkhead panels and ventilation louvres now load
in the showroom. Browser confirmed the hull/room framing and airlock opening.
Existing procedural workstation details remain during staged asset migration.

Star-boundary correction supersedes the radius-only change: stars now render
as an equirectangular scene background, not finite-distance particles. Browser
tested maximum zoom and orbit; sky remains behind ship geometry. Next major
stage is original Blender hull/room production, followed by React interface
integration using the approved component sources.

Star-field boundary: moved stars to radius 150–175 beyond the 90-unit orbit
limit and all predefined bay targets; fixed star screen size prevents nearby
stars growing into squares. Camera far plane now includes the distant sky.

Depth/contrast pass: enabled soft directional shadows on Blender and bay
geometry, added violet rear rim lighting, strengthened navigation contrast and
focus indicators, and lifted the airlock panel material above its frame.
Browser inspected corridor and ship views; final door material lift awaits
fresh reload inspection.

Zoom/visibility adjustment: unified maximum orbit distance at 90 (previously
35 initially and 60 after overview); bay metal receives a subtle violet fill
and slightly stronger hemisphere lighting. Browser verified wider zoom and
improved bay visibility while preserving the dark material palette.

Label/navigation follow-up: controls are compact, bay signs shrink with camera
distance, and signs are suppressed in top/bottom control bands to avoid UI
overlap. Browser checked whole-ship and close Research views. Corrected the
duplicate showroom component's internal anchor; web lint now passes.

Bay label clarity: increased label texture resolution fourfold in each axis,
disabled mipmap downsampling and tone mapping, improved subtitle contrast,
and made labels camera-facing at a constant screen size. Browser checked
overview, side orbit, overhead close zoom and Research view. Labels stay sharp
when visible; close zoom can move other bays offscreen, and floating labels
can still overlap the navigation at some angles (layout refinement pending).

Added lowercase Research/Analysis/Portfolio bay signs with role descriptions,
individual room camera views, and a whole-ship overview. Browser exercised all
four navigation controls and confirmed each distinct bay renders. These are
architectural previews; agent runtime and room-specific data panels are not
connected yet. Next substantial art work remains Blender room/hull production.

Airlock clearance pass: replaced sideways wall-intersecting travel with an
overhead telescoping cassette; browser confirmed both open and closed states.
Added layered bay armor skirts, angled supports, rear cable trays and service
boxes. Bay side barriers now leave passage gaps at the connecting walkways.
These remain experimental original geometry; no merge or commit performed.

Latest refinement adds operator seating, segmented deck plates, workstation
keys, angled monitors, Research evidence side displays, Portfolio console
wings and service lighting. Actuator translation now follows the housing axis
instead of floating above it; browser close-up confirmed corrected alignment.
The bays remain original procedural blockouts pending full Blender production
and agent-specific interface integration.

Showroom button labels now consistently use lowercase at the user's request.

Actuator follow-up: browser screenshots confirm rod motion and pause/resume;
added a close inspection camera. The rod's floating mechanical attachment still
needs art correction. Began connected Research/Analysis/Portfolio bay blockout
with monitor banks, compute cabinets, structural frames and cyan deck guides,
following the supplied operations/computing/terminal reference specification.
Browser confirmed new bays render. This is a structural blockout, not finished
room artwork or live agent interfaces; the original dashboard is preserved.

Experimental follow-up: corrected the door lookup for GLTF-sanitized names;
browser screenshots confirmed the door moved open and returned closed.
Added bridge/corridor camera presets and an accessible airlock toggle.
Exported actuator animation is wired to the mixer but its complete cycle still
needs explicit visual verification. Began modular bridge detail with deck
panel seams and cyan edge lights. Full room expansion remains unfinished.

2026-11-25: experimental showroom interaction pass adds contextual hover
feedback, raycast-selectable corridor doors with smooth open/close movement,
playback of exported Blender animation clips, and reduced-motion handling.
These mechanisms are explicitly demonstration behavior, not agent activity.
Browser verification of the door and actuator remains pending before this
quality gate is marked complete. Conventional dashboard remains unchanged.

Latest visual correction restores the Blender-authored dark metallic palette
with a modest visibility lift and cyan/violet fill lighting, rather than flat
purple recoloring. Stars are larger/brighter. Browser appearance verified.

Showroom appearance follow-up: restored the surrounding star field, removed
the development grid, and replaced gray structural colors with violet/lavender
and cyan accents. The updated appearance was verified in the browser.

Showroom rendering repair verified in the experimental worktree: an isolated
Three.js viewport loads the Blender GLB with corrected export orientation,
explicit sizing, brighter semantic materials, and direct orbit controls.
Browser checks confirmed visible geometry, drag orbit, scroll zoom, clicking
the modeled console to open its React panel, and closing that panel. The
conventional text/financial dashboard is preserved. The rest of the showroom
quality gate (animation, hover, accessibility and performance) remains open.

Historical planning above is superseded: the experimental worktree and all
four pre-Phase-8 checkpoints are complete. Follow the active phase and handoff
at the top of this file; keep the deterministic AMD fixture for regression.

## Verification

- `pnpm lint`: passed
- `pnpm typecheck`: passed
- `pnpm test`: passed (2 TypeScript and 7 Python tests)
- `pnpm build`: passed
- `pnpm dev`: dashboard returned HTTP 200 and API `/health` returned `status=ok`
- Desktop and 390 px responsive layouts inspected; no horizontal overflow
- Phase 5 replay: completed simulated AMD mission; `NO_ACTION`; zero paper
  orders
- Phase 5 checks: 6 Python tests passed, Ruff passed, mypy passed, and remote
  Supabase records were verified through the protected server-side path
- `pnpm agents:replay`: passed on a repeat run with no order creation
- Phase 6 web checks: lint, typecheck, tests, and production build passed
- Phase 6 visual check: dashboard and ship views rendered with responsive
  navigation and shared mission-state content
- Phase 7 vertical-slice checks: protected mission API returned the hosted AMD
  trace; dashboard and ship stations opened live mission detail; lint,
  typecheck, tests, and production build passed
- 3D ship checks: WebGL canvas rendered in-browser, station interaction opened
  the live Strategy Core detail, and reduced-motion handling is implemented
- 2026-11-15 refinement checks: web lint, typecheck, tests, production build,
  API tests, Ruff, mypy, database replay, and diff checks passed
- 2026-11-15 browser check: fresh Ship View session rendered with no issue
  overlay, duplicate Exchange Bridge label removed, and station telemetry
  interaction remained available

## Near-term questions to resolve by experiment

- Which small quantized Ollama model provides acceptable report quality, speed,
  and memory use on the user's M2 Mac with 8 GB unified memory
- Exact local model and context size after benchmarking
- Exact free news and options-chain providers
- Exact daily run time and macOS scheduling behavior
- Final live broker choice and every live-trading threshold (much later)

## Current blockers

None. Ollama is the selected default local-model runtime, but installing it is
not required before the first deterministic vertical slice.

## Deferred reminders

- Do not configure macOS automation yet. After the GitHub repository, local app
  scaffold, Supabase foundation, and working `pnpm agents:daily` command are
  complete, remind the user to configure it.
- At that point, use `pmset` to wake the Mac shortly before the run, `launchd`
  to schedule the command, and `caffeinate` to keep the Mac awake during it.
- Implement missed-run recovery and verify that the automation cannot start a
  duplicate daily run.

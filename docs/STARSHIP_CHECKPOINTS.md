# Pre-Phase-8 Starship checkpoints

Updated 2026-11-27. All four implementation/acceptance checkpoints are complete
for the local pre-agent build. Phase 8 can begin. Further subjective art changes
remain possible; this is not a claim of photorealism or production load testing.

## 1 — Room interaction: implemented and core flows verified

- Correct bay/agent raycast selection opens corresponding workspace.
- React/shadcn navigation provides conventional keyboard alternatives.
- Hover context and emission feedback identify equipment.
- Camera travel stops at its destination; orbit input cancels travel.
- Panels flow below the ship, never cover it; Escape returns keyboard focus.
- Model loading/failure text and a conventional dashboard return are present.
- Door retracts overhead; actuator controls are explicitly demonstrations.

Browser evidence: selected the Research figure itself; opened all three bays;
verified Research focus restoration, Portfolio NO_ACTION record, airlock and
actuator controls, no panel overlap and no console errors.

## 2 — Ship/agent production pass: complete

- Blender source/export includes original continuous angular hull, layered
  armor, modular bay structures, ventilation, archives, compute modules,
  sensor housings and aft equipment on visible mounts.
- All three colored figures are now Blender-exported original models with
  rounded forms, visors, joints/boots and role-specific details.
- Approved solid cyan scout replaces the rejected scan-line hologram.
- Open deck, dark metallic finish, violet/cyan lighting and background stars
  are retained; no third-party game geometry/textures are imported.

Source: experimental `assets/blender/build_ship_architecture.py` and
`assets/blender/starship_architecture.blend`. Portfolio now has a taller angular uniform, cap and shoulder pads distinct
from the approved rounded Research scout. Detached rear housings behind
Research/Analysis are replaced by flush wall vents.

## 3 — Hybrid integration: implemented and core flows verified

- R3F Canvas owns the renderer, with Three.js controls and Blender GLB assets.
- shadcn Button/Badge and semantic Quantum Violet token mapping are installed.
- Free Aceternity Moving Border core is adapted as a restrained workspace
  accent, disabled for reduced-motion users; no Pro or hosted generation.
- 21st catalog patterns inform compact labeled navigation; no community
  component source is copied. CLI sign-in remains unavailable. User selected local review only; no source
  upload or hosted 21st review occurred.
- A shared MissionProvider supplies both preserved dashboard and ship panels.
- Server-only /api/mission reads the fixed AMD fixture through an explicit
  table/field allowlist. Credentials are not copied into the runtime tree.
- Panels show source provenance/timestamps, facts, report/score/confidence,
  signals, approvals, order count and audit history with simulated-history labels.
- Missing configuration/upstream errors return unavailable states, never trades.
- Server binds only 127.0.0.1; browser bundle scan found no privileged key.

Verification: production build and TypeScript passed; ESLint passed; five web
tests passed, including three endpoint boundary tests. Actual Supabase read
returned the recorded INSUFFICIENT_DATA / NO_ACTION fixture and zero orders.
Browser verified shared dashboard data and dashboard → showroom round trip.

## 4 — Local acceptance: complete

- Production build/TypeScript, ESLint, five web tests and diff check passed.
- Browser: 1280×800 and 390×844; no horizontal overflow. Workspace starts at
  stage.bottom; details remain below the ship. Escape restores opener focus.
- All bay controls, Research figure raycast, saved mission disclosure,
  dashboard → ship → dashboard routes and shared fixture values verified.
- Maximum zoom-out and reverse orbit inspected: ship remains lit; stars remain
  background. Airlock observed closed/open within its overhead pocket.
  Actuator pause verified with identical screenshots over separate samples;
  resume/status and animation wiring inspected.
- Reduced-motion override `?motion=reduce` verified in browser: immediate
  camera preset and no animated workspace accent. Native media preference
  uses the same hook; OS setting was not changed.
- Missing GLB tested by temporarily moving runtime asset, then restoring it:
  error status and dashboard navigation remain usable.
- Separate credential-free loopback server verified unavailable/retry UI;
  server stopped afterward. Endpoint tests cover upstream/config failures.
- Observed 60 fps desktop and narrow screen, 244 geometries and 7–8 textures
  depending on visible sprite labels; up to 1,187 draw calls. This is a local
  baseline, not a guarantee on other GPUs. Unused duplicate agent/particle
  construction removed; cancelled GLTF loads, materials and shadow targets
  disposed. R3F owns renderer teardown.
- Runtime dependencies reconciled with workspace web lock (motion 12.43.0),
  frozen install completed; permanent pnpm store replaces temporary store.
  Reproducible lock helper saved in experimental scripts.
- Review stayed local using 21st checklist, existing shadcn controls and free
  Aceternity accent. No hosted review, commit, merge or remote publication.

Limit: actual WebGL-disabled hardware/context loss and a long-duration memory
soak were not reproduced. Accessible conventional dashboard fallback reviewed
in code; browser failure testing covers missing assets and unavailable data.

Workspace detail is saved AMD test provenance, facts, runs, report and paper
risk/audit history. It is collapsed by default and explicitly explained. Future
real agents populate these same categories; fixtures never imply running bots.

No autonomous Research/Analysis/Portfolio runtime, live market service or broker
execution was added. Phase 8 Research Agent is ready to commence in a new chat.

Final local review: replaced removed Three.js PCFSoftShadowMap with supported
PCFShadowMap. R3F still emits a non-blocking upstream Three.Clock deprecation
warning; no runtime fault was observed. One dashboard/ship round trip returned
to one canvas and the same 244 geometries / 8 textures. Privileged credential
scan of generated static bundles found no matching server key.

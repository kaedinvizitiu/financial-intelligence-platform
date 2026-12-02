# Project Starship design proposal

Status: Stage 0–1 proposal; awaiting approval before substantial 3D asset
production.

## Stage 0 findings

The existing project already has the correct foundation:

- The browser layer uses Next.js, React 19, Three.js, React Three Fiber, and
  Drei.
- The current ship is procedural and interactive, with stations, agents,
  orbit controls, camera focus, labels, telemetry motion, and reduced-motion
  handling.
- The conventional dashboard and Ship View share application state and the
  protected mission API.
- Existing Quantum Violet tokens remain the source of truth:
  `#07060d`, `#11101a`, `#181526`, `#a78bfa`, `#ec4899`, `#38bdf8`,
  `#34d399`, `#f59e0b`, `#f2eeff`, and `#a39ab8`.
- The current worktree is `main` and contains uncommitted user work. The
  specification requires a separate experimental branch/worktree before new
  asset production, so no production asset work is starting in this worktree.
- Blender and the `21st` CLI are not currently installed or configured in the
  workspace. The existing React 2D surface is custom CSS and is not yet a
  shadcn/ui component system.

## Stage 1 proposed direction

### Visual language

Build an original compact financial-intelligence vessel using industrial
realism, modular construction, and premium restrained futurism:

- angular layered hull sections and recessed violet/cyan service lighting;
- a central command bridge connected by a reusable modular corridor;
- grating, bulkheads, access frames, cable trays, maintenance panels, and
  believable workstation scale;
- three purposeful agent environments rather than decorative rooms;
- planets and stars remain external sky context, not deck props;
- Quantum Violet materials and semantic status colors remain unchanged.

The references guide proportions, material discipline, room purpose, and
architectural detail. They are not copied geometry, textures, or branding.

### Proof-of-quality slice

The first approved asset slice should contain only:

1. One bridge/structural section with layered panels and materials.
2. One interactive financial control console with a real React overlay hook.
3. One animated mechanical component with a state-driven idle/active state.
4. One modular corridor segment with an independently selectable door frame.
5. One finished lighting/material test scene using the existing tokens.

The slice should be delivered as an interactive showroom before it is placed
into the main Ship View. The 3D models must not bake financial text into
textures or geometry.

### Hybrid integration contract

- Hover: highlight the object and show a concise contextual label.
- Click: focus the camera, open the matching React interface or approved HUD,
  and provide an immediate return path.
- State: real agent/mission state may drive lighting, animation, and indicators;
  fabricated financial state may not.
- 2D: charts, tables, approvals, evidence, settings, and portfolio actions stay
  in accessible React interfaces.
- Fallback: dashboard navigation remains usable if WebGL is unavailable,
  reduced motion is enabled, or the viewport is narrow.

## Proposed sequence after approval

1. Create an experimental branch/worktree without merging or replacing the
   current protected frontend.
2. Establish the 2D component foundation and theme mapping only where needed
   for the proof slice; evaluate shadcn/ui, 21st.dev, Aceternity patterns, and
   charting choices for fit and license.
3. Build the five proof-of-quality assets and showroom.
4. Review the rendered result and interaction behavior for approval.
5. Integrate approved assets into Ship View.
6. Begin Phase 8 Research Agent work against the stable hybrid contract.

No unfinished agent logic, live trading behavior, or privileged credentials
belong in this visual redesign stage.

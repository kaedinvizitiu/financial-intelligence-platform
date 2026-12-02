# Design system direction

This is a starting direction, not a finalized screen specification.

## Experience concept

Financial Tracker is a Quantum Violet digital trading spaceship. The user can
navigate an interactive 2D/isometric ship or switch to a conventional dashboard.
Both views operate on the same routes and data.

## Hybrid frontend architecture

This is intentionally a hybrid 3D + 2D application, not a fully 3D dashboard.

### Immersive 3D environment

Three.js and React Three Fiber provide the identity and spatial context:

- realistic, interactive ship architecture and functional rooms;
- animated equipment, agents, terminals, environmental shaders, and responsive
  lighting;
- spatial navigation, hover context, click-to-focus, and state-driven motion;
- in-world HUD or holographic panels when they improve context without hiding
  the ship.

The 3D layer should communicate where the user is and what the agents are
doing. It must not become the only place where financial information is
available.

### Premium 2D application interface

React components provide the precise operating surface:

- financial dashboards, charts, portfolio and paper-trading information;
- settings, agent controls, research displays, reports, and audit history;
- accessible forms, tables, filters, responsive layouts, and focused workflows.

Use shadcn/ui as the accessible component foundation, draw on 21st.dev and
Aceternity UI when a pattern genuinely fits, and select charting libraries
based on inspectability, accessibility, license, bundle cost, and performance.
Do not add a library merely for visual novelty.

### Shared integration rules

- Both layers read the same application state and protected backend APIs.
- Clicking a 3D console can open its corresponding 2D interface or focused
  overlay; hover can provide concise contextual information.
- Financial and agent state may drive 3D lighting, animation, terminal status,
  and ship activity indicators.
- Conventional navigation always exposes important functionality without
  requiring the user to move through the ship.
- Camera transitions should establish context, not replace usable 2D detail.
- WebGL failure, reduced motion, narrow screens, and keyboard navigation must
  leave the core dashboard usable.
- Performance and accessibility are shared quality requirements, not separate
  polish passes.

This architecture is a pre-Phase-8 completion gate. Agent implementation may
proceed only after the ship and 2D dashboard remain visibly cohesive while
retaining independent usability.

Proposed locations:

- Data Observatory: Research Agent
- Strategy Core: Analysis Agent
- Exchange Bridge: Portfolio Agent
- Captain's Console: approvals, overrides, and kill switch
- Archive Bay: reports and evidence
- Simulation Deck: backtests and paper portfolio
- Engineering Bay: data sources, agent configuration, and system health

Agent concept:

- one robot;
- one holographic intelligence;
- one humanoid crew member.

Their personalities should be memorable but their financial output remains
professional. Names, appearance, and personality controls are future settings.

## Quantum Violet palette

- Background: `#07060D`
- Primary surface: `#11101A`
- Elevated surface: `#181526`
- Violet: `#A78BFA`
- Magenta: `#EC4899`
- Cyan: `#38BDF8`
- Positive: `#34D399`
- Warning: `#F59E0B`
- Negative: `#EF4444`
- Main text: `#F2EEFF`
- Muted text: `#A39AB8`

These tokens will be checked for readable contrast before implementation.

## Typography

- Headings: Space Grotesk
- Body and interface: Inter
- Financial figures, identifiers, and code: JetBrains Mono

## Motion

Start balanced, with the 3D ship extension now authorized:

- agent movement and state changes;
- glowing active stations;
- chart transitions;
- subtle particles and ambient effects;
- visible waiting, success, warning, and error states.

Provide reduced-motion behavior. The initial 3D ship should use procedural
geometry and data-backed state transitions. Keep a conventional dashboard
fallback available, and do not make WebGL the only way to inspect financial
information. Ship View is navigated through rooms, stations, agents, and
holographic panels; it should not force a dashboard route for inspection.

## Future customization

- palette and theme;
- agent names, appearance, and personalities;
- room arrangement;
- dashboard widgets;
- data sources;
- analysis strategies;
- risk limits within enforced safety ceilings;
- animation intensity.

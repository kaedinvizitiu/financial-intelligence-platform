# Durable decisions and open questions

## Confirmed

- Working name: Financial Tracker.
- The private operating app and sanitized public portfolio presentation are
  separate surfaces.
- Three primary agents: Research, Analysis, and Portfolio.
- Initial universe: MSFT, AMZN, NVDA, AMD, VUG, and QQQ.
- Benchmark: SPY.
- Initial cadence: end-of-day; intraday comes later.
- Initial sources: SEC/XBRL, price and volume, earnings results, earnings
  transcripts, ETF holdings, macroeconomic data, and news.
- Analysis output includes a -100 to +100 score, confidence, cited evidence,
  time horizon, risks, catalysts, bull/bear cases, contradictory evidence, data
  quality, and thesis invalidation conditions.
- No short stock positions.
- Qualifying paper stock and ETF trades do not need manual approval.
- Options are supported during paper trading. Paper options may execute without
  manual approval after hard risk checks.
- No naked option writing. Begin with long calls, long puts, and defined-risk
  strategies.
- If live trading is later approved, small qualifying stock/ETF trades may be
  autonomous, larger trades require approval, and live options initially
  require approval.
- UI: Quantum Violet digital trading spaceship plus a conventional dashboard.
- Frontend architecture is explicitly hybrid and non-negotiable: a detailed,
  interactive Three.js/React Three Fiber spaceship is the immersive context
  layer, while polished React 2D interfaces are the clarity and control layer.
  Financial data must not be rendered exclusively onto 3D surfaces.
- The 2D layer will use accessible, reusable React components with shadcn/ui,
  21st.dev inspiration/components where appropriate, Aceternity UI patterns
  where they genuinely fit, and a suitable charting library. These choices
  remain subordinate to the existing Quantum Violet design system and cost,
  license, and performance constraints.
- The 3D and 2D layers share application state and backend data. Clicking a
  3D console may open its corresponding 2D interface; hover and state changes
  may provide contextual information, lighting, animation, and HUD feedback.
  Conventional navigation must always provide an efficient path to the same
  functionality without requiring spaceship traversal.
- The hybrid architecture is a completion gate before expanding agent
  functionality: the ship, dashboard, overlays, navigation, and shared state
  must feel like one application and remain usable independently.
- Start with a polished 2D/isometric world and a 3D futuristic starship
  interior, with the conventional dashboard remaining a separate view.
- When implementing the full ship UI, research polished open-source
  spaceship/isometric dashboard examples first, verify their licenses and
  maintenance, and build a visually strong, meaningfully interactive result
  suitable for demonstration.
- The user explicitly authorized beginning the 3D ship extension. Use a
  procedural Three.js scene with React Three Fiber and Drei, keep the scene
  interactive and data-backed, and avoid unlicensed third-party art assets.
- Ship View is its own primary navigation surface: selecting a room, station,
  or agent opens an in-world floating holographic panel and does not switch to
  the conventional dashboard. The dashboard remains available as a separate
  view.
- Agents move meaningfully when their state changes, with subtle idle motion
  between events. The camera remains orbitable with click-to-focus transitions;
  planet views and space belong outside the hull; agents are professional,
  visually distinct, and customizable later.
- Agent visual concept: one robot, one holographic intelligence, and one
  humanoid.
- Agent personalities are memorable but professional and later customizable.
- All requested customization categories remain in the long-term scope.
- Include learning mode.
- Notifications: in-app and macOS; email for urgent events.
- Use free news/data sources initially unless spending is later justified and
  explicitly approved.
- Planned runtime cadence: monitor market prices, volatility, portfolio
  exposure, and deterministic risk conditions every 15 minutes during market
  hours; run full-universe analysis after the close; trigger focused analysis
  immediately for major price or volatility events; and check overnight news,
  filings, and earnings-related evidence hourly when permitted by source
  limits.
- Agent 1 owns internet collection and evidence normalization. Agent 2 uses
  Ollama locally only after relevant evidence changes. Codex is not part of the
  always-on runtime and is reserved for development, inspection, and explicit
  on-demand control.
- A small MCP connection is desirable.
- The repository is public, but an open-source license will not be granted
  until the user deliberately selects one.
- Do not use Ponytail mode unless explicitly re-enabled.

## Provisional recommendations

- Use deterministic Python for collection, financial calculation, validation,
  and risk.
- Use Ollama as Agent 2's default local model runtime and benchmark small
  quantized models before selecting the exact model and context size.
- Keep AI providers replaceable and paid API support disabled by default.
- Run a macOS background worker for daily jobs; add cloud execution only if its
  cost and reliability are justified.
- Use a public code repository, private operational data, public screenshots and
  video, and possibly a later simulated demo mode.

## Not yet decided

- Exact Ollama model, context size, and whether benchmarked report quality is
  sufficient for each Agent 2 task
- Exact free news API/provider and licensing terms
- Exact market/options data provider
- Daily schedule time and missed-run behavior
- Agent names
- Exact definitions of small and large live trades
- Paper-to-live validation thresholds
- Live broker provider
- Deployment host, if any
- Open-source license, if any
- Final 3D spaceship design

## 2026-12-01 — Approved Starship promotion

The user selected the completed hybrid Starship as the preferred application
interface and authorized commit, push and merge into main. Preserve the
conventional Quantum Violet dashboard. Keep the three workspace categories;
real agents will replace explicitly labeled test records with real provenance,
reports and paper decisions in later phases.

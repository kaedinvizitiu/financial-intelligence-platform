# Implemented visual sources

Original geometry is generated in Blender from the user's visual brief;
no game geometry or textures are imported. The figures, hull and rooms remain
original, editable source assets in `assets/blender`.

## UI integration

- shadcn official Button and Badge were generated through its CLI. Existing
  Quantum Violet tokens supply theme colors. Added cn, radix-ui and
  class-variance-authority dependencies are explicit in package.json.
- Aceternity free Moving Border was retrieved through its registry. Its moving
  SVG-path accent is adapted in workspace-accent.tsx, with typed refs, existing
  colors and reduced-motion support. No Pro asset or hosted generation used.
  Source: https://ui.aceternity.com/components/moving-border
- 21st compact expandable/segmented-tab patterns informed RoomNavigation's
  layout. The actual implementation composes existing shadcn buttons; no
  community source was copied. CLI login is still unavailable, and the user's
  Chrome session timed out on inspection. Public catalog research remains
  usable without claiming CLI authentication was fixed.
  Reference: https://dev.21st.dev/@victorwelander/components/expandable-tabs

## Hybrid data boundary

R3F Canvas owns the renderer lifecycle; Three.js controls the original scene.
MissionProvider shares read-only recorded mission state between the preserved
dashboard and showroom. /api/mission reads only the fixed AMD fixture and an
explicit table/field allowlist. The local server sources ignored credentials;
no environment file is copied to the runtime or browser. Server binds loopback.
No write, order or live broker endpoint was added.

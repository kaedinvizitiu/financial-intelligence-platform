# Local Starship runtime

The Starship web dependencies and generated Next.js output live in
`/Users/kaedinvizitiu/.local/share/financial-tracker/starship-web`, outside
iCloud-managed Documents. The old web dependencies are retained in
`apps/web/node_modules.cloud-backup`; the new `node_modules` symlink points
to the local runtime. Do not commit either dependency tree.

From the primary project after the approved merge (or the experimental
worktree for historical development), use:

```sh
bash scripts/starship-web.sh build
bash scripts/starship-web.sh start
# For development instead of production start:
bash scripts/starship-web.sh dev
```

The wrapper copies the current web source, configuration and architecture GLB
before each command, so preview changes come from the project rather than a
stale temporary copy. The server uses port 3011. Stop an existing server before
starting another. This is a machine-local setup; it does not replace the shared
workspace lockfile or configure the protected main application's runtime.

Why: macOS had marked dependency files `dataless`, leaving the compiler blocked
while cloud storage fetched individual files. Keep generated dependencies and
build output outside cloud storage. Source files still need to be kept local.

The runtime lock now uses the exact `apps/web` importer and package snapshots
from the workspace lock. Motion is 12.43.0, matching the declared ^12 range.
The permanent pnpm store is `~/.local/share/financial-tracker/pnpm-store`;
no dependency maintenance depends on `/private/tmp`.

After intentional dependency changes, sync the manifest using the wrapper,
then run `node scripts/starship-runtime-lock.cjs` from this worktree. In the
runtime directory run `pnpm install --frozen-lockfile --ignore-scripts
--store-dir "$HOME/.local/share/financial-tracker/pnpm-store"` using the bundled
Node/pnpm on PATH. The helper uses the runtime's existing ESLint YAML parser.
Stop the preview before rebuilding; restart it after the build completes so
an old server cannot serve a mixture of old and new chunks.

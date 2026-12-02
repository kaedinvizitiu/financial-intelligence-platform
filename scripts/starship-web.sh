#!/bin/bash
set -euo pipefail
# Keep generated dependencies/build output outside cloud-managed Documents.
project_dir="$(cd "$(dirname "$0")/.." && pwd)"
runtime_dir="$HOME/.local/share/financial-tracker/starship-web"
node_dir="/Users/kaedinvizitiu/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin"
export PATH="$node_dir:$PATH"
mkdir -p "$runtime_dir/src" "$runtime_dir/public/assets"
cp -R "$project_dir/apps/web/src/." "$runtime_dir/src/"
for config in package.json components.json next.config.ts tsconfig.json postcss.config.mjs eslint.config.mjs; do
  cp "$project_dir/apps/web/$config" "$runtime_dir/$config"
done
cp "$project_dir/apps/web/public/assets/starship_architecture.glb" "$runtime_dir/public/assets/"
cd "$runtime_dir"
# Read credentials only into the local server process, never copy the file.
if [ "${1:-dev}" != "build" ] && [ -f "$project_dir/../Financial Tracker/.env.local" ]; then
  set -a
  source "$project_dir/../Financial Tracker/.env.local"
  set +a
fi
case "${1:-dev}" in
  build) node node_modules/next/dist/bin/next build ;;
  start) node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3011 ;;
  dev) node node_modules/next/dist/bin/next dev --webpack --hostname 127.0.0.1 --port 3011 ;;
  *) echo "usage: bash scripts/starship-web.sh [build|start|dev]"; exit 2 ;;
esac

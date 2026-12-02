// Project the web importer from the workspace lock without resolving new versions.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const runtime = path.join(require('node:os').homedir(), '.local/share/financial-tracker/starship-web');
const fromEslint = createRequire(require.resolve('eslint', { paths: [runtime] }));
const yaml = fromEslint('js-yaml');
const lock = yaml.load(fs.readFileSync(path.join(__dirname, '../pnpm-lock.yaml'), 'utf8'));
if (!lock.importers['apps/web']) throw new Error('Web lock importer missing');
lock.importers = { '.': lock.importers['apps/web'] };
fs.writeFileSync(path.join(runtime, 'pnpm-lock.yaml'), yaml.dump(lock, { lineWidth: -1, noRefs: true }));
console.log('Runtime lock matches workspace web resolutions.');

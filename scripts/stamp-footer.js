/**
 * Stamp the version from package.json into the website before it is built. The footer shows it.
 * Usage: node scripts/stamp-footer.js [commit]
 */
const fs = require('fs');
const path = require('path');
const { version } = require('../package.json');

const commit = process.argv[2];
if (commit && !/^[0-9a-f]{7,40}$/.test(commit)) {
  console.error(`Usage: node scripts/stamp-footer.js [commit], got "${commit}"`);
  process.exit(1);
}

const label = commit ? `v${version} (${commit.slice(0, 7)})` : `v${version}`;
const target = path.join(__dirname, '..', 'src', 'environments', 'version.ts');
const source = fs.readFileSync(target, 'utf8');
const next = source.replace(/(export const version = )'[^']*';/, `$1'${label}';`);
if (!next.includes(`'${label}'`)) {
  console.error(`Could not set the version in ${target}`);
  process.exit(1);
}
fs.writeFileSync(target, next);
console.log(`Website version: ${label}`);

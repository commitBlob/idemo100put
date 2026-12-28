// The workflows look for the built script by name (to see that a release is live). Fails the build when a pattern
// there no longer matches what the build writes, instead of failing later on a pull request or after a release.
// Usage: node scripts/check-workflow-patterns.js (after a production build)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const workflows = path.join(root, '.github/workflows');
const index = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');

let found = 0;
let stale = 0;
for (const file of fs.readdirSync(workflows)) {
  const text = fs.readFileSync(path.join(workflows, file), 'utf8');
  for (const [, pattern] of text.matchAll(/grep -oE '(main[^']*)'/g)) {
    found++;
    if (!new RegExp(pattern).test(index)) {
      console.error(`${file}: '${pattern}' matches no script in dist/index.html`);
      stale++;
    }
  }
}
if (!found) {
  console.error("No \"grep -oE 'main...'\" pattern found in the workflows: update this check");
}
console.log(found && !stale ? `workflow patterns ok (${found})` : 'workflow patterns FAILED');
process.exit(found && !stale ? 0 : 1);

// Fails when a wiki page names a file that no longer exists. Usage: node docs/wiki/lint.js
const fs = require('fs');
const path = require('path');
let missing = 0;
for (const page of fs.readdirSync(__dirname).filter(f => f.endsWith('.md'))) {
  const list = /^---\nfiles: \[([^\]]*)\]/.exec(fs.readFileSync(path.join(__dirname, page), 'utf8'));
  for (const file of list ? list[1].split(',').map(s => s.trim()) : []) {
    if (!fs.existsSync(path.join(__dirname, '../..', file))) {
      console.error(`${page}: ${file} does not exist`);
      missing++;
    }
  }
}
console.log(missing ? `${missing} missing files` : 'wiki ok');
process.exit(missing ? 1 : 0);

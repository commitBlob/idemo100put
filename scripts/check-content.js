// Checks what editors change through Pages CMS (src/content/apartments, and the photos it names) before tests and builds.
// The form in .pages.yml enforces most of this already. It cannot see a photo deleted from the library while still in use.
// Usage: node scripts/check-content.js [project folder]
const fs = require('fs');
const path = require('path');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const contentFolder = path.join(root, 'src/content/apartments');
const photoFolder = path.join(root, 'src/assets/images/apartments');
const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
// The first photos are the preview on the apartment page.
const fewestPhotos = 6;
// The server refuses a whole release over one other name: same rule as "image" in server-fetch-release.sh.
const allowedPhoto = /^([A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(jpg|jpeg|png|svg|webp|gif|JPG|JPEG|PNG)$/;

const problems = [];
const filled = value => typeof value === 'string' && value.replace(/<[^>]*>|&nbsp;/g, '').trim() !== '';

const photoFiles = new Set(fs.readdirSync(photoFolder, { recursive: true, withFileTypes: true })
  .filter(entry => !entry.isDirectory())
  .map(entry => path.relative(photoFolder, path.join(entry.parentPath, entry.name)).split(path.sep).join('/')));
for (const file of photoFiles) {
  if (path.basename(file) !== '.gitkeep' && !allowedPhoto.test(file)) {
    problems.push(`photo "${file}": rename it, using only letters, digits, - and _`);
  }
}

function check(content, problem) {
  const photo = (address, use) => {
    const file = String(address).replace(/^\/assets\/images\/apartments\//, '');
    if (file === address || !photoFiles.has(file)) {
      problem(`${use} ${address} does not exist`);
    }
  };
  if (!filled(content.address)) {
    problem('the address is empty');
  }
  photo(content.cover, 'the cover photo');
  const photos = Array.isArray(content.photos) ? content.photos : [];
  if (photos.length < fewestPhotos) {
    problem(`has ${photos.length} photos, at least ${fewestPhotos} are needed`);
  }
  photos.forEach((address, i) => photo(address, `photo ${i + 1}`));
  if (new Set(photos).size !== photos.length) {
    problem('shows the same photo twice');
  }
  for (const month of months) {
    const price = content.prices && content.prices[month];
    if (!(typeof price === 'number' && price > 0)) {
      problem(`has no price for ${month}`);
    }
  }
  (content.facilities || []).forEach((facility, i) => {
    if (!/^[a-z0-9_]+$/.test(facility.icon) || !filled(facility.eng) || !filled(facility.cro)) {
      problem(`facility ${i + 1} needs an icon and a name in both languages`);
    }
  });
  for (const language of ['eng', 'cro']) {
    if (!filled(content[language] && content[language].description)) {
      problem(`has no description (${language})`);
    }
  }
}

for (const name of ['lavanda', 'love-and-hope', 'old-port', 'old-town']) {
  const problem = text => problems.push(`${name}: ${text}`);
  try {
    check(JSON.parse(fs.readFileSync(path.join(contentFolder, `${name}.json`), 'utf8')), problem);
  } catch (error) {
    problem(error.message);
  }
}

problems.forEach(problem => console.error(problem));
console.log(problems.length ? `content FAILED (${problems.length})` : 'content ok');
process.exit(problems.length ? 1 : 0);

// Editors upload photos straight from a phone. In the built site, make the big ones smaller and remove the place where
// a photo was taken. Photos that need neither are left exactly as they are.
// Usage: node scripts/shrink-photos.js [folder] (after a production build)
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const folder = path.resolve(process.argv[2] || path.join(__dirname, '../dist/assets/images/apartments'));
const longestSide = 1600;

// The first list of tags in the photo's EXIF data has an entry 0x8825 when there is GPS data.
function hasPlace({ exif, xmp }) {
  if (xmp && xmp.includes('GPS')) {
    return true;
  }
  if (!exif) {
    return false;
  }
  try {
    const tiff = exif.subarray(exif.toString('latin1', 0, 4) === 'Exif' ? 6 : 0);
    const little = tiff.toString('latin1', 0, 2) === 'II';
    const short = at => little ? tiff.readUInt16LE(at) : tiff.readUInt16BE(at);
    const start = little ? tiff.readUInt32LE(4) : tiff.readUInt32BE(4);
    return Array.from({ length: short(start) }, (_, i) => short(start + 2 + i * 12)).includes(0x8825);
  } catch {
    return true; // unreadable, so remove it to be safe
  }
}

(async () => {
  let changed = 0;
  for (const entry of fs.readdirSync(folder, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      continue;
    }
    const file = path.join(entry.parentPath, entry.name);
    const before = fs.readFileSync(file);
    const photo = sharp(before);
    const metadata = await photo.metadata();
    if (Math.max(metadata.width, metadata.height) <= longestSide && !hasPlace(metadata)) {
      continue;
    }
    // Writes the same format without any metadata, so turn the photo the right way up first.
    let small = photo.rotate().resize({ width: longestSide, height: longestSide, fit: 'inside', withoutEnlargement: true });
    if (metadata.format === 'jpeg') {
      small = small.jpeg({ quality: 82, mozjpeg: true });
    }
    const after = await small.toBuffer();
    fs.writeFileSync(file, after);
    console.log(`${path.relative(folder, file)}: ${Math.round(before.length / 1024)} kB to ${Math.round(after.length / 1024)} kB`);
    changed++;
  }
  console.log(`photos ok (${changed} changed)`);
})().catch(error => {
  console.error(error);
  process.exit(1);
});

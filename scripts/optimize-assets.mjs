import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const assetDirectory = path.resolve('public/assets');
const limits = {
  'passport.jpg': 1200,
  'about.PNG': 1200,
  'kitui_AI.png': 1600,
  'tukomaji.png': 1600,
};
const names = [
  'aiSentiment.jpg',
  'ecommerce.jpg',
  'kitui_AI.png',
  'tukomaji.png',
  'passport.jpg',
  'about.PNG',
  'project.png',
];

for (const name of names) {
  const source = path.join(assetDirectory, name);
  const limit = limits[name] || 1800;
  const isPng = name.toLowerCase().endsWith('.png');
  const temporary = `${source}.optimized${isPng ? '.png' : '.jpg'}`;
  const pipeline = sharp(source)
    .rotate()
    .resize({ width: limit, height: limit, fit: 'inside', withoutEnlargement: true });

  if (isPng) {
    await pipeline.png({ compressionLevel: 9, quality: 82 }).toFile(temporary);
  } else {
    await pipeline.jpeg({ quality: 82, progressive: true, mozjpeg: true }).toFile(temporary);
  }

  await fs.rename(temporary, source);
}

const portrait = await sharp(path.join(assetDirectory, 'passport.jpg'))
  .resize(420, 630, { fit: 'cover' })
  .toBuffer();

const socialCard = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#f7f8f4"/>
    <rect width="24" height="630" fill="#167d69"/>
    <text x="70" y="100" font-family="Arial" font-size="22" font-weight="700" fill="#167d69">DENIS MWANZIA</text>
    <text x="70" y="205" font-family="Arial" font-size="58" font-weight="700" fill="#17211f">Software built</text>
    <text x="70" y="270" font-family="Arial" font-size="58" font-weight="700" fill="#17211f">for real-world problems.</text>
    <text x="70" y="350" font-family="Arial" font-size="26" fill="#45534f">Full-stack · AI · Networking</text>
    <text x="70" y="445" font-family="Arial" font-size="24" font-weight="700" fill="#167d69">denismwanzia.netlify.app</text>
  </svg>
`);

await sharp(socialCard)
  .composite([{ input: portrait, left: 780, top: 0 }])
  .jpeg({ quality: 88, progressive: true, mozjpeg: true })
  .toFile(path.join(assetDirectory, 'og-image.jpg'));

console.log('Portfolio assets optimized.');

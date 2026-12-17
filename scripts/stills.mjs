// Cuts the 20 package stills from the loops in public/clips. Needs ffmpeg on PATH.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const clips = fileURLToPath(new URL('../public/clips/', import.meta.url));
const shots = [
  ['hero-salt-fire', 0.35], ['hero-salt-fire', 1.95], ['chilli-prawns', 0.9], ['gold-dumplings', 0.9], ['hero-salt-fire', 1.1],
  ['cherry-lift', 2.6], ['cocktails', 0.6], ['steak-sauce', 1.4], ['steak-sauce', 2.6], ['cocktails', 1.5],
  ['dumpling-steam', 3.2], ['steak-sauce', 0.45], ['cocktails', 2.4], ['chilli-prawns', 3.2], ['cocktails', 3.4],
  ['gold-dumplings', 4], ['cocktails', 4.25], ['dumpling-steam', 0.6], ['cherry-lift', 4], ['steak-sauce', 3.8],
];

mkdirSync(`${clips}stills`, { recursive: true });
for (const [i, [clip, time]] of shots.entries()) {
  const frame = execFileSync('ffmpeg', [
    '-nostdin', '-v', 'error', '-ss', String(time), '-i', `${clips}${clip}.mp4`,
    '-frames:v', '1', '-c:v', 'png', '-f', 'image2pipe', '-',
  ], { maxBuffer: 32 * 1024 * 1024 });
  await sharp(frame)
    .resize(320, 568, { fit: 'cover' })
    .webp({ quality: 72 })
    .withExif({ IFD0: { ImageDescription: `Frame from ${clip}.mp4 at ${time}s` } })
    .toFile(`${clips}stills/${String(i + 1).padStart(2, '0')}.webp`);
}
console.log(`${shots.length} stills written`);

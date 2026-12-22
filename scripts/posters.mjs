// Makes small WebP posters from the JPEGs in public/clips. Run after replacing a poster.
import { mkdir, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const source = new URL('../public/clips/', import.meta.url);
const target = new URL('posters/', source);
const widths = [320, 480, 720, 1080, 1440, 1920];

await mkdir(target, { recursive: true });
const only = new Set(process.argv.slice(2));
const posters = (await readdir(source)).filter((file) =>
  file.endsWith('.jpg') && (!only.size || only.has(file.slice(0, -4))),
);

for (const file of posters) {
  const image = sharp(fileURLToPath(new URL(file, source)));
  const { width } = await image.metadata();
  const exif = { IFD0: { ImageDescription: `Frame from ${file.replace('.jpg', '.mp4')}` } };
  const sizes = [...new Set([...widths.filter((w) => w <= width), width])].sort((a, b) => a - b);
  for (const w of sizes) {
    const name = file.replace('.jpg', `-${w}.webp`);
    const output = fileURLToPath(new URL(name, target));
    const { size } = await image.clone().resize(w).webp({ quality: 78 }).withExif(exif).toFile(output);
    console.log(name, `${Math.round(size / 1024)} KB`);
  }
}

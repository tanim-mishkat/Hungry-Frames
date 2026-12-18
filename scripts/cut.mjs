// Cuts the web films, their posters and the photos from the originals in _clips/.
// Needs the originals and ffmpeg on PATH. Every moment is used once on the page.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const src = {
  restaurant: '_clips/01 AQMuLOIO78-oMi_NYXi2 1920x1080.mov',
  plates: '_clips/02 AQNTKpstVws7vugq0ItJ 1080x1350.mov',
  dumplings: '_clips/03 AQPl_RPApqk0KMj9XUnB 720x900.mov',
  valentine: '_clips/04 AQMX_aDhUC9Aig6z_y0i 1080x1920.mov',
  chef: '_clips/05 snapgram.io_DaAaF8Og 720x1280.mov',
  steakhouse: '_clips/06 snapgram.io_tabus5f8 720x1280.mov',
  bakery: '_clips/07 AQPKJKyVw9QuRUbiW-1p 1280x720.mov',
  cakes: '_clips/08 AQMydrus0uT7DfPzlD3f 1080x1920.mov',
  cherry: '_clips/Cake.mp4',
  hearts: '_clips/Cake 1.mp4',
};

// parts: [start, end] seconds in the original. crop: [w, h, x, y] in source pixels.
// audio: keep the original sound (the Work films, which play it only when a visitor turns it on).
// Crops on 'chef' stop above the logo at the foot of its frames; on 'hearts' they sit between its text and logo.
const films = [
  // The hero's shot list in src/data/site.ts follows these parts: change both together.
  { name: 'hero-wide', from: 'restaurant', size: [1920, 1080], crf: 27, poster: 0.5,
    parts: [[37.97, 39.5], [39.58, 40.85], [36.0, 37.9], [54.7, 55.8], [52.1, 53.55]] },
  { name: 'hero-tall', from: 'valentine', size: [1080, 1920], crf: 27, poster: 1.0,
    parts: [[7.5, 10.4], [15.9, 19.0], [10.85, 13.6]] },
  { name: 'grill', from: 'steakhouse', audio: true, size: [720, 1280], poster: 0.9,
    parts: [[18.64, 19.2], [19.28, 20.04], [22.2, 23.04], [23.12, 24.12], [25.48, 26.4]] },
  { name: 'cocktails', from: 'steakhouse', audio: true, size: [720, 1280], poster: 0.7,
    parts: [[1.0, 2.08], [2.16, 2.8], [10.12, 11.08]] },
  { name: 'dim-sum', from: 'restaurant', audio: true, size: [1920, 1080], crf: 27, poster: 2.2,
    parts: [[40.9, 42.35], [42.42, 43.55]] },
  { name: 'cherry-lift', from: 'cherry', audio: true, size: [720, 1280], speed: 0.8, poster: 2.6,
    parts: [[10.0, 13.25]] },
  { name: 'chilli-prawns', from: 'plates', audio: true, size: [1080, 1350], poster: 0.9,
    parts: [[5.8, 7.64], [7.75, 10.15]] },
  { name: 'gold-dumplings', from: 'dumplings', audio: true, size: [720, 900], poster: 1.0,
    parts: [[0.3, 2.4], [12.4, 16.5]] },
  // Skips 18.0–19.0, where a maker's name engraved on the palette knife can be read.
  { name: 'frosting', from: 'bakery', audio: true, size: [576, 720], crop: [576, 720, 352, 0], poster: 0.6,
    parts: [[14.44, 15.5], [16.0, 17.25], [19.5, 20.64]] },
  { name: 'torch', from: 'chef', audio: true, size: [720, 900], crop: [720, 900, 0, 140], poster: 1.6,
    parts: [[5.3, 6.38], [6.5, 7.6]] },
  { name: 'dining-room', from: 'restaurant', size: [1920, 1080], crf: 28, poster: 0.4,
    parts: [[18.6, 20.74], [20.8, 21.78], [21.84, 22.83]] },
  { name: 'bao', from: 'plates', size: [1080, 1350], poster: 1.0,
    parts: [[10.36, 12.88]] },
];

const photos = [
  { name: 'scallops', from: 'chef', at: 12.0, crop: [720, 900, 0, 140] },
  { name: 'latte-pour', from: 'bakery', at: 52.4, crop: [576, 720, 360, 0] },
  { name: 'cheesecake', from: 'cakes', at: 9.8, crop: [1080, 1350, 0, 570] },
  { name: 'heart-cake', from: 'hearts', at: 4.55, crop: [576, 720, 72, 420] },
  { name: 'espresso', from: 'bakery', at: 45.9, crop: [576, 720, 400, 0] },
  { name: 'prep-line', from: 'restaurant', at: 48.6, crop: [864, 1080, 528, 0] },
  { name: 'laid-table', from: 'restaurant', at: 25.0, crop: [1920, 1080, 0, 0], widths: [720, 1280, 1920] },
  // "From kitchen to screen", one per step.
  { name: 'bar', from: 'steakhouse', at: 8.2, crop: [720, 900, 0, 190] },
  { name: 'salt', from: 'chef', at: 0.2, crop: [720, 900, 0, 140] },
  { name: 'flower-plate', from: 'steakhouse', at: 21.2, crop: [720, 900, 0, 300] },
  { name: 'lamp', from: 'steakhouse', at: 32.4, crop: [720, 900, 0, 300] },
];

// Pass names to cut only those, e.g. `node scripts/cut.mjs torch scallops`.
const only = new Set(process.argv.slice(2));
const wanted = ({ name }) => !only.size || only.has(name);

const ff = (args, opts) => execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', ...args], opts);
const cropFilter = (c) => (c ? `crop=${c.join(':')},` : '');
const out = (path) => `${root}public/${path}`;

mkdirSync(out('clips'), { recursive: true });
mkdirSync(out('photos'), { recursive: true });

for (const { name, from, size: [w, h], crop, parts, speed = 1, crf = 26, poster, audio = false } of films.filter(wanted)) {
  const inputs = parts.flatMap(([a, b]) => ['-ss', String(a), '-t', (b - a).toFixed(3), '-i', `${root}${src[from]}`]);
  const chains = parts.map((_, i) =>
    `[${i}:v]${cropFilter(crop)}scale=${w}:${h}:flags=lanczos,setpts=PTS/${speed},setsar=1,format=yuv420p[v${i}]`);
  // Sound runs on unbroken from the first part for the film's length, so music never jumps at the
  // picture's cuts; it is slowed to match, faded at the loop ends and levelled across the films.
  const total = parts.reduce((sum, [a, b]) => sum + b - a, 0);
  if (audio) inputs.push('-ss', String(parts[0][0]), '-t', total.toFixed(3), '-i', `${root}${src[from]}`);
  const length = total / speed;
  const sound = audio ? [`[${parts.length}:a]atempo=${speed},aformat=sample_rates=48000:channel_layouts=stereo,`
    + `afade=t=in:d=0.08,afade=t=out:st=${(length - 0.08).toFixed(3)}:d=0.08,loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000[aout]`] : [];
  const joined = `${parts.map((_, i) => `[v${i}]`).join('')}concat=n=${parts.length}:v=1:a=0[out]`;
  const file = out(`clips/${name}.mp4`);
  ff([...inputs, '-filter_complex', [...chains, ...sound, joined].join(';'), '-map', '[out]',
    ...(audio ? ['-map', '[aout]', '-c:a', 'aac', '-b:a', '128k'] : ['-an']),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-profile:v', 'high',
    '-maxrate', '6M', '-bufsize', '12M',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
    '-movflags', '+faststart', '-metadata', `comment=Cut from ${src[from].slice(7)}`, file]);
  ff(['-ss', String(poster), '-i', file, '-frames:v', '1', '-q:v', '2', out(`clips/${name}.jpg`)]);
  console.log(`clips/${name}.mp4`);
}

for (const { name, from, at, crop, widths = [360, Math.min(720, crop[0])] } of photos.filter(wanted)) {
  const frame = ff(['-ss', String(at), '-i', `${root}${src[from]}`, '-frames:v', '1',
    '-vf', `${cropFilter(crop)}format=rgb24`, '-c:v', 'png', '-f', 'image2pipe', '-'], { maxBuffer: 64 * 1024 * 1024 });
  const exif = { IFD0: { ImageDescription: `Frame from ${src[from].slice(7)} at ${at}s, filmed by Hungry Frames` } };
  for (const width of widths) {
    await sharp(frame).resize(width).webp({ quality: 80 }).withExif(exif).toFile(out(`photos/${name}-${width}.webp`));
  }
  console.log(`photos/${name}`);
}

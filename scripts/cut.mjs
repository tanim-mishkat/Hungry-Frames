// Cuts the web films, their posters, the photos and the sound from the originals in _clips/.
// Needs the originals and ffmpeg on PATH. Every moment is used once on the page.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const src = {
  // Filmed by Hungry Frames.
  restaurant: '01 AQMuLOIO78-oMi_NYXi2 1920x1080.mov',
  plates: '02 AQNTKpstVws7vugq0ItJ 1080x1350.mov',
  dumplings: '03 AQPl_RPApqk0KMj9XUnB 720x900.mov',
  valentine: '04 AQMX_aDhUC9Aig6z_y0i 1080x1920.mov',
  chef: '05 snapgram.io_DaAaF8Og 720x1280.mov',
  steakhouse: '06 snapgram.io_tabus5f8 720x1280.mov',
  bakery: '07 AQPKJKyVw9QuRUbiW-1p 1280x720.mov',
  cakes: '08 AQMydrus0uT7DfPzlD3f 1080x1920.mov',
  cherry: 'Cake.mp4',
  hearts: 'Cake 1.mp4',
  // Free stock of shoots, screens, London and a dinner table. Never in the portfolio. Sources: docs/FOOTAGE.md.
  grading: 'stock/mixkit-50610.mp4',
  phone: 'stock/mixkit-4853.mp4',
  shoot: 'stock/unsplash-0reZtj8eS-c.jpg',
  editor: 'stock/unsplash-VW2oU66mwbc.jpg',
  handset: 'stock/unsplash-ta-3Jfd4Ti4.jpg',
  london: 'stock/unsplash-j0Sl8er69_4.jpg',
  table: 'stock/unsplash-lc-RbsnQO8M.jpg',
};
const path = (from) => `${root}_clips/${src[from]}`;

// A part is [start, end] seconds in the original, or { from, at, crop } to cut from another one.
// crop: [w, h, x, y] in source pixels. fps: needed when the originals' frame rates differ. The films are silent; the page has its own sound, below.
// The crop on 'chef' stops above the logo at the foot of its frames.
const films = [
  // How it is made, then what is made, in turn.
  { name: 'hero-wide', from: 'restaurant', size: [1920, 1080], crf: 27, fps: '24000/1001', poster: 0.8,
    parts: [{ from: 'phone', at: [2.9, 4.7], crop: [2304, 1296, 900, 560] }, [37.97, 39.5],
      { from: 'grading', at: [2.6, 4.6] }, [39.58, 40.85]] },
  { name: 'hero-tall', from: 'valentine', size: [1080, 1920], crf: 27, fps: 30, poster: 0.8,
    parts: [{ from: 'phone', at: [2.9, 4.7], crop: [1080, 1920, 1760, 240] }, [7.5, 9.4],
      { from: 'grading', at: [2.6, 4.6], crop: [1215, 2160, 560, 0] }, [15.9, 17.6]] },
  { name: 'grill', from: 'steakhouse', size: [720, 1280], poster: 0.9,
    parts: [[18.64, 19.2], [19.28, 20.04], [22.2, 23.04], [23.12, 24.12], [25.48, 26.4]] },
  { name: 'cocktails', from: 'steakhouse', size: [720, 1280], poster: 0.7,
    parts: [[1.0, 2.08], [2.16, 2.8], [10.12, 11.08]] },
  { name: 'dim-sum', from: 'restaurant', size: [1920, 1080], crf: 27, poster: 2.2,
    parts: [[40.9, 42.35], [42.42, 43.55]] },
  { name: 'cherry-lift', from: 'cherry', size: [720, 1280], speed: 0.8, poster: 2.6,
    parts: [[10.0, 13.25]] },
  { name: 'chilli-prawns', from: 'plates', size: [1080, 1350], poster: 0.9,
    parts: [[5.8, 7.64], [7.75, 10.15]] },
  { name: 'gold-dumplings', from: 'dumplings', size: [720, 900], poster: 1.0,
    parts: [[0.3, 2.4], [12.4, 16.5]] },
  // Skips 18.0–19.0, where a maker's name engraved on the palette knife can be read.
  { name: 'frosting', from: 'bakery', size: [576, 720], crop: [576, 720, 352, 0], poster: 0.6,
    parts: [[14.44, 15.5], [16.0, 17.25], [19.5, 20.64]] },
  { name: 'torch', from: 'chef', size: [720, 900], crop: [720, 900, 0, 140], poster: 1.6,
    parts: [[5.3, 6.38], [6.5, 7.6]] },
];

// Without at, the original is a photo. look: ffmpeg filters that finish a frame of video as a photograph.
const crisp = 'unsharp=5:5:0.5';
const photos = [
  // The sixteen stills in the portfolio, 4:5, from moments the films do not use.
  { name: 'dome', from: 'restaurant', at: 52.6, crop: [864, 1080, 700, 0], look: crisp },
  { name: 'smoke', from: 'restaurant', at: 55.251, crop: [864, 1080, 230, 0], look: crisp },
  { name: 'beef', from: 'restaurant', at: 51.892, crop: [720, 900, 690, 180], look: `eq=contrast=1.06:brightness=-0.03:saturation=0.95,${crisp}` },
  { name: 'bao', from: 'plates', at: 11.126, crop: [864, 1080, 150, 190], look: crisp },
  { name: 'shank', from: 'valentine', at: 13, crop: [1080, 1350, 0, 570], look: crisp },
  { name: 'salt', from: 'chef', at: 0.2, crop: [720, 900, 0, 140], look: crisp },
  { name: 'wings', from: 'chef', at: 13.1, crop: [720, 900, 0, 140], look: crisp },
  { name: 'burgers', from: 'chef', at: 11.25, crop: [720, 900, 0, 140], look: crisp },
  { name: 'scallops', from: 'chef', at: 12.117, crop: [720, 900, 0, 140], look: crisp },
  { name: 'salmon', from: 'chef', at: 13.533, crop: [720, 900, 0, 140], look: crisp },
  { name: 'flowers', from: 'steakhouse', at: 21.02, crop: [720, 900, 0, 300], look: crisp },
  // Starts below the crest on the bottle's neck.
  { name: 'wine', from: 'steakhouse', at: 0.92, crop: [720, 900, 0, 370], look: crisp },
  { name: 'latte', from: 'bakery', at: 52.61, crop: [576, 720, 400, 0], look: crisp },
  { name: 'espresso', from: 'bakery', at: 45.32, crop: [576, 720, 400, 0], look: crisp },
  { name: 'blueberry', from: 'cakes', at: 9.91, crop: [1080, 1350, 0, 570], look: crisp },
  { name: 'hearts', from: 'hearts', at: 4.6, crop: [576, 720, 72, 420], look: crisp },
  // "From kitchen to screen", one per step, 3:2.
  { name: 'film', from: 'shoot', crop: [2700, 1800, 250, 0], widths: [480, 960, 1600] },
  { name: 'edit', from: 'editor', crop: [2427, 1618, 400, 0], widths: [480, 960, 1600] },
  { name: 'post', from: 'handset', crop: [3200, 2133, 0, 0], widths: [480, 960, 1600] },
  { name: 'ads', from: 'london', crop: [3200, 2133, 0, 0], widths: [480, 960, 1600] },
  // Behind the last screen.
  { name: 'table', from: 'table', crop: [2700, 1700, 0, 130], widths: [960, 1600, 2560] },
];

// Soundtracks, each from its original. 'page' plays under the page, the rest with their film in the viewer.
// 'steakhouse' stops before a voice at its end.
const sounds = [
  { name: 'page', from: 'bakery', at: [0, 80.4] },
  { name: 'restaurant', from: 'restaurant', at: [0, 68] },
  { name: 'plates', from: 'plates', at: [0, 34.8] },
  { name: 'dumplings', from: 'dumplings', at: [0, 25.4] },
  { name: 'chef', from: 'chef', at: [0, 22.2] },
  { name: 'steakhouse', from: 'steakhouse', at: [0, 35] },
  { name: 'cherry', from: 'cherry', at: [0, 16.2] },
];

// Pass names to cut only those, e.g. `node scripts/cut.mjs torch film page`.
const only = new Set(process.argv.slice(2));
const wanted = ({ name }) => !only.size || only.has(name);

const ff = (args, opts) => execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', ...args], opts);
const cropFilter = (c) => (c ? `crop=${c.join(':')},` : '');
const out = (file) => `${root}public/${file}`;

for (const folder of ['clips', 'photos', 'sound']) mkdirSync(out(folder), { recursive: true });

for (const { name, from, size: [w, h], crop, parts, speed = 1, crf = 26, fps, poster } of films.filter(wanted)) {
  const cuts = parts.map((part) => (Array.isArray(part) ? { from, at: part, crop } : part));
  const inputs = cuts.flatMap(({ from, at: [a, b] }) => ['-ss', String(a), '-t', (b - a).toFixed(3), '-i', path(from)]);
  const chains = cuts.map((cut, i) =>
    `[${i}:v]${cropFilter(cut.crop)}scale=${w}:${h}:flags=lanczos,setpts=PTS/${speed},${fps ? `fps=${fps},` : ''}setsar=1,format=yuv420p[v${i}]`);
  const joined = `${cuts.map((_, i) => `[v${i}]`).join('')}concat=n=${cuts.length}:v=1:a=0[out]`;
  const file = out(`clips/${name}.mp4`);
  ff([...inputs, '-filter_complex', [...chains, joined].join(';'), '-map', '[out]', '-an',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-profile:v', 'high',
    '-maxrate', '6M', '-bufsize', '12M',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
    '-movflags', '+faststart', '-metadata', `comment=Cut from ${[...new Set(cuts.map((cut) => src[cut.from]))].join(', ')}`, file]);
  ff(['-ss', String(poster), '-i', file, '-frames:v', '1', '-q:v', '2', out(`clips/${name}.jpg`)]);
  console.log(`clips/${name}.mp4`);
}

for (const { name, from, at, crop, look, widths = [480, Math.min(960, crop[0])] } of photos.filter(wanted)) {
  const seek = at === undefined ? [] : ['-ss', String(at)];
  const frame = ff([...seek, '-i', path(from), '-frames:v', '1',
    '-vf', `${cropFilter(crop)}${look ? `${look},` : ''}format=rgb24`, '-c:v', 'png', '-f', 'image2pipe', '-'], { maxBuffer: 64 * 1024 * 1024 });
  const exif = { IFD0: { ImageDescription: `From ${src[from]}${at === undefined ? '' : ` at ${at}s`}` } };
  for (const width of widths) {
    await sharp(frame).resize(width).webp({ quality: 80 }).withExif(exif).toFile(out(`photos/${name}-${width}.webp`));
  }
  console.log(`photos/${name}`);
}

// Levelled to the same quiet loudness (iPhones ignore a volume set in script), with fades so the loop has no seam.
for (const { name, from, at: [a, b] } of sounds.filter(wanted)) {
  ff(['-ss', String(a), '-t', String(b - a), '-i', path(from), '-vn', '-map_metadata', '-1',
    '-af', `loudnorm=I=-24:TP=-2:LRA=11,afade=t=in:d=0.6,afade=t=out:st=${(b - a - 1.2).toFixed(2)}:d=1.2,aresample=48000`,
    '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', out(`sound/${name}.m4a`)]);
  console.log(`sound/${name}.m4a`);
}

// Cuts the web films, their posters and the photos from the originals in _clips/.
// Needs the originals and ffmpeg on PATH. Every moment is used once on the page.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { buildFullFilms, buildPreviews } from './portfolio.mjs';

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
  // Free stock for the step films and the phone hero only, never shown as our work. Sources and licences: docs/FOOTAGE.md.
  lens: '_clips/stock/mixkit-44076.mp4',
  grading: '_clips/stock/mixkit-50610.mp4',
  handset: '_clips/stock/mixkit-4915.mp4',
  pasta: '_clips/stock/mixkit-12171.mp4',
  egg: '_clips/stock/mixkit-3084.mp4',
  salad: '_clips/stock/mixkit-100348.mp4',
  pancakes: '_clips/stock/mixkit-4860.mp4',
};

// parts: [start, end] seconds in the original. crop: [w, h, x, y] in source pixels.
// A part may name its own original and crop: [start, end, from, crop]. Such a film needs fps, because originals differ.
// look: ffmpeg filters that grade the picture.
// audio: keep the original sound (the Work films, which play it after a visitor opens a film).
// Crops on 'chef' stop above the logo at the foot of its frames; on 'hearts' they sit between its text and logo.
// The step films are black and white, so colour on the page comes only from the food.
const mono = 'hue=s=0';
const heroParts = [[52.1, 53.55], [37.97, 39.5], [36.0, 37.9], [39.58, 40.85]];
const films = [
  { name: 'hero-wide', from: 'restaurant', size: [1440, 810], crf: 28, fps: 24, poster: 0.58,
    parts: heroParts },
  { name: 'hero-mobile', from: 'restaurant', size: [768, 432], crf: 29, fps: 24, parts: heroParts },
  // Bright food in the lower half, below the words.
  { name: 'hero-tall', size: [1080, 1920], fps: 24, crf: 28, poster: 0.6,
    parts: [
      [0.1, 1.75, 'pasta'],
      [2.5, 4.15, 'egg', [1215, 2160, 1200, 0]],
      [0.25, 1.9, 'salad', [1215, 2160, 1000, 0]],
      [6.3, 7.95, 'pancakes', [1215, 2160, 620, 0]],
    ] },
  { name: 'grill', from: 'steakhouse', audio: true, audioStart: 18.64, size: [720, 1280], poster: 1.93,
    parts: [[32.30, 32.99], [18.64, 20.04], [22.20, 25.16], [25.50, 27.96], [28.18, 30.66]] },
  { name: 'cocktails', from: 'steakhouse', audio: true, size: [720, 1280], speed: 0.91, poster: 3.52,
    parts: [[4.75, 6.01], [6.21, 7.38], [1.0, 2.08], [10.12, 13.90], [2.16, 2.8], [33.36, 34.06]] },
  { name: 'dim-sum', from: 'restaurant', audio: true, size: [864, 1080], crop: [864, 1080, 528, 0], speed: 0.85, poster: 7.15,
    parts: [[17.18, 17.69], [23.89, 25.57], [26.91, 27.58], [48.04, 49.00], [40.93, 44.08]] },
  { name: 'cherry-lift', from: 'cherry', audio: true, size: [432, 768], speed: 0.68, poster: 4.18,
    // The first insert is framed low, clear of the boxes in the upper background.
    parts: [[9.46, 9.93, 'cherry', [504, 896, 108, 384]], [10.03, 13.54],
      [13.56, 14.33, 'cherry', [432, 768, 160, 40]], [14.36, 15.18]] },
  { name: 'chilli-prawns', from: 'plates', audio: true, size: [720, 900], speed: 0.94, poster: 6.30,
    // The tight final overhead excludes the bao basket used in Contact.
    parts: [[0.72, 5.64], [5.82, 7.65], [7.76, 10.10], [13.26, 16.92, 'plates', [720, 900, 180, 440]]] },
  { name: 'gold-dumplings', from: 'dumplings', audio: true, size: [720, 900], poster: 0.88,
    parts: [[0.62, 6.72], [7.75, 11.50], [11.95, 16.46]] },
  // Leave out the green frame at 15.16 and the palette knife engraving at 18.0–19.0.
  { name: 'frosting', from: 'bakery', audio: true, size: [576, 720], crop: [576, 720, 352, 0], speed: 0.94, poster: 10.65,
    parts: [[5.94, 6.32], [6.35, 7.65], [7.98, 9.18], [9.50, 11.72], [11.80, 14.24], [14.44, 15.11],
      [15.22, 15.49], [15.66, 16.10], [16.17, 17.37], [19.50, 20.86], [22.25, 23.65]] },
  { name: 'torch', from: 'chef', audio: true, size: [720, 900], crop: [720, 900, 0, 140], speed: 0.73, poster: 7.35,
    parts: [[1.69, 2.91], [15.77, 16.16], [16.32, 16.66], [20.67, 21.64], [21.76, 22.19], [5.36, 6.37], [6.43, 7.78]] },
  { name: 'dining-room', from: 'restaurant', size: [1280, 720], crf: 29, fps: 24, poster: 0.4, loopBlend: 12,
    parts: [[18.6, 20.74], [20.8, 21.78], [21.84, 22.83]] },
  { name: 'bao', from: 'plates', size: [720, 900], crf: 27, fps: 24, poster: 1.0, loopBlend: 10,
    parts: [[10.36, 12.88]] },
  { name: 'step-visit', from: 'restaurant', size: [1920, 1080], crf: 30, look: mono, poster: 0.4,
    parts: [[27.8, 30.4]] },
  // Cropped to the lens, and ends before the camera's brand comes into frame.
  { name: 'step-film', from: 'lens', size: [1920, 1080], crop: [2304, 1296, 1536, 480], crf: 30, look: `${mono},eq=contrast=1.1:brightness=0.02`, poster: 0.4,
    parts: [[0.1, 3.7]] },
  // Cropped to the controls, so no dish of someone else's shows, and ends before a menu opens.
  { name: 'step-deliver', from: 'grading', size: [1920, 1080], crop: [1920, 1080, 1920, 1000], crf: 30, look: mono, poster: 0.4,
    parts: [[2.6, 5.6]] },
  { name: 'step-post', from: 'handset', size: [1920, 1080], crf: 30, look: mono, poster: 0.4,
    parts: [[1.0, 5.0]] },
];

// Sixteen stills, 4:5, from moments and dishes the films do not show. look finishes a frame as a photograph.
const crisp = 'unsharp=5:5:0.5';
const photos = [
  { name: 'dumplings', from: 'valentine', at: 8.8, crop: [1080, 1350, 0, 130], look: crisp },
  { name: 'glasses', from: 'valentine', at: 16.8, crop: [1080, 1350, 0, 400], look: crisp },
  { name: 'cocoa', from: 'restaurant', at: 49.3, crop: [864, 1080, 560, 0], look: crisp },
  { name: 'smoke', from: 'restaurant', at: 55.251, crop: [864, 1080, 230, 0], look: crisp },
  { name: 'beef', from: 'restaurant', at: 51.892, crop: [720, 900, 690, 180], look: `eq=contrast=1.06:brightness=-0.03:saturation=0.95,${crisp}` },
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
];

// Pass names to cut only those, e.g. `node scripts/cut.mjs torch scallops`.
const [mode, ...names] = process.argv.slice(2);
const portfolioMode = mode === '--full' || mode === '--previews';
const only = new Set(portfolioMode ? names : process.argv.slice(2));
const wanted = ({ name }) => !only.size || only.has(name);

const ff = (args, opts) => execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', ...args], opts);
const cropFilter = (c) => (c ? `crop=${c.join(':')},` : '');
const lookFilter = (look) => (look ? `${look},` : '');
const out = (path) => `${root}public/${path}`;

mkdirSync(out('clips'), { recursive: true });
mkdirSync(out('photos'), { recursive: true });

if (portfolioMode) {
  const options = { root, sources: src, ff, wanted };
  if (mode === '--full') await buildFullFilms(options);
  else buildPreviews(options);
}

for (const { name, from, size: [w, h], crop, parts, speed = 1, fps, crf = 26, look, poster, loopBlend, audio = false, audioStart = parts[0][0] } of films.filter((film) => !portfolioMode && wanted(film))) {
  const inputs = parts.flatMap(([a, b, clip = from]) => ['-ss', String(a), '-t', (b - a).toFixed(3), '-i', `${root}${src[clip]}`]);
  const chains = parts.map(([, , , box = crop], i) =>
    `[${i}:v]${cropFilter(box)}scale=${w}:${h}:flags=lanczos,${lookFilter(look)}setpts=PTS/${speed},setsar=1,format=yuv420p[v${i}]`);
  const origins = [...new Set(parts.map(([, , clip = from]) => src[clip].slice(7)))].join(', ');
  // Sound runs on unbroken from the first part for the film's length, so music never jumps at the
  // picture's cuts; it is slowed to match, faded at the ends and levelled across the films.
  const total = parts.reduce((sum, [a, b]) => sum + b - a, 0);
  if (audio) inputs.push('-ss', String(audioStart), '-t', (total + 0.3).toFixed(3), '-i', `${root}${src[from]}`);
  const length = total / speed;
  const sound = audio ? [`[${parts.length}:a]atempo=${speed},aformat=sample_rates=48000:channel_layouts=stereo,atrim=duration=${length.toFixed(3)},`
    + `loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000,afade=t=in:d=0.1,afade=t=out:st=${(length - 0.18).toFixed(3)}:d=0.18[aout]`] : [];
  const output = loopBlend ? 'timeline' : 'out';
  const joined = `${parts.map((_, i) => `[v${i}]`).join('')}concat=n=${parts.length}:v=1:a=0${fps ? `,fps=${fps}` : ''}[${output}]`;
  const loop = [];
  if (loopBlend) {
    const lastFrame = Math.floor(length * fps);
    const dissolveStart = lastFrame - loopBlend;
    // Move the opening frames to the end as a dissolve, so the repeat resumes mid-shot.
    loop.push('[timeline]split=3[body][tail][head]',
      `[body]trim=start_frame=${loopBlend}:end_frame=${dissolveStart},setpts=PTS-STARTPTS[bodyCut]`,
      `[tail]trim=start_frame=${dissolveStart}:end_frame=${lastFrame},setpts=PTS-STARTPTS[tailCut]`,
      `[head]trim=end_frame=${loopBlend},setpts=PTS-STARTPTS[headCut]`,
      `[tailCut][headCut]xfade=duration=${loopBlend / fps}:offset=0,trim=end_frame=${loopBlend},format=yuv420p[blend]`,
      `[bodyCut][blend]concat=n=2:v=1:a=0,fps=${fps}[out]`);
  }
  const file = out(`clips/${name}.mp4`);
  ff([...inputs, '-filter_complex', [...chains, ...sound, joined, ...loop].join(';'), '-map', '[out]',
    ...(audio ? ['-map', '[aout]', '-c:a', 'aac', '-b:a', '128k'] : ['-an']),
    // Four reference frames keep 1080p at level 4.0. The preset's five make it 5.0, above many phone decoders.
    '-c:v', 'libx264', '-preset', 'slow', '-refs', '4', '-crf', String(crf), '-profile:v', 'high',
    '-maxrate', '6M', '-bufsize', '12M',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
    '-movflags', '+faststart', '-metadata', `comment=Cut from ${origins}`, file]);
  if (poster !== undefined) ff(['-ss', String(poster), '-i', file, '-frames:v', '1', '-q:v', '2', out(`clips/${name}.jpg`)]);
  console.log(`clips/${name}.mp4`);
}

for (const { name, from, at, crop, look } of photos.filter((photo) => !portfolioMode && wanted(photo))) {
  const frame = ff(['-ss', String(at), '-i', `${root}${src[from]}`, '-frames:v', '1',
    '-vf', `${cropFilter(crop)}${lookFilter(look)}format=rgb24`, '-c:v', 'png', '-f', 'image2pipe', '-'], { maxBuffer: 64 * 1024 * 1024 });
  const exif = { IFD0: { ImageDescription: `Frame from ${src[from].slice(7)} at ${at}s, filmed by Hungry Frames` } };
  for (const width of [240, 480, Math.min(960, crop[0])]) {
    await sharp(frame).resize(width).webp({ quality: 80 }).withExif(exif).toFile(out(`photos/${name}-${width}.webp`));
  }
  console.log(`photos/${name}`);
}

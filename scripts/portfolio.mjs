// Two independent web renditions of the Work films. The full version retains the
// source timeline. Reframes and replacement cards clear third-party names.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const end = Infinity;

// Covers: [in, out, safe photo timestamp, optional title]. Reframes: [in, out, [w,h,x,y]].
const full = [
  { name: 'chilli-prawns', from: 'plates', size: [720, 900], covers: [[30.4, end, 8.65]] },
  { name: 'grill', from: 'steakhouse', size: [540, 960], covers: [
    [2.81, 3.40, 10.72, 'Cocktail service'], [4.10, 4.63, 12.54, 'Cocktail service'],
    [7.70, 8.26, 18.97, 'From grill to table'], [14.84, 16.93, 23.60, 'From grill to table'], [36.73, end, 25.84],
  ] },
  { name: 'gold-dumplings', from: 'dumplings', size: [576, 720], covers: [[21.14, end, 14.20]] },
  { name: 'dim-sum', from: 'restaurant', size: [960, 540], covers: [
    [4.28, 8.25, 17.45, 'Dining room to kitchen'], [67.74, end, 43.16],
  ] },
  { name: 'frosting', from: 'bakery', size: [960, 540], covers: [
    [0, 5.74, 16.81, 'Cinnamon rolls and coffee'], [17.68, 19.32, 20.05, 'Finished by hand'],
    [27.28, 29.13, 26.58, 'Fresh from the oven'], [38.64, 39.77, 37.95, 'Cinnamon rolls and coffee'],
    [42.98, 44.43, 51.90, 'Coffee service'], [69.87, 71.05, 52.98, 'Coffee service'], [73.26, end, 72.18],
  ], reframes: [
    [5.74, 6.46, [768, 432, 256, 280]], [20.65, 25.54, [576, 324, 352, 214]],
    [29.13, 38.64, [768, 432, 256, 288]], [55.00, 63.63, [768, 432, 256, 0]],
    [63.63, 69.87, [768, 432, 256, 288]], [71.05, 73.26, [576, 324, 352, 270]],
  ], coverCrop: [576, 324, 352, 270] },
  { name: 'torch', from: 'chef', size: [576, 720], crop: [720, 900, 0, 140], covers: [
    [4.65, 5.34, 16.56, 'At the pass'], [7.78, 8.96, 7.20, 'At the pass'],
  ] },
  { name: 'valentine-table', from: 'valentine', size: [540, 960], covers: [
    [0, 6.54, 12.86, 'A Valentine’s dinner'], [24.40, end, 21.36],
  ] },
  { name: 'cherry-lift', from: 'cherry', size: [432, 768], covers: [[7.10, 9.37, 11.65, 'Cherry cake'], [15.29, end, 14.97]],
    reframes: [[0, 7.10, [432, 768, 144, 511]], [9.37, 10.01, [504, 896, 108, 384]],
      [13.54, 14.35, [432, 768, 160, 40]]] },
  { name: 'seasonal-cakes', from: 'cakes', size: [540, 960], covers: [
    [0.50, 4.86, 10.62, 'Seasonal cakes'], [17.60, end, 14.15],
  ] },
  { name: 'heart-cakes', from: 'hearts', size: [576, 720], crop: [576, 720, 72, 420],
    reframes: [[5.03, 8.14, [400, 500, 100, 410]]] },
];

const excerpts = [
  ['chilli-prawns', 4.85, 7.2, [480, 600]],
  ['grill', 0.92, 7.15, [432, 768]],
  ['gold-dumplings', 0.35, 7.2, [480, 600]],
  ['dim-sum', 1.42, 6.9, [480, 600]],
  ['frosting', 6.75, 7.15, [480, 600]],
  ['torch', 0.82, 7.15, [480, 600]],
  ['cherry-lift', 0.45, 7.1, [432, 768]],
];

const newPreviews = [
  { name: 'valentine-table', from: 'valentine', crop: [1080, 1350, 0, 365], posterSize: [720, 900], parts: [[10.91, 15.1], [19.65, 22.55]], poster: 2.1 },
  { name: 'seasonal-cakes', from: 'cakes', crop: [1080, 1350, 0, 350], posterSize: [720, 900], parts: [[9.85, 12.02], [12.23, 16.94]], poster: 1.45 },
  { name: 'heart-cakes', from: 'hearts', crop: [576, 720, 72, 420], posterSize: [576, 720], parts: [[0.52, 4.82], [8.39, 11.24]], poster: 2.75 },
];

const cropFilter = (crop) => crop ? 'crop=' + crop.join(':') + ',' : '';
const filterSize = ([w, h]) => 'scale=' + w + ':' + h + ':flags=lanczos';
const encode = (quality, maxrate, bufsize) => ['-c:v', 'libx264', '-preset', 'fast', '-crf', quality, '-maxrate', maxrate,
  '-bufsize', bufsize, '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart',
  '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-map_metadata', '-1'];

function probe(input) {
  return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type', '-of', 'json', input], { encoding: 'utf8' }));
}

function xml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

async function makeCard(ff, input, stillAt, sourceCrop, size, title, path) {
  const [w, h] = size;
  const crop = sourceCrop ?? undefined;
  // Small safety crops are padded instead of upscaled.
  const vw = Math.min(w, crop?.[0] ?? w);
  const vh = Math.min(h, crop?.[1] ?? h);
  const scale = 'scale=' + vw + ':' + vh + ':force_original_aspect_ratio=decrease:force_divisible_by=2';
  const frame = ff(['-ss', String(stillAt), '-i', input, '-frames:v', '1',
    '-vf', cropFilter(crop) + scale + ',pad=' + w + ':' + h + ':(ow-iw)/2:(oh-ih)/2:color=0x0b0b0c',
    '-f', 'image2pipe', '-vcodec', 'png', '-'], { maxBuffer: 12 * 1024 * 1024 });
  const font = Math.max(24, Math.min(48, Math.round(w * 0.052)));
  const language = '<svg width="' + w + '" height="' + h + '"><text x="50%" y="52%" fill="white" font-family="sans-serif" ' +
    'font-weight="700" font-size="' + font + '" text-anchor="middle">' + xml(title || 'Hungry Frames') + '</text></svg>';
  await sharp(frame).modulate({ brightness: 0.40 }).composite([{ input: Buffer.from(language) }]).png().toFile(path);
}

export async function buildFullFilms({ root, sources, ff, wanted }) {
  const folder = join(root, 'public/clips/full');
  mkdirSync(folder, { recursive: true });
  const temp = mkdtempSync(join(tmpdir(), 'hungry-frames-cards-'));
  try {
    for (const { name, from, size, crop, coverCrop, covers = [], reframes = [] } of full.filter(wanted)) {
      const input = join(root, sources[from]);
      const { format, streams } = probe(input);
      const duration = Number(format.duration);
      const [w, h] = size;
      const args = ['-i', input];
      for (const [i, [, , stillAt, title]] of covers.entries()) {
        const card = join(temp, name + '-' + i + '.png');
        await makeCard(ff, input, stillAt, coverCrop ?? crop, size, title, card);
        args.push('-i', card);
      }
      const filters = [];
      const inputNames = reframes.map((_, i) => '[reframe' + i + ']');
      const base = '[base]';
      if (inputNames.length) filters.push('[0:v]split=' + (1 + inputNames.length) + base + inputNames.join(''));
      filters.push((inputNames.length ? base : '[0:v]') + cropFilter(crop) + filterSize(size) + ',setsar=1,fps=24,tpad=stop_mode=clone:stop_duration=0.25[full0]');
      let layer = 0;
      function overlay(source, start, finish) {
        const range = 'gte(t,' + start + ')*lt(t,' + Math.min(duration + 0.05, finish) + ')';
        filters.push('[full' + layer + ']' + source + "overlay=0:0:enable='" + range + "'[full" + (++layer) + ']');
      }
      for (const [i, [start, stop, window]] of reframes.entries()) {
        const vw = Math.min(w, window[0]);
        const vh = Math.min(h, window[1]);
        const name = '[inset' + i + ']';
        filters.push(inputNames[i] + cropFilter(window) + filterSize([vw, vh]) +
          ',pad=' + w + ':' + h + ':(ow-iw)/2:(oh-ih)/2:color=0x0b0b0c,setsar=1,fps=24' + name);
        overlay(name, start, stop);
      }
      for (const [i, [start, stop]] of covers.entries()) overlay('[' + (i + 1) + ':v]', start, stop);
      const hasAudio = streams.some((stream) => stream.codec_type === 'audio');
      ff([...args, '-filter_complex', filters.join(';'), '-map', '[full' + layer + ']',
        ...(hasAudio ? ['-map', '0:a:0', '-af', 'apad=pad_dur=0.25', '-c:a', 'aac', '-b:a', '112k'] : ['-an']),
        '-t', String(duration), ...encode('23', '3200k', '6400k'), join(folder, name + '.mp4')]);
      console.log('Full film:', name, duration.toFixed(3) + ' s');
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

export function buildPreviews({ root, sources, ff, wanted }) {
  const folder = join(root, 'public/clips/previews');
  mkdirSync(folder, { recursive: true });
  for (const [name, start, length, size] of excerpts) {
    if (!wanted({ name })) continue;
    ff(['-ss', String(start), '-i', join(root, 'public/clips', name + '.mp4'), '-t', String(length), '-an',
      '-vf', filterSize(size) + ',fps=24', ...encode('27', '700k', '1400k'), join(folder, name + '.mp4')]);
    console.log('Preview:', name);
  }
  for (const { name, from, crop, posterSize, parts, poster } of newPreviews.filter(wanted)) {
    const input = join(root, sources[from]);
    const args = parts.flatMap(([a, b]) => ['-ss', String(a), '-t', (b - a).toFixed(3), '-i', input]);
    const chain = parts.map((_, i) => '[' + i + ':v]' + cropFilter(crop) + filterSize([480, 600]) + ',fps=24,setsar=1[v' + i + ']');
    chain.push(parts.map((_, i) => '[v' + i + ']').join('') + 'concat=n=' + parts.length + ':v=1:a=0[v]');
    const path = join(folder, name + '.mp4');
    ff([...args, '-filter_complex', chain.join(';'), '-map', '[v]', '-an', ...encode('27', '700k', '1400k'), path]);
    let offset = poster;
    for (const [start, end] of parts) {
      if (offset < end - start) {
        ff(['-ss', String(start + offset), '-i', input, '-frames:v', '1',
          '-vf', cropFilter(crop) + filterSize(posterSize), '-q:v', '2', join(root, 'public/clips', name + '.jpg')]);
        break;
      }
      offset -= end - start;
    }
    console.log('Preview and poster:', name);
  }
}

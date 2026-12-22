// Two independent web renditions. The longer films use curated cuts and the original soundtrack.
// Reframes and moving inserts keep visible third-party marks outside the edit.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const end = Infinity;

// Inserts: [timeline in, timeline out, original in, original out, optional crop].
// Reframes: [timeline in, timeline out, [width, height, x, y]].
const full = [
  { name: 'chilli-prawns', from: 'plates', size: [720, 900], inserts: [
    [26.30, 29.50, 6.36, 9.68, [864, 1080, 108, 160]],
    [29.50, 32.20, 10.52, 12.84, [864, 1080, 108, 150]],
    [32.20, end, 13.5, 16.76, [720, 900, 180, 440]],
  ] },
  { name: 'grill', from: 'steakhouse', size: [540, 960], inserts: [
    [2.81, 3.40, 12.27, 12.86, [630, 1120, 48, 90]],
    [4.10, 4.63, 6.72, 7.24],
    [7.70, 8.26, 10.34, 10.90],
    [14.84, 15.77, 31.03, 31.96],
    [15.77, 16.93, 13.02, 13.86, [630, 1120, 44, 136]],
    [36.73, 38.76, 25.52, 27.72, [630, 1120, 40, 143]],
    [38.76, end, 31.27, 33.00, [630, 1120, 42, 115]],
  ] },
  { name: 'gold-dumplings', from: 'dumplings', size: [576, 720], inserts: [
    [16.80, 19.72, 1.05, 3.95, [640, 800, 40, 77]],
    [19.72, 22.52, 5.02, 7.99, [640, 800, 40, 65]],
    [22.52, end, 12.70, 16.13, [640, 800, 40, 50]],
  ] },
  { name: 'dim-sum', from: 'restaurant', size: [960, 540], inserts: [
    [4.28, 8.25, 22.62, 26.60, [1600, 900, 160, 95]],
    [12.02, 16.78, 18.92, 23.67, [1600, 900, 160, 100]],
    [31.46, 35.80, 25.0, 29.20, [1600, 900, 160, 110]],
    [44.46, 47.96, 39.63, 43.10, [1600, 900, 160, 112]],
    [63.55, 67.25, 55.20, 58.95, [1600, 900, 160, 112]],
    [67.25, end, 40.30, 44.03, [1600, 900, 160, 105]],
  ] },
  { name: 'frosting', from: 'bakery', size: [768, 432], inserts: [
    [0, 2.38, 15.94, 17.58, [960, 540, 160, 150]],
    [2.38, 4.04, 51.88, 53.54, [960, 540, 160, 145]],
    [4.04, 5.74, 12.03, 13.73, [960, 540, 160, 145]],
    [17.68, 19.32, 19.36, 20.60, [768, 432, 256, 200]],
    [20.65, 23.22, 13.20, 15.77, [960, 540, 160, 155]],
    [23.22, 25.54, 16.18, 17.65, [960, 540, 160, 175]],
    [27.28, 29.13, 51.94, 53.65, [960, 540, 160, 143]],
    [38.64, 39.77, 37.67, 38.80, [768, 432, 256, 284]],
    [42.98, 44.43, 44.60, 46.06, [960, 540, 160, 165]],
    [69.87, 71.05, 53.02, 54.20, [960, 540, 160, 155]],
    [71.05, 73.26, 16.16, 17.61, [960, 540, 160, 145]],
    [73.26, 76.17, 48.86, 51.79, [960, 540, 160, 145]],
    [76.17, 78.60, 51.85, 54.13, [960, 540, 160, 145]],
    [78.60, end, 15.19, 17.40, [960, 540, 160, 158]],
  ], reframes: [
    [5.74, 6.46, [768, 432, 256, 280]], [29.13, 38.64, [768, 432, 256, 288]],
    [55.00, 63.63, [768, 432, 256, 0]], [63.63, 69.87, [768, 432, 256, 288]],
  ] },
  { name: 'torch', from: 'chef', size: [576, 720], crop: [720, 900, 0, 140], inserts: [
    [4.65, 5.34, 16.43, 17.12, [640, 800, 38, 170]],
    [7.78, 8.96, 20.36, 21.54, [640, 800, 40, 194]],
  ] },
  { name: 'valentine-table', from: 'valentine', size: [540, 960], inserts: [
    [0, 3.05, 19.72, 22.77, [864, 1536, 108, 188]],
    [3.05, 6.54, 15.22, 18.71, [864, 1536, 96, 260]],
    [24.40, 27.32, 7.01, 9.95, [864, 1536, 105, 184]],
    [27.32, 30.30, 11.25, 14.22, [864, 1536, 105, 260]],
    [30.30, end, 20.30, 23.13, [864, 1536, 112, 145]],
  ] },
  { name: 'cherry-lift', from: 'cherry', size: [396, 704], inserts: [
    [7.10, 9.37, 10.06, 12.27, [504, 896, 104, 175]],
    [15.29, end, 12.29, 13.39, [504, 896, 111, 192]],
  ], reframes: [
    [0, 7.10, [396, 704, 162, 552]], [9.37, 10.01, [504, 896, 108, 384]],
    [13.54, 14.35, [432, 768, 160, 40]],
  ] },
  { name: 'seasonal-cakes', from: 'cakes', size: [540, 960], inserts: [
    [0.50, 2.64, 6.94, 7.76, [864, 1536, 106, 170]],
    [2.64, 4.86, 9.64, 11.85, [864, 1536, 106, 224]],
    [4.86, 6.94, 12.19, 14.35, [576, 1024, 244, 326]],
    [7.78, 9.64, 14.35, 16.26, [576, 1024, 330, 326]],
    [17.05, end, 9.70, 11.87, [864, 1536, 96, 190]],
  ], reframes: [[12.04, 17.05, [576, 1024, 254, 326]]] },
  { name: 'heart-cakes', from: 'hearts', size: [432, 540], crop: [576, 720, 72, 420],
    reframes: [[5.03, 8.14, [448, 560, 54, 430]]] },
];

// Retained ranges in seconds on each reframed timeline above, in viewing order.
const edits = {
  'chilli-prawns': [[0.72, 16.90], [32.30, 34.95]],
  // The single-frame flash at 25.25 is omitted from the sauce pour.
  'grill': [[0.28, 2.80], [3.70, 6.78], [9.96, 11.12], [18.64, 25.25], [25.292, 27.18], [28.18, 30.75], [32.60, 36.64]],
  'gold-dumplings': [[0.28, 16.45]],
  'dim-sum': [[8.42, 11.93], [17.14, 21.95], [26.80, 29.13], [35.84, 44.38], [48.04, 54.70], [57.77, 62.82]],
  'frosting': [[6.50, 9.18], [10.14, 11.31], [11.76, 17.61], [19.34, 20.59], [29.14, 30.90],
    [44.48, 51.76], [52.75, 54.42], [65.01, 68.76]],
  'torch': [[0.48, 4.55], [5.38, 7.85], [11.40, 18.86], [20.38, 22.10]],
  'valentine-table': [[6.55, 24.34]],
  'cherry-lift': [[0.24, 7.09], [9.42, 16.30]],
  'seasonal-cakes': [[0.16, 4.85], [6.96, 7.76], [9.68, 11.77], [12.15, 16.80], [17.10, 19.42]],
  'heart-cakes': [[0.18, 14.43]],
};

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
  { name: 'seasonal-cakes', from: 'cakes', crop: [864, 1080, 108, 335], posterSize: [720, 900], parts: [[9.85, 12.02], [12.23, 16.94]], poster: 1.45 },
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

export function buildFullFilms({ root, sources, ff, wanted }) {
  const folder = join(root, 'public/clips/full');
  mkdirSync(folder, { recursive: true });
  for (const { name, from, size, crop, inserts = [], reframes = [] } of full.filter(wanted)) {
    const input = join(root, sources[from]);
    const { format, streams } = probe(input);
    const duration = Number(format.duration);
    const filters = [];
    const args = ['-i', input];
    const splitNames = reframes.map((_, i) => '[reframe' + i + ']');
    if (splitNames.length) filters.push('[0:v]split=' + (1 + splitNames.length) + '[base]' + splitNames.join(''));
    const fill = (window) => cropFilter(window) + filterSize(size) + ',setsar=1';
    filters.push((splitNames.length ? '[base]' : '[0:v]') + fill(crop) +
      ',fps=24,tpad=stop_mode=clone:stop_duration=0.25[full0]');

    let layer = 0;
    function overlay(source, start, finish) {
      const range = 'gte(t,' + start + ')*lt(t,' + finish + ')';
      filters.push('[full' + layer + ']' + source + "overlay=0:0:enable='" + range + "'[full" + (++layer) + ']');
    }

    for (const [i, [start, finish, window]] of reframes.entries()) {
      const label = '[inset' + i + ']';
      filters.push(splitNames[i] + fill(window) + ',fps=24' + label);
      overlay(label, Math.floor(start * 24) / 24, Math.ceil(finish * 24) / 24);
    }
    for (const [i, [start, finish, inPoint, outPoint, window = crop]] of inserts.entries()) {
      const begin = Math.floor(start * 24) / 24;
      const stop = Math.ceil(Math.min(duration + 0.05, finish) * 24) / 24;
      const length = stop - begin;
      const scaleTime = length / (outPoint - inPoint);
      args.push('-ss', String(inPoint), '-t', String(outPoint - inPoint), '-i', input);
      const label = '[insert' + i + ']';
      filters.push('[' + (i + 1) + ':v]' + fill(window) + ',setpts=(PTS-STARTPTS)*' + scaleTime +
        ',fps=24,tpad=stop_mode=clone:stop_duration=0.1,setpts=PTS-STARTPTS+' + begin + '/TB' + label);
      overlay(label, begin, stop);
    }

    const ranges = edits[name].map(([start, finish]) => [Math.round(start * 24), Math.round(finish * 24)]);
    const cutDuration = ranges.reduce((total, [start, finish]) => total + finish - start, 0) / 24;
    const inputs = ranges.map((_, i) => '[edit' + i + ']');
    if (inputs.length > 1) filters.push('[full' + layer + ']split=' + inputs.length + inputs.join(''));
    else inputs[0] = '[full' + layer + ']';

    const shots = ranges.map(([start, finish], i) => {
      const label = '[shot' + i + ']';
      filters.push(inputs[i] + 'trim=start_frame=' + start + ':end_frame=' + finish + ',setpts=PTS-STARTPTS' + label);
      return label;
    });
    if (shots.length > 1) filters.push(shots.join('') + 'concat=n=' + shots.length + ':v=1:a=0[sequence]');
    const sequence = shots.length > 1 ? '[sequence]' : shots[0];
    filters.push(sequence + 'fps=24,fade=t=out:st=' + (cutDuration - 0.54) + ':d=0.50:color=0x0b0b0c[film]');

    const hasAudio = streams.some((stream) => stream.codec_type === 'audio');
    const audio = 'apad,afade=t=in:d=0.16,afade=t=out:st=' + (cutDuration - 0.9) + ':d=0.9';
    ff([...args, '-filter_complex', filters.join(';'), '-map', '[film]',
      ...(hasAudio ? ['-map', '0:a:0', '-af', audio, '-c:a', 'aac', '-b:a', '112k'] : ['-an']),
      '-t', String(cutDuration), ...encode('23', '3200k', '6400k'), join(folder, name + '.mp4')]);
    console.log('Portfolio film:', name, cutDuration.toFixed(3) + ' s');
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

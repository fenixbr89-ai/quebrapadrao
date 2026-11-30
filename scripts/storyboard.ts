// Uso: npm run storyboard -- <slug> [--cenas id1,id2] [--pos 0.7] [--horizontal]
// Renderiza um quadro de cada cena (com a legenda) em videos/<slug>/storyboard/NN-<id>.png
// e monta videos/<slug>/storyboard/prancha.jpg (5 colunas).
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { calcularCenas, estimarTiming, Roteiro, Timing } from '../src/roteiro';

const args = process.argv.slice(2);
const slug = args[0];
if (!slug) throw new Error('Informe o slug: npm run storyboard -- <slug>');
const opt = (n: string) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const so = opt('--cenas')?.split(',');
const pos = Number(opt('--pos') ?? 0.72);

const dir = path.resolve('videos', slug);
const roteiro: Roteiro = JSON.parse(fs.readFileSync(path.join(dir, 'roteiro.json'), 'utf8'));
const timingPath = path.join(dir, 'timing.json');
const timing: Timing | null = fs.existsSync(timingPath) ? JSON.parse(fs.readFileSync(timingPath, 'utf8')) : null;
const horizontal = args.includes('--horizontal');
const props = { roteiro, timing, audio: null, formato: horizontal ? 'horizontal' : 'vertical', tema: args.includes('--minimal') ? 'minimal' : args.includes('--mono') ? 'mono' : 'padrao' };
const cenas = calcularCenas(roteiro, timing ?? estimarTiming(roteiro));
const saida = path.join(dir, 'storyboard');
fs.mkdirSync(saida, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('videos') });
const composition = await selectComposition({ serveUrl, id: slug, inputProps: props });

for (const [i, c] of cenas.entries()) {
  if (so && !so.includes(c.id)) continue;
  const frame = c.inicioFrame + Math.round(c.duracaoFrames * pos);
  const arq = path.join(saida, `${String(i + 1).padStart(2, '0')}-${c.id}.png`);
  await renderStill({ composition, serveUrl, frame, output: arq, inputProps: props, chromiumOptions: { gl: 'angle' } });
  console.log('ok', arq);
}

const pngs = fs.readdirSync(saida).filter((f) => f.endsWith('.png')).sort();
const lista = pngs.flatMap((f) => ['-i', path.join(saida, f)]);
const n = pngs.length;
const cols = horizontal ? 4 : 5;
const [tw, th] = horizontal ? [480, 270] : [360, 640];
const linhas = Math.ceil(n / cols);
const filtros = pngs.map((_, i) => `[${i}:v]scale=${tw}:${th}[s${i}]`).join(';');
const layout = pngs.map((_, i) => `${(i % cols) * tw}_${Math.floor(i / cols) * th}`).join('|');
execFileSync('ffmpeg', [
  '-v', 'error', '-y', ...lista,
  '-filter_complex', `${filtros};${pngs.map((_, i) => `[s${i}]`).join('')}xstack=inputs=${n}:layout=${layout}:fill=black[out]`,
  '-map', '[out]', '-frames:v', '1', '-q:v', '3', path.join(saida, 'prancha.jpg'),
]);
console.log(`prancha: ${path.join(saida, 'prancha.jpg')} (${n} cenas, ${linhas} linhas)`);

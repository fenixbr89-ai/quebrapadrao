// Uso: npm run render -- <slug> [--audio audio/narracao.m4a] [--horizontal]  (--horizontal → 1920×1080 para YouTube, saída *-youtube.mp4)
// Sem timing.json/áudio → videos/<slug>/previa.mp4 (mudo, tempos estimados).
// Com timing.json + áudio → videos/<slug>/final.mp4 (1080×1920, 30 fps, só a narração).
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import { Roteiro, Timing } from '../src/roteiro';

const args = process.argv.slice(2);
const slug = args[0];
if (!slug) throw new Error('Informe o slug: npm run render -- <slug>');
const ia = args.indexOf('--audio');
const dir = path.resolve('videos', slug);
const roteiro: Roteiro = JSON.parse(fs.readFileSync(path.join(dir, 'roteiro.json'), 'utf8'));
const tp = path.join(dir, 'timing.json');
const timing: Timing | null = fs.existsSync(tp) ? JSON.parse(fs.readFileSync(tp, 'utf8')) : null;
const audioRel = ia >= 0 ? args[ia + 1] : null;
if (audioRel && !fs.existsSync(path.join(dir, audioRel))) throw new Error(`Áudio não encontrado: ${path.join(dir, audioRel)}`);
const audio = audioRel ? `${slug}/${audioRel}` : null;
const final = Boolean(timing && audio);
const formato = args.includes('--horizontal') ? 'horizontal' : 'vertical';
const tema = args.includes('--minimal') ? 'minimal' : args.includes('--mono') ? 'mono' : 'padrao';
const im = args.indexOf('--musica');
const musica = im >= 0 ? args[im + 1] : null;
if (musica && !fs.existsSync(path.resolve('videos', musica))) throw new Error(`Música não encontrada: videos/${musica}`);
const props = { roteiro, timing, audio, formato, tema, musica };
const iq = args.indexOf('--frames');
const frameRange = iq >= 0 ? (args[iq + 1].split('-').map(Number) as [number, number]) : undefined;
const saida = path.join(dir, (final ? 'final' : 'previa') + (formato === 'horizontal' ? '-youtube' : '') + (frameRange ? '-trecho' : '') + '.mp4');

const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('videos') });
const composition = await selectComposition({ serveUrl, id: slug, inputProps: props });
let ultimo = -1;
await renderMedia({
  composition,
  serveUrl,
  codec: 'h264',
  outputLocation: saida,
  inputProps: props,
  crf: 18,
  frameRange,
  muted: false,
  chromiumOptions: { gl: 'angle' },
  onProgress: ({ progress }) => {
    const p = Math.floor(progress * 10);
    if (p !== ultimo) {
      ultimo = p;
      console.log(`${p * 10}%`);
    }
  },
});
console.log(`pronto: ${saida} (${(composition.durationInFrames / 30).toFixed(1)} s)`);

// Renderiza o final.mp4 (1080×1920, 30 fps, só a narração) de cada vídeo com timing.json.
//   npx tsx scripts/render.ts [parte-do-slug ...]
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition, openBrowser} from '@remotion/renderer';
import {ROTEIROS} from '../src/roteiros';
import type {Roteiro, Timing} from '../src/tipos';

const raiz = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const teste = args.includes('--teste');
const filtros = args.filter((a) => !a.startsWith('--'));

const comFotosOk = (r: Roteiro): Roteiro => ({
	...r,
	cenas: r.cenas.map((c) => ({
		...c,
		visual: c.visual.map((e) => {
			if (e.t !== 'foto' || fs.existsSync(path.join(raiz, 'videos', e.src))) return e;
			return e.alt ? {t: 'icone' as const, g: e.alt, x: e.x, y: e.y, s: 300, atraso: e.atraso} : {...e, pendente: true};
		}),
	})),
});

const main = async () => {
	const alvos = ROTEIROS.filter((r) => (!filtros.length || filtros.some((f) => r.slug.includes(f))) && fs.existsSync(path.join(raiz, 'videos', r.slug, 'timing.json')));
	const serveUrl = await bundle({entryPoint: path.join(raiz, 'src/index.ts'), publicDir: path.join(raiz, 'videos')});
	const browser = await openBrowser('chrome', {chromiumOptions: {gl: 'angle'}});
	for (const r0 of alvos) {
		const r = comFotosOk(r0);
		const timing: Timing = JSON.parse(fs.readFileSync(path.join(raiz, 'videos', r.slug, 'timing.json'), 'utf8'));
		const inputProps = {roteiro: r, storyboard: false, timing};
		const id = r.slug.replace(/^\d{4}-\d{2}-\d{2}-/, '');
		const composition = await selectComposition({serveUrl, id, inputProps, puppeteerInstance: browser});
		const output = path.join(raiz, 'videos', r.slug, 'final.mp4');
		const t0 = Date.now();
		await renderMedia({
			composition,
			serveUrl,
			codec: 'h264',
			crf: 20,
			outputLocation: output,
			inputProps,
			puppeteerInstance: browser,
			concurrency: 4,
			imageFormat: 'jpeg',
			jpegQuality: 90,
			...(teste ? {frameRange: [0, 149] as [number, number]} : {}),
		});
		console.log(`${r.slug}: ${(composition.durationInFrames / 30).toFixed(1)} s → ${output} (${((Date.now() - t0) / 1000).toFixed(0)} s de render)`);
	}
	await browser.close({silent: true});
};

main().catch((e) => {
	console.error(e);
	process.exit(1);
});

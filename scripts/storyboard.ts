// Gera o storyboard: um quadro por cena (com a legenda daquela cena) + prancha.
//   npx tsx scripts/storyboard.ts [slug-ou-parte ...] [--cenas 3,7]
import path from 'node:path';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import {ROTEIROS} from '../src/roteiros';
import {quadroStoryboard} from '../src/Video';
import type {Roteiro} from '../src/tipos';

const args = process.argv.slice(2);
const iCenas = args.indexOf('--cenas');
const soCenas = iCenas >= 0 ? args[iCenas + 1].split(',').map((n) => Number(n) - 1) : null;
const filtros = args.filter((a, i) => !a.startsWith('--') && (iCenas < 0 || i !== iCenas + 1));
const raiz = path.resolve(__dirname, '..');

const marcarFaltando = (r: Roteiro): Roteiro => ({
	...r,
	cenas: r.cenas.map((c) => ({
		...c,
		visual: c.visual.map((e) => {
			if (e.t !== 'foto' || fs.existsSync(path.join(raiz, 'videos', e.src))) return e;
			// sem a foto: usa o ícone de reserva (alt) ou mostra o aviso "FOTO: ..."
			return e.alt ? {t: 'icone' as const, g: e.alt, x: e.x, y: e.y, s: 300, atraso: e.atraso} : {...e, pendente: true};
		}),
	})),
});

const main = async () => {
	const alvos = ROTEIROS.filter((r) => filtros.length === 0 || filtros.some((f) => r.slug.includes(f)));
	const serveUrl = await bundle({entryPoint: path.join(raiz, 'src/index.ts'), publicDir: path.join(raiz, 'videos')});
	const browser = await openBrowser('chrome', {chromiumOptions: {gl: 'swangle'}});
	for (const r0 of alvos) {
		const r = marcarFaltando(r0);
		const pasta = path.join(raiz, 'videos', r.slug, 'storyboard');
		fs.mkdirSync(pasta, {recursive: true});
		const inputProps = {roteiro: r, storyboard: true};
		const comp = await selectComposition({serveUrl, id: r.slug.replace(/^\d{4}-\d{2}-\d{2}-/, ''), inputProps, puppeteerInstance: browser});
		const arquivos: string[] = [];
		for (let i = 0; i < r.cenas.length; i++) {
			const out = path.join(pasta, `cena-${String(i + 1).padStart(2, '0')}.jpg`);
			arquivos.push(out);
			if (soCenas && !soCenas.includes(i)) continue;
			await renderStill({composition: comp, serveUrl, output: out, frame: quadroStoryboard(r, i), inputProps, imageFormat: 'jpeg', jpegQuality: 88, scale: 0.5, puppeteerInstance: browser});
		}
		const prancha = path.join(raiz, 'videos', r.slug, 'prancha.jpg');
		execFileSync('montage', [
			...arquivos.flatMap((a, i) => ['-label', `${i + 1}`, a]),
			'-tile', '5x', '-geometry', '270x480+4+4', '-background', '#000', '-fill', '#888', '-pointsize', '18', '-quality', '85', prancha,
		]);
		const faltando = r.cenas.flatMap((c) => c.visual).filter((e) => e.t === 'foto' && e.pendente).length;
		console.log(`${r.slug}: ${r.cenas.length} cenas → ${prancha}${faltando ? ` (${faltando} fotos pendentes)` : ''}`);
	}
	await browser.close({silent: true});
};

main().catch((e) => {
	console.error(e);
	process.exit(1);
});

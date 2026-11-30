// Alinha o texto do roteiro com a transcrição (palavras.json) e gera timing.json.
// A legenda usa a GRAFIA do roteiro com os TEMPOS da fala.
//   npx tsx scripts/sincronizar.ts [parte-do-slug ...]
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {ROTEIROS} from '../src/roteiros';
import {tokenizar} from '../src/componentes/Legenda';
import type {Timing} from '../src/tipos';

type PT = {palavra: string; inicio: number; fim: number};

// normaliza para comparar: minúsculas, sem acento, só letras e dígitos
const norm = (s: string) =>
	s
		.toLowerCase()
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/[^a-z0-9]/g, '');

/** Alinhamento global (Needleman–Wunsch) entre duas sequências de caracteres. Retorna a[i] → b[j] ou -1. */
const alinhar = (a: string, b: string): Int32Array => {
	const n = a.length;
	const m = b.length;
	const W = m + 1;
	const custo = new Float32Array((n + 1) * W);
	const de = new Uint8Array((n + 1) * W); // 0 diag, 1 cima (pula a), 2 esquerda (pula b)
	for (let i = 1; i <= n; i++) {
		custo[i * W] = i;
		de[i * W] = 1;
	}
	for (let j = 1; j <= m; j++) {
		custo[j] = j;
		de[j] = 2;
	}
	for (let i = 1; i <= n; i++) {
		for (let j = 1; j <= m; j++) {
			const d = custo[(i - 1) * W + j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
			const c = custo[(i - 1) * W + j] + 1;
			const e = custo[i * W + j - 1] + 1;
			if (d <= c && d <= e) {
				custo[i * W + j] = d;
				de[i * W + j] = 0;
			} else if (c <= e) {
				custo[i * W + j] = c;
				de[i * W + j] = 1;
			} else {
				custo[i * W + j] = e;
				de[i * W + j] = 2;
			}
		}
	}
	const mapa = new Int32Array(n).fill(-1);
	let i = n;
	let j = m;
	while (i > 0 && j > 0) {
		const k = de[i * W + j];
		if (k === 0) {
			if (a[i - 1] === b[j - 1]) mapa[i - 1] = j - 1;
			i--;
			j--;
		} else if (k === 1) i--;
		else j--;
	}
	return mapa;
};

const sincronizar = (slug: string) => {
	const r = ROTEIROS.find((x) => x.slug === slug)!;
	const pasta = path.join(__dirname, '..', 'videos', slug);
	const fala: PT[] = JSON.parse(fs.readFileSync(path.join(pasta, 'palavras.json'), 'utf8'));
	const audio = path.join(pasta, 'audio', 'narracao.wav');
	const duracaoAudio = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', audio]).toString());

	// texto da fala em caracteres, cada um com um tempo (interpolado dentro da palavra)
	let b = '';
	const tb: number[] = [];
	for (const w of fala) {
		const s = norm(w.palavra);
		for (let k = 0; k < s.length; k++) {
			b += s[k];
			tb.push(w.inicio + ((w.fim - w.inicio) * (k + 0.5)) / s.length);
		}
	}

	// texto do roteiro, palavra a palavra
	const tokens = r.cenas.flatMap((c, ci) => tokenizar(c.texto).map((t) => ({palavra: t.palavra, cena: ci, n: norm(t.palavra)})));
	let a = '';
	const ini: number[] = [];
	for (const t of tokens) {
		ini.push(a.length);
		a += t.n;
	}
	const mapa = alinhar(a, b);
	const casados = Array.from(mapa).filter((x) => x >= 0).length;
	const divergencia = 1 - casados / Math.max(1, a.length);

	// tempo de cada palavra do roteiro = tempos dos caracteres casados; sem par → interpola depois
	const tempos: ({inicio: number; fim: number} | null)[] = tokens.map((t, k) => {
		const ts: number[] = [];
		for (let c = ini[k]; c < ini[k] + t.n.length; c++) if (mapa[c] >= 0) ts.push(tb[mapa[c]]);
		if (ts.length === 0 || ts.length < t.n.length * 0.3) return null;
		return {inicio: Math.min(...ts), fim: Math.max(...ts)};
	});
	// garante ordem crescente e interpola os buracos
	for (let k = 0; k < tokens.length; k++) {
		if (tempos[k]) continue;
		let p = k - 1;
		while (p >= 0 && !tempos[p]) p--;
		let q = k + 1;
		while (q < tokens.length && !tempos[q]) q++;
		const t0 = p >= 0 ? tempos[p]!.fim : 0;
		const t1 = q < tokens.length ? tempos[q]!.inicio : duracaoAudio;
		const lacuna = q - p - 1;
		const passo = (t1 - t0) / (lacuna + 1);
		const pos = k - p;
		tempos[k] = {inicio: t0 + passo * (pos - 0.5), fim: t0 + passo * (pos + 0.4)};
	}
	for (let k = 1; k < tokens.length; k++) {
		if (tempos[k]!.inicio < tempos[k - 1]!.inicio) tempos[k]!.inicio = tempos[k - 1]!.inicio + 0.01;
	}

	const palavras = tokens.map((t, k) => ({palavra: t.palavra, cena: t.cena, inicio: +tempos[k]!.inicio.toFixed(3), fim: +tempos[k]!.fim.toFixed(3)}));
	// cada cena começa um pouco antes da 1ª palavra dela e vai até a próxima cena
	const cenas = r.cenas.map((_, ci) => {
		const p = palavras.find((w) => w.cena === ci)!;
		return Math.max(0, p.inicio - 0.15);
	});
	cenas[0] = 0;
	const timing: Timing = {
		duracaoAudio,
		divergencia: +divergencia.toFixed(3),
		palavras,
		cenas: cenas.map((c, ci) => ({inicio: c, fim: ci + 1 < cenas.length ? cenas[ci + 1] : duracaoAudio + 1.2})),
	};
	fs.writeFileSync(path.join(pasta, 'timing.json'), JSON.stringify(timing, null, 1));
	const aviso = divergencia > 0.15 ? '  ⚠️ narração diferente do roteiro (>15%)' : '';
	console.log(`${slug}: ${palavras.length} palavras, ${duracaoAudio.toFixed(1)} s, divergência ${(divergencia * 100).toFixed(1)}%${aviso}`);
};

const filtros = process.argv.slice(2);
for (const r of ROTEIROS) {
	if (filtros.length && !filtros.some((f) => r.slug.includes(f))) continue;
	if (!fs.existsSync(path.join(__dirname, '..', 'videos', r.slug, 'palavras.json'))) {
		console.log(`${r.slug}: sem palavras.json (transcreva primeiro)`);
		continue;
	}
	sincronizar(r.slug);
}

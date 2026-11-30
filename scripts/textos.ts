// Gera narracao.txt, roteiro.md e STATUS.md de cada vídeo a partir de src/roteiros.
//   npx tsx scripts/textos.ts
import fs from 'node:fs';
import path from 'node:path';
import {ROTEIROS} from '../src/roteiros';
import {contarPalavras} from '../src/componentes/Legenda';
import {duracaoTotal, FPS} from '../src/Video';

const limpo = (t: string) => t.replace(/\*\*|==/g, '');
const md = (t: string) => t.replace(/==([^=]+)==/g, '==$1==');
const descreve = (v: {t: string; [k: string]: unknown}) =>
	v.t === 'foto' ? `foto ${String(v.src).split('/').pop()}` : v.t === 'icone' ? `ícone ${v.g}${v.cor === 'vermelho' ? ' (vermelho)' : ''}` : v.t === 'desenho' ? `gráfico ${v.d}` : v.t === 'satelites' ? '' : v.t;

for (const r of ROTEIROS) {
	const pasta = path.join(__dirname, '..', 'videos', r.slug);
	fs.mkdirSync(pasta, {recursive: true});
	fs.writeFileSync(path.join(pasta, 'narracao.txt'), r.cenas.map((c) => limpo(c.texto)).join('\n') + '\n');
	const palavras = r.cenas.reduce((a, c) => a + contarPalavras(c.texto), 0);
	const linhas = r.cenas.map((c, i) => `| ${i + 1} | ${md(c.texto)} | ${c.visual.map(descreve).filter(Boolean).join(' + ')}${c.clara ? ' (cena clara)' : ''} |`);
	fs.writeFileSync(
		path.join(pasta, 'roteiro.md'),
		`# ${r.titulo}\n\n${palavras} palavras · ~${Math.round(duracaoTotal(r) / FPS)} s estimados · fonte do roteiro: \`src/roteiros/\`\n\n| # | Narração | Visual |\n|---|---|---|\n${linhas.join('\n')}\n`,
	);
	const status = path.join(pasta, 'STATUS.md');
	fs.writeFileSync(status, `# Status — ${r.titulo}\n\n- [x] Roteiro\n- [x] Storyboard (\`prancha.jpg\`, \`storyboard/\`)\n- [ ] Aprovação do dono\n- [ ] Narração gravada (\`audio/\`)\n- [ ] Animação sincronizada\n- [ ] final.mp4 + post.md\n`);
	console.log(`${r.slug}: ${r.cenas.length} cenas, ${palavras} palavras`);
}

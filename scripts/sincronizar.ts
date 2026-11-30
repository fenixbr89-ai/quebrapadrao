// Uso: npm run sincronizar -- <slug>
// Lê videos/<slug>/palavras.json (transcrição) e roteiro.json → timing.json (grafia do roteiro, tempos da voz).
import fs from 'node:fs';
import path from 'node:path';
import { alinhar, PalavraTempo, Roteiro, tokenizar } from '../src/roteiro';

const slug = process.argv[2];
if (!slug) throw new Error('Informe o slug');
const dir = path.resolve('videos', slug);
const roteiro: Roteiro = JSON.parse(fs.readFileSync(path.join(dir, 'roteiro.json'), 'utf8'));
const bruto = JSON.parse(fs.readFileSync(path.join(dir, 'palavras.json'), 'utf8'));
const transcritas: PalavraTempo[] = Array.isArray(bruto) ? bruto : bruto.palavras;
const duracao: number | null = Array.isArray(bruto) ? null : bruto.duracao ?? null;
const texto = roteiro.cenas.flatMap((c) => tokenizar(c.texto));
const { palavras, divergencia, semPar } = alinhar(texto, transcritas);
fs.writeFileSync(path.join(dir, 'timing.json'), JSON.stringify({ palavras, duracaoAudio: duracao }, null, 1));
console.log(`divergência: ${(divergencia * 100).toFixed(1)}% (${semPar.length}/${texto.length} sem par)`);
if (semPar.length) console.log('sem par (tempo interpolado):', semPar.join(' '));
if (divergencia > 0.15) console.log('ATENÇÃO: a narração difere bastante do texto — avisar o dono antes de seguir.');

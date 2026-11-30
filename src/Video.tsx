import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import type {Cena as TCena, Roteiro, Timing} from './tipos';
import {Cena} from './Cena';
import {contarPalavras} from './componentes/Legenda';

export const FPS = 30;

/** Duração estimada (antes do áudio): ~150 palavras/min + respiro. Depois da narração, vem dos tempos reais. */
export const duracaoCena = (c: TCena) => Math.round((contarPalavras(c.texto) * 0.4 + 0.4) * FPS);

export const tempos = (r: Roteiro) => {
	let ini = 0;
	return r.cenas.map((c) => {
		const d = duracaoCena(c);
		const out = {ini, d};
		ini += d;
		return out;
	});
};

export const duracaoTotal = (r: Roteiro) => tempos(r).reduce((a, b) => a + b.d, 0);

/** Quadro do storyboard de cada cena (já com elementos assentados e parte da legenda acesa). */
export const quadroStoryboard = (r: Roteiro, i: number) => {
	const {ini, d} = tempos(r)[i];
	return ini + Math.round(d * 0.8);
};

/** Quadros de cada cena: pelos tempos reais da narração (timing) ou pela estimativa. */
export const temposCenas = (r: Roteiro, timing?: Timing | null) =>
	timing
		? timing.cenas.map((c, i) => {
				const ini = Math.round(c.inicio * FPS);
				const fim = Math.round((i + 1 < timing.cenas.length ? timing.cenas[i + 1].inicio : c.fim) * FPS);
				return {ini, d: Math.max(1, fim - ini)};
			})
		: tempos(r);

export const duracaoVideo = (r: Roteiro, timing?: Timing | null) => {
	const ts = temposCenas(r, timing);
	return ts[ts.length - 1].ini + ts[ts.length - 1].d;
};

export const Video: React.FC<{roteiro: Roteiro; storyboard?: boolean; timing?: Timing | null}> = ({roteiro, storyboard, timing}) => {
	const ts = temposCenas(roteiro, timing);
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			{timing ? <Audio src={staticFile(`${roteiro.slug}/audio/narracao.wav`)} /> : null}
			{roteiro.cenas.map((c, i) => {
				const faladas = storyboard ? contarPalavras(c.texto) * (c.progressoStoryboard ?? 1) : undefined;
				// tempos das palavras desta cena, relativos ao início da cena (s)
				const palavras = timing
					? timing.palavras.filter((w) => w.cena === i).map((w) => ({inicio: w.inicio - ts[i].ini / FPS, fim: w.fim - ts[i].ini / FPS}))
					: undefined;
				return (
					<Sequence key={i} from={ts[i].ini} durationInFrames={ts[i].d}>
						<Cena cena={c} duracao={ts[i].d} faladas={faladas} palavras={palavras} />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};

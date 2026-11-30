import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import type {Cena as TCena, Roteiro} from './tipos';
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

export const Video: React.FC<{roteiro: Roteiro; storyboard?: boolean}> = ({roteiro, storyboard}) => {
	const ts = tempos(roteiro);
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			{roteiro.cenas.map((c, i) => {
				const faladas = storyboard ? contarPalavras(c.texto) * (c.progressoStoryboard ?? 1) : undefined;
				return (
					<Sequence key={i} from={ts[i].ini} durationInFrames={ts[i].d}>
						<Cena cena={c} duracao={ts[i].d} faladas={faladas} />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};

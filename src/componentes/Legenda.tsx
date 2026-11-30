import React from 'react';
import {VERMELHO} from './Icone3D';

export type Token = {palavra: string; estilo: 'normal' | 'branco' | 'vermelho'};

/** "O **Titanic** recebeu ==seis alertas==" → tokens com estilo por palavra. */
export const tokenizar = (texto: string): Token[] => {
	const out: Token[] = [];
	let estilo: Token['estilo'] = 'normal';
	const regex = /(\*\*|==)/g;
	const partes = texto.split(regex);
	let fimAnterior = ' ';
	for (const parte of partes) {
		if (parte === '**') {
			estilo = estilo === 'branco' ? 'normal' : 'branco';
			continue;
		}
		if (parte === '==') {
			estilo = estilo === 'vermelho' ? 'normal' : 'vermelho';
			continue;
		}
		if (!parte) continue;
		// pontuação colada a uma marcação ("**Titanic**,") fica junto da palavra anterior
		const colar = !/\s$/.test(fimAnterior) && !/^\s/.test(parte) && out.length > 0;
		const palavras = parte.split(/\s+/);
		palavras.forEach((p, i) => {
			if (!p) return;
			if (i === 0 && colar) {
				out[out.length - 1].palavra += p;
				return;
			}
			out.push({palavra: p, estilo});
		});
		fimAnterior = parte;
	}
	return out;
};

export const contarPalavras = (texto: string) => tokenizar(texto).length;

/**
 * Legenda karaokê. `faladas` = quantas palavras já foram ditas (pode ser fracionário:
 * a parte decimal acende a palavra atual aos poucos).
 */
export const Legenda: React.FC<{texto: string; faladas: number; clara?: boolean}> = ({texto, faladas, clara}) => {
	const tokens = tokenizar(texto);
	return (
		<div
			style={{
				position: 'absolute',
				left: 150,
				right: 150,
				top: 1330,
				display: 'flex',
				flexWrap: 'wrap',
				justifyContent: 'center',
				alignContent: 'flex-start',
				columnGap: 13,
				rowGap: 2,
				fontFamily: 'Inter, sans-serif',
				fontSize: 47,
				lineHeight: 1.22,
				letterSpacing: -0.3,
				textAlign: 'center',
			}}
		>
			{tokens.map((t, i) => {
				const acesa = Math.max(0, Math.min(1, faladas - i));
				const corFinal =
					t.estilo === 'vermelho' ? VERMELHO : t.estilo === 'branco' ? '#ffffff' : clara ? '#ffffff' : '#c9c9c9';
				const apagada = clara ? 'rgba(255,255,255,0.18)' : t.estilo === 'vermelho' ? 'rgba(229,57,53,0.16)' : '#262626';
				return (
					<span
						key={i}
						style={{
							fontWeight: t.estilo === 'normal' ? 600 : 800,
							color: acesa > 0.5 ? corFinal : apagada,
							opacity: acesa > 0 && acesa <= 0.5 ? 0.6 : 1,
							textShadow: acesa > 0.5 && t.estilo === 'vermelho' ? '0 0 18px rgba(229,57,53,0.35)' : 'none',
						}}
					>
						{t.palavra}
					</span>
				);
			})}
		</div>
	);
};

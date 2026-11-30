import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Cena as TCena, Elemento} from './tipos';
import {Legenda, contarPalavras} from './componentes/Legenda';
import {Icone3D} from './componentes/Icone3D';
import {Anel, Aneis, Balao, Barras, CardSeguir, CardVidro, Escala, Foto, Grade, LinhaTempo, Medidor, Numero, Raios, Texto, TextoCircular} from './componentes/Graficos';
import {DESENHOS} from './componentes/Desenhos';
import './componentes/Desenhos2';
import './componentes/Desenhos3';

const POS_SAT = [
	{x: 130, y: 300, s: 110, blur: 7},
	{x: 930, y: 1120, s: 90, blur: 9},
	{x: 960, y: 260, s: 64, blur: 11},
	{x: 120, y: 1150, s: 70, blur: 12},
];

const conteudo = (e: Elemento, t: number, p: number): React.ReactNode => {
	switch (e.t) {
		case 'foto':
			return <Foto {...e} />;
		case 'icone':
			return <Icone3D g={e.g} s={e.s ?? 300} cor={e.cor} />;
		case 'numero':
			return <Numero {...e} />;
		case 'anel':
			return <Anel {...e} progresso={e.progresso * Math.min(1, p * 1.3)} />;
		case 'grade':
			return <Grade {...e} />;
		case 'barras':
			return <Barras {...e} />;
		case 'linhaTempo':
			return <LinhaTempo {...e} />;
		case 'card':
			return <CardVidro {...e} />;
		case 'texto':
			return <Texto {...e} />;
		case 'circular':
			return <TextoCircular {...e} giro={t * 14} />;
		case 'medidor':
			return <Medidor {...e} progresso={e.progresso * Math.min(1, p * 1.3)} />;
		case 'aneis':
			return <Aneis {...e} fase={t * 0.35} />;
		case 'raios':
			return <Raios {...e} giro={t * 6} />;
		case 'escala':
			return <Escala {...e} />;
		case 'balao':
			return <Balao pergunta={e.pergunta} />;
		case 'final':
			return (
				<CardSeguir seguindo={e.seguindo ?? p > 0.7} />
			);
		case 'desenho': {
			const D = DESENHOS[e.d];
			if (!D) throw new Error(`Desenho desconhecido: ${e.d}`);
			return <D w={e.w ?? 900} h={e.h ?? 900} p={e.p ?? Math.min(1, p * 1.4)} t={t} />;
		}
		default:
			return null;
	}
};

/** Uma cena: fundo com vinheta, câmera com deriva, elementos entrando com mola + desfoque, legenda karaokê. */
export const Cena: React.FC<{cena: TCena; duracao: number; faladas?: number; palavras?: {inicio: number; fim: number}[]}> = ({cena, duracao, faladas, palavras}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const p = frame / duracao;
	const total = contarPalavras(cena.texto);
	// karaokê: com a narração, cada palavra acende no tempo exato da voz
	const palavrasFaladas =
		faladas ??
		(palavras
			? palavras.reduce((n, w) => n + (t >= w.inicio ? Math.min(1, (t - w.inicio) / Math.max(0.06, Math.min(0.12, w.fim - w.inicio)) * 0.5 + 0.5) : 0), 0)
			: Math.min(total, (frame / (duracao * 0.85)) * total));

	// câmera: leve zoom e deriva contínuos
	const zoom = interpolate(frame, [0, duracao], [1.0, 1.045]);

	const elementos: React.ReactNode[] = [];
	cena.visual.forEach((e, i) => {
		if (e.t === 'satelites') {
			e.gs.forEach((g, k) => {
				const pos = POS_SAT[(k + (e.semente ?? 0)) % POS_SAT.length];
				const flutua = 0;
				elementos.push(
					<div
						key={`s${i}${k}`}
						style={{position: 'absolute', left: pos.x - pos.s / 2, top: pos.y - pos.s / 2 + flutua, filter: `blur(${pos.blur}px)`, opacity: 0.55}}
					>
						<Icone3D g={g} s={pos.s} />
					</div>,
				);
			});
			return;
		}
		if (e.t === 'alertas') {
			for (let k = 0; k < e.n; k++) {
				const a = -Math.PI / 2 + (k / e.n) * Math.PI * 2 + 0.35;
				const ent = spring({frame: frame - (e.atraso ?? 0.15) * duracao - k * 3, fps, config: {damping: 14}});
				const s = e.s ?? 120;
				elementos.push(
					<div
						key={`a${i}${k}`}
						style={{
							position: 'absolute',
							left: (e.x ?? 540) + Math.cos(a) * e.raio * 1.0 - s / 2,
							top: (e.y ?? 700) + Math.sin(a) * e.raio * 1.15 - s / 2,
							transform: `scale(${ent})`,
						}}
					>
						<Icone3D g={e.g ?? 'triangle-alert'} s={s} cor="vermelho" />
					</div>,
				);
			}
			return;
		}
		const atraso = (e.atraso ?? 0) * duracao;
		const ent = spring({frame: frame - atraso, fps, config: {damping: 16, mass: 0.8}});
		const local = Math.max(0, Math.min(1, (frame - atraso) / Math.max(1, duracao - atraso)));
		elementos.push(
			<div
				key={i}
				style={{
					position: 'absolute',
					left: e.x ?? 540,
					top: e.y ?? 720,
					transform: `translate(-50%, -50%) scale(${0.82 + 0.18 * ent})`,
					opacity: Math.min(1, ent * 1.4) * (e.opacidade ?? 1),
					filter: (1 - ent) * 14 + (e.blur ?? 0) > 0.3 ? `blur(${(1 - ent) * 14 + (e.blur ?? 0)}px)` : undefined,
				}}
			>
				{conteudo(e, t, local)}
			</div>,
		);
	});

	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<AbsoluteFill
				style={{
					background: cena.clara
						? 'radial-gradient(ellipse at 50% 40%, #a9a9a9 0%, #8a8a8a 55%, #6d6d6d 100%)'
						: 'radial-gradient(ellipse at 50% 38%, #1c1c1c 0%, #0b0b0b 45%, #000 80%)',
				}}
			/>
			<AbsoluteFill style={{transform: `scale(${zoom})`}}>{elementos}</AbsoluteFill>
			<Legenda texto={cena.texto} faladas={palavrasFaladas} clara={cena.clara} />
		</AbsoluteFill>
	);
};

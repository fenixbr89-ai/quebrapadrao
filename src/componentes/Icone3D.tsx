import React from 'react';
import {icons} from 'lucide-react';
import type {Cor} from '../tipos';

export const VERMELHO = '#E53935';

const pascal = (nome: string) =>
	nome
		.split('-')
		.map((p) => p.charAt(0).toUpperCase() + p.slice(1))
		.join('');

// Glifos próprios (viewBox 24×24) para o que a biblioteca não tem.
const PROPRIOS: Record<string, React.ReactNode> = {
	tubarao: (
		<path
			d="M2 14c3-1 6-1.6 9-1.6L14 6c.6 2 .8 4.2.6 6.6 2.4.3 4.6 1 6.4 2.2l1-3v6l-1.2-2.2c-2 .9-4.7 1.4-8 1.4-4.3 0-8-1.2-10.8-3z"
			fill="currentColor"
			stroke="none"
		/>
	),
	vulcao: (
		<>
			<path d="M2 21h20l-6-11h-4z" fill="currentColor" stroke="none" />
			<path d="M13 8c-1-2 0-4 2-4.5M15 7c1-1.6 3-2 4.5-1" />
		</>
	),
	'tomada-br': (
		<>
			<circle cx="12" cy="12" r="9.5" />
			<circle cx="8.5" cy="13" r="1.4" fill="currentColor" />
			<circle cx="15.5" cy="13" r="1.4" fill="currentColor" />
			<circle cx="12" cy="8" r="1.4" fill="currentColor" />
		</>
	),
	'pessoa-cheia': (
		<>
			<circle cx="12" cy="6.5" r="4" fill="currentColor" stroke="none" />
			<path d="M3.5 22c0-5 3.8-8.5 8.5-8.5s8.5 3.5 8.5 8.5z" fill="currentColor" stroke="none" />
		</>
	),
	interrogacao: (
		<>
			<path d="M8.5 8.5a3.6 3.6 0 1 1 5.2 3.2c-1 .6-1.7 1.3-1.7 2.6v.7" strokeWidth={2.6} />
			<circle cx="12" cy="19" r="1.3" fill="currentColor" stroke="none" />
		</>
	),
};

export const Glifo: React.FC<{g: string; tamanho: number; cor: string; espessura?: number}> = ({
	g,
	tamanho,
	cor,
	espessura = 2.5,
}) => {
	if (PROPRIOS[g]) {
		return (
			<svg
				width={tamanho}
				height={tamanho}
				viewBox="0 0 24 24"
				fill="none"
				stroke={cor}
				color={cor}
				strokeWidth={espessura}
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				{PROPRIOS[g]}
			</svg>
		);
	}
	const Comp = (icons as Record<string, React.FC<{size: number; color: string; strokeWidth: number}>>)[pascal(g)];
	if (!Comp) throw new Error(`Glifo desconhecido: ${g}`);
	return <Comp size={tamanho} color={cor} strokeWidth={espessura} />;
};

/** Ícone estilo "app icon" com volume — branco (glifo escuro) ou vermelho (glifo branco). */
export const Icone3D: React.FC<{g: string; s: number; cor?: Cor}> = ({g, s, cor = 'branco'}) => {
	const vermelho = cor === 'vermelho';
	return (
		<div
			style={{
				width: s,
				height: s,
				borderRadius: s * 0.27,
				position: 'relative',
				background: vermelho
					? 'linear-gradient(180deg, #ff7468 0%, #ef4438 38%, #d12a26 72%, #a51b19 100%)'
					: 'linear-gradient(180deg, #ffffff 0%, #f1f1f1 40%, #d9d9d9 75%, #b4b4b4 100%)',
				boxShadow: [
					`0 ${s * 0.1}px ${s * 0.22}px rgba(0,0,0,0.75)`,
					`0 ${s * 0.03}px ${s * 0.05}px rgba(0,0,0,0.5)`,
					`inset 0 ${-s * 0.06}px ${s * 0.09}px rgba(0,0,0,${vermelho ? 0.35 : 0.22})`,
					`inset 0 ${s * 0.035}px ${s * 0.03}px rgba(255,255,255,${vermelho ? 0.45 : 1})`,
					vermelho ? `0 0 ${s * 0.45}px rgba(229,57,53,0.45)` : `0 0 ${s * 0.3}px rgba(255,255,255,0.06)`,
				].join(', '),
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				overflow: 'hidden',
			}}
		>
			{/* brilho no topo */}
			<div
				style={{
					position: 'absolute',
					left: '8%',
					right: '8%',
					top: '4%',
					height: '42%',
					borderRadius: `${s * 0.22}px ${s * 0.22}px ${s * 0.5}px ${s * 0.5}px`,
					background: `linear-gradient(180deg, rgba(255,255,255,${vermelho ? 0.4 : 0.85}) 0%, rgba(255,255,255,0) 100%)`,
				}}
			/>
			<div style={{position: 'relative', filter: `drop-shadow(0 ${s * 0.015}px ${s * 0.01}px rgba(${vermelho ? '0,0,0,0.35' : '255,255,255,0.9'}))`}}>
				<Glifo g={g} tamanho={s * 0.5} cor={vermelho ? '#ffffff' : '#161616'} espessura={2.7} />
			</div>
		</div>
	);
};

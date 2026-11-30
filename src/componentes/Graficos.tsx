import React from 'react';
import {Img, staticFile} from 'remotion';
import type {Cor} from '../tipos';
import {Glifo, Icone3D, VERMELHO} from './Icone3D';

const FONTE = 'Inter, sans-serif';
const corDe = (c?: Cor | 'cinza') => (c === 'vermelho' ? VERMELHO : c === 'cinza' ? '#8a8a8a' : '#ffffff');

export const Foto: React.FC<{src: string; w: number; h: number; pb?: boolean; oval?: boolean; semMoldura?: boolean; pendente?: boolean}> = ({
	src,
	w,
	h,
	pb,
	oval,
	semMoldura,
	pendente,
}) => {
	const img = pendente ? (
		<div style={{width: '100%', height: '100%', background: 'repeating-linear-gradient(45deg,#2a2a2a 0 24px,#222 24px 48px)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9a9a9a', fontFamily: FONTE, fontSize: 34, fontWeight: 700, textAlign: 'center', padding: 30, boxSizing: 'border-box'}}>
			FOTO: {src.split('/').pop()}
		</div>
	) : (
		<Img
			src={staticFile(src)}
			style={{
				width: '100%',
				height: '100%',
				objectFit: 'cover',
				filter: pb ? 'grayscale(1) contrast(1.08)' : 'saturate(0.85)',
				display: 'block',
			}}
		/>
	);
	if (semMoldura) {
		return <div style={{width: w, height: h, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.8))'}}>{img}</div>;
	}
	return (
		<div
			style={{
				width: w,
				height: h,
				padding: 12,
				borderRadius: 30,
				background: 'linear-gradient(180deg, #2a2a2a, #141414)',
				boxShadow: '0 30px 60px rgba(0,0,0,0.85), 0 0 0 2px rgba(255,255,255,0.06)',
				boxSizing: 'border-box',
			}}
		>
			<div
				style={{
					width: '100%',
					height: '100%',
					borderRadius: 20,
					overflow: 'hidden',
					background: oval ? '#f4f4f4' : '#000',
					position: 'relative',
				}}
			>
				{oval ? (
					<div style={{position: 'absolute', inset: '3% 4%', borderRadius: '50%', overflow: 'hidden'}}>{img}</div>
				) : (
					img
				)}
			</div>
		</div>
	);
};

export const Numero: React.FC<{valor: string; unidade?: string; cor?: Cor; s?: number; rotulo?: string}> = ({
	valor,
	unidade,
	cor,
	s = 230,
	rotulo,
}) => (
	<div style={{fontFamily: FONTE, textAlign: 'center', color: '#fff'}}>
		{rotulo ? <div style={{fontSize: s * 0.17, fontWeight: 600, color: '#9a9a9a', marginBottom: s * 0.02}}>{rotulo}</div> : null}
		<div
			style={{
				fontSize: s,
				fontWeight: 800,
				letterSpacing: -s * 0.04,
				lineHeight: 1,
				color: corDe(cor),
				textShadow: cor === 'vermelho' ? `0 0 ${s * 0.25}px rgba(229,57,53,0.45)` : `0 0 ${s * 0.2}px rgba(255,255,255,0.12)`,
				whiteSpace: 'nowrap',
			}}
		>
			{valor}
		</div>
		{unidade ? <div style={{fontSize: s * 0.26, fontWeight: 700, color: '#bdbdbd', marginTop: s * 0.08}}>{unidade}</div> : null}
	</div>
);

export const Anel: React.FC<{valor: string; unidade?: string; progresso: number; cor?: Cor; s?: number; rotulo?: string}> = ({
	valor,
	unidade,
	progresso,
	cor,
	s = 420,
	rotulo,
}) => {
	const r = s / 2 - 22;
	const c = 2 * Math.PI * r;
	return (
		<div style={{width: s, height: s, position: 'relative'}}>
			<svg width={s} height={s} style={{position: 'absolute', inset: 0}}>
				<circle cx={s / 2} cy={s / 2} r={r + 40} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
				<circle cx={s / 2} cy={s / 2} r={r} fill="rgba(255,255,255,0.025)" stroke="#262626" strokeWidth={18} />
				<circle
					cx={s / 2}
					cy={s / 2}
					r={r}
					fill="none"
					stroke={corDe(cor)}
					strokeWidth={18}
					strokeLinecap="round"
					strokeDasharray={`${c * progresso} ${c}`}
					transform={`rotate(-90 ${s / 2} ${s / 2})`}
					style={{filter: `drop-shadow(0 0 12px ${cor === 'vermelho' ? 'rgba(229,57,53,0.6)' : 'rgba(255,255,255,0.35)'})`}}
				/>
			</svg>
			<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<Numero valor={valor} unidade={unidade} cor={cor} s={s * 0.36} rotulo={rotulo} />
			</div>
		</div>
	);
};

export const Grade: React.FC<{total: number; vermelhos: number; g?: string; cols: number; s?: number; vermelhosNoInicio?: boolean}> = ({
	total,
	vermelhos,
	g = 'pessoa-cheia',
	cols,
	s = 46,
	vermelhosNoInicio,
}) => (
	<div
		style={{
			display: 'grid',
			gridTemplateColumns: `repeat(${cols}, ${s}px)`,
			gap: s * 0.38,
			padding: 44,
			borderRadius: 36,
			background: 'linear-gradient(180deg, #1b1b1b, #101010)',
			boxShadow: '0 30px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.07)',
		}}
	>
		{Array.from({length: total}).map((_, i) => {
			const verm = vermelhosNoInicio ? i < vermelhos : i >= total - vermelhos;
			return (
				<div key={i} style={{filter: verm ? 'drop-shadow(0 0 8px rgba(229,57,53,0.5))' : undefined}}>
					<Glifo g={g} tamanho={s} cor={verm ? VERMELHO : '#ececec'} espessura={2.4} />
				</div>
			);
		})}
	</div>
);

export const Barras: React.FC<{itens: {rotulo: string; valor: number; texto: string; cor?: Cor}[]; w?: number}> = ({itens, w = 820}) => {
	const max = Math.max(...itens.map((i) => i.valor));
	return (
		<div
			style={{
				width: w,
				padding: '48px 52px',
				borderRadius: 40,
				background: 'linear-gradient(180deg, #1b1b1b, #0f0f0f)',
				boxShadow: '0 30px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.07)',
				fontFamily: FONTE,
				display: 'flex',
				flexDirection: 'column',
				gap: 34,
				boxSizing: 'border-box',
			}}
		>
			{itens.map((it) => (
				<div key={it.rotulo}>
					<div style={{display: 'flex', justifyContent: 'space-between', color: '#bdbdbd', fontSize: 34, fontWeight: 600, marginBottom: 12}}>
						<span>{it.rotulo}</span>
						<span style={{color: corDe(it.cor), fontWeight: 800}}>{it.texto}</span>
					</div>
					<div style={{height: 26, borderRadius: 13, background: '#262626'}}>
						<div
							style={{
								width: `${Math.max(3, (it.valor / max) * 100)}%`,
								height: '100%',
								borderRadius: 13,
								background: it.cor === 'vermelho' ? 'linear-gradient(90deg,#b71c1c,#ff5a4e)' : 'linear-gradient(90deg,#9e9e9e,#ffffff)',
								boxShadow: it.cor === 'vermelho' ? '0 0 20px rgba(229,57,53,0.5)' : '0 0 16px rgba(255,255,255,0.2)',
							}}
						/>
					</div>
				</div>
			))}
		</div>
	);
};

export const LinhaTempo: React.FC<{marcos: {ano: string; texto: string; cor?: Cor}[]; w?: number}> = ({marcos, w = 900}) => {
	const passo = w / marcos.length;
	return (
		<div style={{width: w, height: 300, position: 'relative', fontFamily: FONTE}}>
			<div style={{position: 'absolute', left: passo / 2, right: passo / 2, top: 128, height: 4, background: 'linear-gradient(90deg,#555,#fff,#555)', borderRadius: 2}} />
			{marcos.map((m, i) => (
				<div key={i} style={{position: 'absolute', left: i * passo, width: passo, top: 0, textAlign: 'center'}}>
					<div style={{fontSize: 52, fontWeight: 800, color: corDe(m.cor), height: 80, lineHeight: '80px'}}>{m.ano}</div>
					<div
						style={{
							width: 34,
							height: 34,
							margin: '14px auto 0',
							borderRadius: 17,
							background: m.cor === 'vermelho' ? VERMELHO : '#fff',
							boxShadow: m.cor === 'vermelho' ? '0 0 24px rgba(229,57,53,0.8)' : '0 0 20px rgba(255,255,255,0.5)',
						}}
					/>
					<div style={{fontSize: 30, fontWeight: 600, color: '#bdbdbd', marginTop: 22, padding: '0 10px', lineHeight: 1.2}}>{m.texto}</div>
				</div>
			))}
		</div>
	);
};

export const CardVidro: React.FC<{titulo: string; texto?: string; g?: string; cor?: Cor; w?: number}> = ({titulo, texto, g, cor, w = 780}) => (
	<div
		style={{
			width: w,
			padding: '30px 34px',
			borderRadius: 40,
			background: 'linear-gradient(180deg, rgba(255,255,255,0.11), rgba(255,255,255,0.04))',
			border: '2px solid rgba(255,255,255,0.14)',
			boxShadow: '0 30px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.2)',
			backdropFilter: 'blur(20px)',
			display: 'flex',
			alignItems: 'center',
			gap: 28,
			fontFamily: FONTE,
			boxSizing: 'border-box',
		}}
	>
		{g ? <Icone3D g={g} s={96} cor={cor} /> : null}
		<div>
			<div style={{fontSize: 40, fontWeight: 800, color: cor === 'vermelho' && !g ? VERMELHO : '#fff', lineHeight: 1.15}}>{titulo}</div>
			{texto ? <div style={{fontSize: 30, fontWeight: 500, color: '#a8a8a8', marginTop: 8, lineHeight: 1.25}}>{texto}</div> : null}
		</div>
	</div>
);

export const Texto: React.FC<{txt: string; s?: number; cor?: Cor | 'cinza'; peso?: number; w?: number}> = ({txt, s = 80, cor, peso = 800, w}) => (
	<div
		style={{
			fontFamily: FONTE,
			fontSize: s,
			fontWeight: peso,
			color: corDe(cor),
			letterSpacing: -s * 0.02,
			lineHeight: 1.1,
			textAlign: 'center',
			width: w,
			whiteSpace: w ? 'normal' : 'nowrap',
			textShadow: cor === 'vermelho' ? `0 0 ${s * 0.3}px rgba(229,57,53,0.4)` : 'none',
		}}
	>
		{txt}
	</div>
);

export const TextoCircular: React.FC<{txt: string; g: string; cor?: Cor; s?: number; giro: number}> = ({txt, g, cor, s = 560, giro}) => {
	const r = s / 2 - 40;
	return (
		<div style={{width: s, height: s, position: 'relative'}}>
			<svg width={s} height={s} style={{position: 'absolute', inset: 0, transform: `rotate(${giro}deg)`}}>
				<defs>
					<path id="circulo" d={`M ${s / 2},${s / 2} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
				</defs>
				<text fill="#d6d6d6" fontFamily={FONTE} fontWeight={700} fontSize={40} letterSpacing={6}>
					<textPath href="#circulo">{txt}</textPath>
				</text>
			</svg>
			<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<Icone3D g={g} s={s * 0.38} cor={cor} />
			</div>
		</div>
	);
};

export const Medidor: React.FC<{progresso: number; s?: number; rotulo?: string}> = ({progresso, s = 520, rotulo}) => {
	const cx = s / 2;
	const cy = s / 2 + s * 0.05;
	const r = s * 0.33;
	const ang = Math.PI + progresso * Math.PI;
	const arco = (de: number, ate: number) => {
		const a0 = Math.PI + de * Math.PI;
		const a1 = Math.PI + ate * Math.PI;
		return `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`;
	};
	return (
		<div style={{width: s, height: s, position: 'relative'}}>
			<div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 50% 35%, #2b2b2b, #141414)', boxShadow: '0 30px 60px rgba(0,0,0,0.8)'}} />
			<svg width={s} height={s} style={{position: 'absolute', inset: 0}}>
				<path d={arco(0, 1)} stroke="#3a3a3a" strokeWidth={22} fill="none" strokeLinecap="round" />
				<path d={arco(0, Math.min(progresso, 0.66))} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" />
				{progresso > 0.66 ? <path d={arco(0.66, progresso)} stroke={VERMELHO} strokeWidth={22} fill="none" strokeLinecap="round" /> : null}
				<line x1={cx} y1={cy} x2={cx + r * 0.95 * Math.cos(ang)} y2={cy + r * 0.95 * Math.sin(ang)} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
				<circle cx={cx} cy={cy} r={18} fill="#fff" />
			</svg>
			{rotulo ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: cy + 40, textAlign: 'center', fontFamily: FONTE, fontSize: 44, fontWeight: 800, color: '#fff'}}>{rotulo}</div>
			) : null}
		</div>
	);
};

export const Aneis: React.FC<{s?: number; cor?: Cor; fase: number}> = ({s = 700, cor, fase}) => (
	<div style={{width: s, height: s, position: 'relative'}}>
		{[0, 1, 2, 3].map((i) => {
			const k = ((fase + i / 4) % 1) * 0.75 + 0.25;
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: (s * (1 - k)) / 2,
						top: (s * (1 - k)) / 2,
						width: s * k,
						height: s * k,
						borderRadius: '50%',
						border: `3px solid ${cor === 'vermelho' ? 'rgba(229,57,53,' : 'rgba(255,255,255,'}${0.35 * (1 - k) + 0.04})`,
					}}
				/>
			);
		})}
	</div>
);

export const Raios: React.FC<{s?: number; giro: number}> = ({s = 1100, giro}) => (
	<div
		style={{
			width: s,
			height: s,
			borderRadius: '50%',
			background: 'repeating-conic-gradient(from 0deg, rgba(255,255,255,0.07) 0deg 6deg, rgba(255,255,255,0) 6deg 18deg)',
			WebkitMaskImage: 'radial-gradient(circle, #000 0%, rgba(0,0,0,0.6) 30%, transparent 68%)',
			transform: `rotate(${giro}deg)`,
		}}
	/>
);

/** Escala vertical (altitude, temperatura...) com marcador. */
export const Escala: React.FC<{itens: {rotulo: string; valor: string; cor?: Cor}[]; h?: number; marcador?: number}> = ({itens, h = 900, marcador}) => {
	const passo = h / (itens.length - 1);
	return (
		<div style={{width: 760, height: h, position: 'relative', fontFamily: FONTE}}>
			<div style={{position: 'absolute', left: 300, top: 0, bottom: 0, width: 6, borderRadius: 3, background: 'linear-gradient(180deg,#fff,#333)'}} />
			{itens.map((it, i) => (
				<div key={i} style={{position: 'absolute', top: i * passo - 30, left: 0, width: 760, height: 60, display: 'flex', alignItems: 'center'}}>
					<div style={{width: 270, textAlign: 'right', fontSize: 44, fontWeight: 800, color: corDe(it.cor)}}>{it.valor}</div>
					<div
						style={{
							width: marcador === i ? 36 : 22,
							height: marcador === i ? 36 : 22,
							borderRadius: '50%',
							marginLeft: marcador === i ? 285 - 270 - 3 : 22,
							background: it.cor === 'vermelho' ? VERMELHO : '#fff',
							boxShadow: marcador === i ? '0 0 30px rgba(255,255,255,0.7)' : 'none',
						}}
					/>
					<div style={{marginLeft: 34, fontSize: 36, fontWeight: 600, color: '#bdbdbd'}}>{it.rotulo}</div>
				</div>
			))}
		</div>
	);
};

export const Balao: React.FC<{pergunta: string}> = ({pergunta}) => (
	<div
		style={{
			width: 900,
			padding: '34px 40px',
			borderRadius: 44,
			background: 'linear-gradient(180deg,#232323,#161616)',
			border: '2px solid rgba(255,255,255,0.08)',
			boxShadow: '0 30px 60px rgba(0,0,0,0.7)',
			display: 'flex',
			alignItems: 'center',
			gap: 30,
			fontFamily: FONTE,
			boxSizing: 'border-box',
		}}
	>
		<div style={{width: 96, height: 96, borderRadius: '50%', flexShrink: 0, background: 'radial-gradient(circle at 40% 30%, #f2f2f2, #9a9a9a)'}} />
		<div>
			<div style={{fontSize: 28, color: '#9a9a9a', fontWeight: 600}}>você</div>
			<div style={{fontSize: 44, color: '#fff', fontWeight: 800, lineHeight: 1.15}}>{pergunta}</div>
		</div>
	</div>
);

export const CardSeguir: React.FC<{seguindo?: boolean}> = ({seguindo}) => (
	<div
		style={{
			width: 680,
			padding: '64px 54px 58px',
			borderRadius: 52,
			background: 'linear-gradient(180deg,#1f1f1f,#101010)',
			border: '2px solid rgba(255,255,255,0.07)',
			boxShadow: '0 40px 80px rgba(0,0,0,0.85)',
			textAlign: 'center',
			fontFamily: FONTE,
			boxSizing: 'border-box',
		}}
	>
		<Img
			src={staticFile('_marca/logo.jpg')}
			style={{
				width: 260,
				height: 260,
				margin: '0 auto',
				display: 'block',
				borderRadius: '50%',
				border: '5px solid #d8d8d8',
				boxShadow: '0 0 44px rgba(255,255,255,0.18)',
				objectFit: 'cover',
			}}
		/>
		<div style={{fontSize: 62, fontWeight: 800, color: '#fff', marginTop: 38}}>@quebra.padrao</div>
		<div style={{fontSize: 30, fontWeight: 500, color: '#a9a9a9', marginTop: 12}}>Te explicando coisas em 1 minuto</div>
		<div
			style={{
				marginTop: 44,
				height: 100,
				borderRadius: 24,
				background: seguindo ? '#2a2a2a' : 'linear-gradient(180deg,#ffffff,#d6d6d6)',
				color: seguindo ? '#fff' : '#111',
				fontSize: 42,
				fontWeight: 800,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			{seguindo ? 'Seguindo' : 'Seguir'}
		</div>
	</div>
);

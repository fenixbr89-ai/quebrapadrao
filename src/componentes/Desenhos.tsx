import React from 'react';
import {Glifo, Icone3D, VERMELHO} from './Icone3D';

// Gráficos em linha branca (estilo Titanic: silhueta + linha d'água, casco enchendo de vermelho).
// Cada desenho recebe w, h e p (progresso da animação 0–1) e o tempo t (s) para movimentos contínuos.

type P = {w: number; h: number; p: number; t: number};
const F = 'Inter, sans-serif';
const BR = '#ffffff';
const CINZA = '#5a5a5a';

const Svg: React.FC<{w: number; h: number; vb?: string; children: React.ReactNode}> = ({w, h, vb, children}) => (
	<svg width={w} height={h} viewBox={vb ?? `0 0 ${w} ${h}`} style={{overflow: 'visible'}}>
		{children}
	</svg>
);

const Rotulo: React.FC<{x: number; y: number; txt: string; cor?: string; s?: number; peso?: number; anchor?: 'start' | 'middle' | 'end'}> = ({
	x,
	y,
	txt,
	cor = '#cfcfcf',
	s = 36,
	peso = 700,
	anchor = 'middle',
}) => (
	<text x={x} y={y} fill={cor} fontFamily={F} fontSize={s} fontWeight={peso} textAnchor={anchor}>
		{txt}
	</text>
);

const Seta: React.FC<{x1: number; y1: number; x2: number; y2: number; cor?: string; w?: number; tracejada?: boolean}> = ({x1, y1, x2, y2, cor = BR, w = 6, tracejada}) => {
	const a = Math.atan2(y2 - y1, x2 - x1);
	const k = 22;
	return (
		<g stroke={cor} strokeWidth={w} strokeLinecap="round" fill="none">
			<line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray={tracejada ? '14 16' : undefined} />
			<polyline
				points={`${x2 - k * Math.cos(a - 0.5)},${y2 - k * Math.sin(a - 0.5)} ${x2},${y2} ${x2 - k * Math.cos(a + 0.5)},${y2 - k * Math.sin(a + 0.5)}`}
				strokeLinejoin="round"
			/>
		</g>
	);
};

/** Disco negro com anel de luz (disco de acreção) e brilho. */
const BuracoNegro: React.FC<P> = ({w, h, t}) => {
	const c = w / 2;
	const r = w * 0.2;
	return (
		<Svg w={w} h={h}>
			<defs>
				<radialGradient id="bn-brilho">
					<stop offset="0.35" stopColor="#fff" stopOpacity="0" />
					<stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
					<stop offset="0.62" stopColor="#bdbdbd" stopOpacity="0.35" />
					<stop offset="1" stopColor="#000" stopOpacity="0" />
				</radialGradient>
				<filter id="bn-blur">
					<feGaussianBlur stdDeviation={w * 0.012} />
				</filter>
			</defs>
			<circle cx={c} cy={h / 2} r={r * 2.3} fill="url(#bn-brilho)" filter="url(#bn-blur)" />
			<ellipse cx={c} cy={h / 2} rx={r * 2.6} ry={r * 0.5} fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={w * 0.018} filter="url(#bn-blur)" transform={`rotate(0 ${c} ${h / 2})`} />
			<circle cx={c} cy={h / 2} r={r} fill="#000" />
			<path d={`M ${c - r * 2.6} ${h / 2} A ${r * 2.6} ${r * 0.5} 0 0 0 ${c + r * 2.6} ${h / 2}`} fill="none" stroke="#fff" strokeWidth={w * 0.012} transform={`rotate(0 ${c} ${h / 2})`} />
		</Svg>
	);
};

const Compressao: React.FC<P> = ({w, h, p}) => {
	const c = w / 2;
	const k = 1 - 0.75 * p;
	return (
		<Svg w={w} h={h}>
			{Array.from({length: 36}).map((_, i) => {
				const a = i * 2.4;
				const d = (60 + (i % 6) * 55) * k + 20;
				return <circle key={i} cx={c + Math.cos(a) * d} cy={h / 2 + Math.sin(a) * d} r={10 - (i % 3) * 2} fill={i % 7 === 0 ? VERMELHO : '#e0e0e0'} />;
			})}
			{[0, 90, 180, 270].map((g) => (
				<g key={g} transform={`rotate(${g} ${c} ${h / 2})`}>
					<Seta x1={c} y1={h / 2 - 420} x2={c} y2={h / 2 - 330 + 40 * p} cor="#8a8a8a" w={5} />
				</g>
			))}
		</Svg>
	);
};

const Bolinha: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h}>
		<circle cx={w / 2} cy={h / 2} r={w * 0.45} fill="none" stroke={CINZA} strokeDasharray="8 10" strokeWidth={3} />
		<circle cx={w / 2} cy={h / 2} r={18} fill="#000" stroke="#fff" strokeWidth={5} />
	</Svg>
);

const LuzPresa: React.FC<P> = ({w, h, p}) => {
	const c = w / 2;
	return (
		<Svg w={w} h={h}>
			<circle cx={c} cy={h / 2} r={140} fill="#000" stroke="#fff" strokeOpacity={0.2} strokeWidth={60} />
			<circle cx={c} cy={h / 2} r={120} fill="#000" />
			{[-1, 1].flatMap((s) =>
				[0, 1, 2].map((i) => {
					const y0 = h / 2 - 300 + i * 120;
					return (
						<path
							key={`${s}${i}`}
							d={`M ${c + s * 440} ${y0} Q ${c + s * 180} ${y0 + 40} ${c + s * (130 - 40 * p)} ${h / 2 + (i - 1) * 50}`}
							stroke={i === 1 ? '#ffffff' : '#fff'}
							strokeWidth={6}
							fill="none"
							strokeLinecap="round"
							strokeOpacity={0.9}
						/>
					);
				}),
			)}
			<foreignObject x={c - 70} y={h / 2 + 200} width={140} height={140}>
				<Icone3D g="ban" s={130} cor="vermelho" />
			</foreignObject>
		</Svg>
	);
};

const Horizonte: React.FC<P> = ({w, h}) => {
	const c = w / 2;
	return (
		<Svg w={w} h={h}>
			<circle cx={c} cy={h / 2} r={170} fill="#000" />
			<circle cx={c} cy={h / 2} r={260} fill="none" stroke={VERMELHO} strokeWidth={6} strokeDasharray="20 16" />
			<circle cx={c} cy={h / 2} r={262} fill="none" stroke={VERMELHO} strokeOpacity={0.25} strokeWidth={30} />
			<Rotulo x={c} y={h / 2 - 300} txt="horizonte de eventos" cor="#ff8a80" s={42} />
			<Rotulo x={c} y={h / 2 + 12} txt="sem volta" cor="#777" s={34} />
		</Svg>
	);
};

const Singularidade: React.FC<P> = ({w, h, t}) => (
	<Svg w={w} h={h}>
		<circle cx={w / 2} cy={h / 2} r={w * 0.3} fill="#000" stroke="#333" strokeWidth={3} />
		<circle cx={w / 2} cy={h / 2} r={10 + Math.sin(t * 6) * 2} fill="#fff" style={{filter: 'drop-shadow(0 0 20px #fff)'}} />
	</Svg>
);

const Espaguete: React.FC<P> = ({w, h, p}) => {
	const c = w / 2;
	const est = 1 + 1.6 * p;
	const topo = 120;
	return (
		<Svg w={w} h={h}>
			<circle cx={c} cy={h - 130} r={120} fill="#000" stroke="#fff" strokeOpacity={0.6} strokeWidth={8} />
			<circle cx={c} cy={h - 130} r={170} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={40} />
			<ellipse cx={c} cy={topo + 50} rx={42 / Math.sqrt(est)} ry={50 * est * 0.8} fill="#fff" />
			<rect x={c - 70 / Math.sqrt(est)} y={topo + 50 + 50 * est * 0.8 + 16} width={140 / Math.sqrt(est)} height={170 * est} rx={60 / Math.sqrt(est)} fill="#fff" />
			<Seta x1={c + 180} y1={topo + 200} x2={c + 180} y2={topo + 20} cor="#8a8a8a" w={6} />
			<Seta x1={c + 180} y1={topo + 330} x2={c + 180} y2={h - 330} cor={VERMELHO} w={6} />
			<Rotulo x={c - 190} y={topo + 260} txt="esticado" s={34} cor="#aaa" anchor="end" />
		</Svg>
	);
};

/** Silhueta de tubarão em linha + água entrando pela boca e saindo pelas brânquias. */
const tubaraoPath = (w: number, h: number) => {
	const sx = w / 960;
	const sy = h / 560;
	const P = (x: number, y: number) => `${x * sx},${y * sy}`;
	return `M ${P(120, 300)} C ${P(220, 230)} ${P(380, 210)} ${P(470, 215)} L ${P(560, 110)} C ${P(575, 150)} ${P(585, 190)} ${P(590, 220)} C ${P(690, 230)} ${P(760, 250)} ${P(800, 270)} L ${P(900, 170)} C ${P(890, 230)} ${P(880, 270)} ${P(870, 300)} C ${P(885, 340)} ${P(900, 390)} ${P(910, 430)} L ${P(800, 330)} C ${P(700, 360)} ${P(600, 380)} ${P(480, 380)} L ${P(420, 460)} L ${P(400, 380)} C ${P(280, 370)} ${P(180, 350)} ${P(120, 300)} Z`;
};

const TubaraoAgua: React.FC<P> = ({w, h, p, t}) => {
	const sx = w / 960;
	const sy = h / 560;
	return (
		<Svg w={w} h={h}>
			<path d={tubaraoPath(w, h)} fill="rgba(255,255,255,0.04)" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
			<circle cx={200 * sx} cy={285 * sy} r={8} fill="#fff" />
			{[0, 1, 2, 3, 4].map((i) => (
				<line key={i} x1={(300 + i * 22) * sx} y1={260 * sy} x2={(292 + i * 22) * sx} y2={330 * sy} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
			))}
			{[0, 1, 2].map((i) => {
				const off = ((t * 0.8 + i / 3) % 1) * 60;
				return <Seta key={i} x1={(-20 + off) * sx} y1={(290 + (i - 1) * 26) * sy} x2={(100 + off) * sx} y2={(300 + (i - 1) * 10) * sy} cor="#e6e6e6" w={5} />;
			})}
			<Seta x1={330 * sx} y1={345 * sy} x2={350 * sx} y2={470 * sy} cor="#e6e6e6" w={5} />
			<Rotulo x={40 * sx} y={210 * sy} txt="água" cor="#bdbdbd" s={34} />
			<Rotulo x={420 * sx} y={530 * sy} txt="brânquias" s={34} />
			{p > 0.5 ? <Seta x1={600 * sx} y1={520 * sy} x2={160 * sx} y2={520 * sy} cor="#fff" w={5} tracejada /> : null}
		</Svg>
	);
};

const TubaraoParado: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h}>
		<path d={tubaraoPath(w, h)} fill="rgba(0,0,0,0.15)" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
		<line x1={40} y1={h * 0.53} x2={160} y2={h * 0.53} stroke={VERMELHO} strokeWidth={6} strokeDasharray="10 12" />
		<foreignObject x={w / 2 - 70} y={h - 130} width={140} height={140}>
			<Icone3D g="ban" s={130} cor="vermelho" />
		</foreignObject>
	</Svg>
);

const Bexiga: React.FC<P> = ({w, h, t}) => (
	<Svg w={w} h={h}>
		<g transform={`translate(${w * 0.1} ${h * 0.2 + Math.sin(t * 2) * 10}) scale(0.8)`}>
			<path d={tubaraoPath(w, h * 0.6)} fill="none" stroke="#fff" strokeWidth={6} />
			<ellipse cx={w * 0.5} cy={h * 0.17} rx={w * 0.12} ry={h * 0.05} fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth={4} />
		</g>
		<Rotulo x={w * 0.5} y={h * 0.14} txt="bolsa de ar" s={36} />
		<line x1={0} y1={h * 0.9} x2={w} y2={h * 0.9} stroke={CINZA} strokeWidth={3} strokeDasharray="10 12" />
	</Svg>
);

const Afundando: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h}>
		<line x1={0} y1={h * 0.12} x2={w} y2={h * 0.12} stroke="#fff" strokeWidth={4} />
		<Rotulo x={40} y={h * 0.08} txt="superfície" anchor="start" s={30} cor="#999" />
		<g transform={`translate(${w * 0.18} ${h * 0.15 + p * h * 0.45}) scale(0.62)`}>
			<path d={tubaraoPath(w, h * 0.6)} fill="none" stroke="#fff" strokeWidth={8} />
		</g>
		<Seta x1={w * 0.88} y1={h * 0.3} x2={w * 0.88} y2={h * 0.75} cor={VERMELHO} w={8} />
		<line x1={0} y1={h * 0.95} x2={w} y2={h * 0.95} stroke={CINZA} strokeWidth={4} />
	</Svg>
);

const Caverna: React.FC<P> = ({w, h, p, t}) => (
	<Svg w={w} h={h}>
		<path
			d={`M 0 ${h * 0.15} Q ${w * 0.3} ${h * 0.02} ${w * 0.55} ${h * 0.2} T ${w} ${h * 0.12} M 0 ${h * 0.85} Q ${w * 0.35} ${h * 0.97} ${w * 0.6} ${h * 0.82} T ${w} ${h * 0.9}`}
			stroke="#fff"
			strokeWidth={6}
			fill="none"
		/>
		<g transform={`translate(${w * 0.22} ${h * 0.3}) scale(0.6)`}>
			<path d={tubaraoPath(w, h * 0.7)} fill="rgba(255,255,255,0.05)" stroke="#fff" strokeWidth={8} />
		</g>
		{[0, 1, 2, 3].map((i) => {
			const off = ((t * 0.5 + i / 4) % 1) * w * 0.25;
			return <Seta key={i} x1={off} y1={h * (0.38 + i * 0.07)} x2={off + w * 0.16} y2={h * (0.38 + i * 0.07)} cor={p > 0.5 && i === 1 ? '#fff' : '#7a7a7a'} w={5} />;
		})}
		<Rotulo x={w * 0.12} y={h * 0.3} txt="correnteza" s={32} cor="#aaa" />
	</Svg>
);

const Apagoes: React.FC<P> = ({w, h}) => {
	const blocos = [0.18, 0.12, 0.2, 0.06, 0.16, 0.04, 0.14, 0.1];
	let x = 0;
	return (
		<Svg w={w} h={h}>
			<Rotulo x={w / 2} y={h / 2 - 110} txt="atenção" s={36} cor="#999" />
			{blocos.map((b, i) => {
				const bw = b * w;
				const el = <rect key={i} x={x + 4} y={h / 2 - 50} width={bw - 8} height={100} rx={18} fill={i % 2 ? '#0a0a0a' : '#ececec'} stroke={i % 2 ? VERMELHO : 'none'} strokeWidth={4} />;
				x += bw;
				return el;
			})}
			<Rotulo x={w / 2} y={h / 2 + 140} txt="apagões de 1 a 10 segundos" s={36} cor={VERMELHO} />
		</Svg>
	);
};

export const DESENHOS: Record<string, React.FC<P>> = {
	buracoNegro: BuracoNegro,
	compressao: Compressao,
	bolinha: Bolinha,
	luzPresa: LuzPresa,
	horizonte: Horizonte,
	singularidade: Singularidade,
	espaguete: Espaguete,
	tubaraoAgua: TubaraoAgua,
	tubaraoParado: TubaraoParado,
	bexiga: Bexiga,
	afundando: Afundando,
	caverna: Caverna,
	apagoes: Apagoes,
};

export const registrarDesenhos = (extra: Record<string, React.FC<P>>) => Object.assign(DESENHOS, extra);
export type DesenhoProps = P;
export {Svg, Rotulo, Seta, BR, CINZA, F};

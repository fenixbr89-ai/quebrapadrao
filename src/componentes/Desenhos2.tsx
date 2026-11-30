import React from 'react';
import {Glifo, Icone3D, VERMELHO} from './Icone3D';
import {CINZA, DesenhoProps as P, Rotulo, Seta, Svg, registrarDesenhos} from './Desenhos';

// Desenhos em linha dos vídeos da semana. Todos pensados para w=h=900 (escalam pelo viewBox).
const V = '0 0 900 900';
const L = {stroke: '#fff', strokeWidth: 6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

const Ico: React.FC<{x: number; y: number; s: number; g: string; cor?: 'branco' | 'vermelho'}> = ({x, y, s, g, cor}) => (
	<foreignObject x={x - s / 2} y={y - s / 2} width={s * 1.3} height={s * 1.3}>
		<Icone3D g={g} s={s} cor={cor} />
	</foreignObject>
);

const G: React.FC<{x: number; y: number; s: number; g: string; cor?: string}> = ({x, y, s, g, cor = '#fff'}) => (
	<foreignObject x={x - s / 2} y={y - s / 2} width={s} height={s}>
		<Glifo g={g} tamanho={s} cor={cor} />
	</foreignObject>
);

// ── Tardígrado: bolinha "tun" ↔ animal ativo
const Tun: React.FC<P> = ({w, h, p}) => {
	const k = p; // 0 = ativo, 1 = tun
	return (
		<Svg w={w} h={h} vb={V}>
			<ellipse cx={450} cy={430} rx={300 - 170 * k} ry={150 + 10 * k} {...L} fill="rgba(255,255,255,0.05)" />
			{[0, 1, 2, 3].map((i) => (
				<path key={i} d={`M ${250 + i * 135 - k * (i - 1.5) * 80} ${570 - k * 20} q -10 ${60 * (1 - k)} 10 ${80 * (1 - k)}`} {...L} opacity={1 - k} />
			))}
			<circle cx={210 + 120 * k} cy={400} r={10} fill="#fff" opacity={1 - k} />
			<Rotulo x={450} y={180} txt={k > 0.5 ? 'tun: quase sem água' : 'ativo'} s={42} cor={k > 0.5 ? '#ff8a80' : '#ccc'} />
			<Rotulo x={450} y={760} txt={k > 0.5 ? '−97% de água' : '+ uma gota d’água'} s={50} cor="#fff" />
		</Svg>
	);
};

// ── Chernobyl: barras de controle com ponta de grafite
const BarrasControle: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<rect x={150} y={420} width={600} height={360} rx={24} {...L} fill="rgba(255,255,255,0.04)" />
		<Rotulo x={450} y={830} txt="núcleo do reator" s={36} />
		{[0, 1, 2, 3, 4].map((i) => {
			const x = 220 + i * 115;
			const y = 120 + p * 260;
			return (
				<g key={i}>
					<rect x={x} y={y} width={46} height={250} rx={10} fill="#e8e8e8" />
					<rect x={x} y={y + 250} width={46} height={70} rx={10} fill={VERMELHO} style={{filter: 'drop-shadow(0 0 14px rgba(229,57,53,0.8))'}} />
				</g>
			);
		})}
		<Rotulo x={820} y={200} txt="barras" s={32} anchor="end" cor="#aaa" />
		<Rotulo x={450} y={95} txt="ponta de grafite = mais reação" s={36} cor="#ff8a80" />
	</Svg>
);

const Zona: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<circle cx={450} cy={450} r={340} fill="rgba(229,57,53,0.08)" stroke={VERMELHO} strokeWidth={6} strokeDasharray="22 16" />
		<line x1={450} y1={450} x2={790} y2={450} stroke="#fff" strokeWidth={4} strokeDasharray="8 10" />
		<Rotulo x={620} y={430} txt="30 km" s={44} />
		<Ico x={450} y={450} s={150} g="radiation" cor="vermelho" />
	</Svg>
);

// ── Micro-ondas
const Geladeira: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<line x1={100} y1={840} x2={800} y2={840} stroke={CINZA} strokeWidth={4} />
		<rect x={230} y={160} width={230} height={680} rx={20} {...L} fill="rgba(255,255,255,0.05)" />
		<rect x={260} y={200} width={170} height={140} rx={10} {...L} />
		{[0, 1, 2].map((i) => <circle key={i} cx={300 + i * 45} cy={400} r={12} fill="#fff" />)}
		<path d="M 640 580 V 720 M 640 620 l -70 50 M 640 620 l 70 50 M 640 720 L 590 840 M 640 720 L 690 840" {...L} />
		<circle cx={640} cy={540} r={40} {...L} />
		<line x1={150} y1={160} x2={150} y2={840} stroke="#888" strokeWidth={4} />
		<Rotulo x={130} y={510} txt="1,8 m" s={36} anchor="end" />
		<Rotulo x={345} y={110} txt="340 kg" s={56} cor="#fff" />
	</Svg>
);

const Ondas: React.FC<P> = ({w, h, t}) => (
	<Svg w={w} h={h} vb={V}>
		{[0, 1, 2].map((i) => (
			<path key={i} d={Array.from({length: 40}).map((_, k) => `${k ? 'L' : 'M'} ${60 + k * 9} ${250 + i * 50 + Math.sin(k * 0.8 + t * 8) * 26}`).join(' ')} stroke="#bbb" strokeWidth={5} fill="none" />
		))}
		<Seta x1={440} y1={300} x2={520} y2={300} />
		{Array.from({length: 9}).map((_, i) => {
			const cx = 600 + (i % 3) * 90;
			const cy = 200 + Math.floor(i / 3) * 90;
			const j = Math.sin(t * 30 + i) * 8;
			return (
				<g key={i} transform={`translate(${j} ${-j}) rotate(${j * 4} ${cx} ${cy})`}>
					<circle cx={cx} cy={cy} r={22} fill="#fff" />
					<circle cx={cx - 22} cy={cy + 16} r={11} fill={VERMELHO} />
					<circle cx={cx + 22} cy={cy + 16} r={11} fill={VERMELHO} />
				</g>
			);
		})}
		<Rotulo x={690} y={510} txt="moléculas de água" s={34} />
		<Rotulo x={250} y={510} txt="micro-ondas" s={34} />
	</Svg>
);

const Camadas: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<defs>
			<radialGradient id="cm">
				<stop offset={`${Math.max(0, 100 - p * 100 - 30)}%`} stopColor="#d8d8d8" />
				<stop offset={`${Math.min(100, 100 - p * 100 + 40)}%`} stopColor={VERMELHO} />
			</radialGradient>
		</defs>
		<circle cx={450} cy={430} r={300} fill="url(#cm)" stroke="#fff" strokeWidth={6} />
		<circle cx={450} cy={430} r={210} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={3} strokeDasharray="10 10" />
		{[0, 90, 180, 270].map((g) => (
			<g key={g} transform={`rotate(${g} 450 430)`}>
				<Seta x1={450} y1={30} x2={450} y2={150} cor="#fff" />
			</g>
		))}
		<Rotulo x={450} y={445} txt="miolo" s={40} cor="#222" />
	</Svg>
);

const PratoGira: React.FC<P> = ({w, h, t}) => (
	<Svg w={w} h={h} vb={V}>
		{Array.from({length: 25}).map((_, i) => {
			const x = 170 + (i % 5) * 140;
			const y = 170 + Math.floor(i / 5) * 140;
			const q = (i * 7) % 3 === 0;
			return <circle key={i} cx={x} cy={y} r={q ? 46 : 26} fill={q ? 'rgba(229,57,53,0.75)' : 'rgba(255,255,255,0.12)'} />;
		})}
		<g transform={`rotate(${t * 60} 450 450)`}>
			<ellipse cx={450} cy={450} rx={300} ry={300} {...L} />
			<line x1={450} y1={150} x2={450} y2={210} {...L} />
		</g>
		<Rotulo x={450} y={880} txt="pontos quentes e frios" s={36} />
	</Svg>
);

// ── Chiclete: intestino com ondas
const Intestino: React.FC<P> = ({w, h, t}) => {
	const d = 'M 120 200 C 400 120 800 160 760 300 C 720 440 160 360 160 500 C 160 640 760 560 760 700 C 760 800 450 820 300 800';
	return (
		<Svg w={w} h={h} vb={V}>
			<path d={d} stroke="#fff" strokeOpacity={0.15} strokeWidth={90} fill="none" strokeLinecap="round" />
			<path d={d} {...L} strokeDasharray="30 22" strokeDashoffset={-t * 120} />
			<circle cx={300} cy={800} r={30} fill={VERMELHO} />
			<Rotulo x={450} y={80} txt="ondas empurram tudo para a frente" s={36} />
		</Svg>
	);
};

// ── Mar salgado: ciclo chuva → rocha → rio → mar → evapora
const Ciclo: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<path d="M 60 700 L 230 380 L 330 520 L 420 420 L 520 700 Z" {...L} fill="rgba(255,255,255,0.05)" />
		<path d="M 520 700 L 860 700" stroke="#fff" strokeWidth={6} />
		{[0, 1, 2].map((i) => <path key={i} d={`M ${560 + i * 100} 730 q 25 -22 50 0 t 50 0`} stroke="#999" strokeWidth={4} fill="none" />)}
		<G x={230} y={170} s={140} g="cloud-rain" />
		{p > 0.2 ? <path d="M 330 560 C 380 640 450 660 520 690" stroke="#fff" strokeWidth={8} fill="none" strokeDasharray="16 12" /> : null}
		{p > 0.2 ? <Rotulo x={300} y={790} txt="minerais" s={34} cor="#ff8a80" /> : null}
		{p > 0.55 ? <Seta x1={680} y1={660} x2={680} y2={420} cor="#ccc" tracejada /> : null}
		{p > 0.55 ? <Rotulo x={700} y={390} txt="só a água sobe" s={32} anchor="middle" /> : null}
		{p > 0.85 ? <Rotulo x={690} y={810} txt="o sal fica" s={44} cor={VERMELHO} /> : null}
	</Svg>
);

const FonteFundo: React.FC<P> = ({w, h, t}) => (
	<Svg w={w} h={h} vb={V}>
		<line x1={40} y1={140} x2={860} y2={140} stroke="#fff" strokeWidth={4} />
		<path d="M 40 760 L 360 760 L 420 600 L 480 600 L 540 760 L 860 760" {...L} />
		{[0, 1, 2, 3].map((i) => {
			const y = 560 - ((t * 0.4 + i / 4) % 1) * 350;
			return <circle key={i} cx={450 + Math.sin(y / 30) * 20} cy={y} r={18 + i * 4} fill="rgba(229,57,53,0.5)" />;
		})}
		<Rotulo x={450} y={830} txt="fonte quente no fundo do mar" s={36} />
	</Svg>
);

// ── Estalar dedos
const Junta: React.FC<P> = ({w, h, p}) => {
	const g = p * 40;
	return (
		<Svg w={w} h={h} vb={V}>
			<rect x={80} y={360} width={340 - g} height={180} rx={90} fill="#e8e8e8" />
			<rect x={480 + g} y={360} width={340 - g} height={180} rx={90} fill="#e8e8e8" />
			<ellipse cx={450} cy={450} rx={60 + g} ry={110} fill="rgba(255,255,255,0.12)" stroke="#fff" strokeWidth={4} />
			{p > 0.8 ? <circle cx={450} cy={450} r={34} fill="none" stroke={VERMELHO} strokeWidth={8} style={{filter: 'drop-shadow(0 0 16px rgba(229,57,53,0.9))'}} /> : null}
			{p > 0.3 ? <Seta x1={250} y1={650} x2={130} y2={650} cor="#888" /> : null}
			{p > 0.3 ? <Seta x1={650} y1={650} x2={770} y2={650} cor="#888" /> : null}
			<Rotulo x={450} y={260} txt={p > 0.8 ? 'bolha de gás' : 'líquido da junta'} s={40} cor={p > 0.8 ? '#ff8a80' : '#ccc'} />
		</Svg>
	);
};

const Maos: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<Ico x={260} y={420} s={260} g="hand" cor="vermelho" />
		<Ico x={640} y={420} s={260} g="hand" />
		<Rotulo x={260} y={720} txt="esquerda" s={40} cor="#fff" />
		<Rotulo x={260} y={770} txt="estalada" s={34} cor="#ff8a80" />
		<Rotulo x={640} y={720} txt="direita" s={40} cor="#fff" />
		{p > 0.7 ? <Rotulo x={640} y={770} txt="controle" s={34} cor="#aaa" /> : null}
		<Rotulo x={450} y={150} txt="60 anos" s={64} cor="#fff" />
	</Svg>
);

// ── Apollo 13
const ModuloBote: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<path d="M 90 380 L 230 300 L 230 560 L 90 480 Z" {...L} />
		<rect x={230} y={300} width={260} height={260} rx={12} {...L} />
		<line x1={300} y1={300} x2={300} y2={560} stroke={VERMELHO} strokeWidth={6} />
		<Ico x={360} y={430} s={100} g="triangle-alert" cor="vermelho" />
		<rect x={530} y={340} width={60} height={180} rx={8} {...L} />
		<path d="M 590 330 L 760 300 L 820 400 L 820 470 L 760 560 L 590 530 Z" {...L} fill="rgba(255,255,255,0.08)" />
		<Rotulo x={290} y={640} txt="nave danificada" s={34} cor="#ff8a80" />
		<Rotulo x={710} y={640} txt="módulo lunar" s={34} cor="#fff" />
		<Rotulo x={710} y={685} txt="= bote salva-vidas" s={30} cor="#aaa" />
	</Svg>
);

const QuadradoRedondo: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<rect x={150} y={300} width={230} height={230} rx={14} {...L} fill="rgba(255,255,255,0.05)" />
		<circle cx={640} cy={415} r={120} {...L} fill="rgba(255,255,255,0.05)" />
		<Rotulo x={265} y={620} txt="nave" s={38} />
		<Rotulo x={640} y={620} txt="módulo" s={38} />
		<Ico x={450} y={700} s={120} g="x" cor="vermelho" />
	</Svg>
);

const VoltaLua: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<circle cx={150} cy={450} r={90} {...L} fill="rgba(255,255,255,0.06)" />
		<circle cx={720} cy={450} r={60} fill="#cfcfcf" />
		<path d="M 240 420 C 500 300 820 250 800 450 C 790 640 500 600 240 480" stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="16 12" />
		<Rotulo x={150} y={590} txt="Terra" s={34} />
		<Rotulo x={720} y={560} txt="Lua" s={34} />
		<Rotulo x={450} y={200} txt="3 °C dentro da nave" s={44} cor="#fff" />
	</Svg>
);

// ── Torre de Pisa
const Torre: React.FC<P> = ({w, h, p}) => {
	const ang = Math.min(p, 1.4) * 5.5;
	const curva = p > 0.6 && p < 1.2;
	return (
		<Svg w={w} h={h} vb={V}>
			<line x1={100} y1={820} x2={800} y2={820} stroke={CINZA} strokeWidth={4} />
			<line x1={450} y1={820} x2={450} y2={100} stroke="#444" strokeWidth={3} strokeDasharray="10 10" />
			<g transform={`rotate(${ang * (p > 1.2 ? 4 : 1)} 450 820)`}>
				{Array.from({length: 8}).map((_, i) => {
					const andarH = 80;
					const y = 820 - (i + 1) * andarH;
					const dx = curva && i > 3 ? -(i - 3) * 6 : 0;
					return <rect key={i} x={360 + dx} y={y} width={180} height={andarH} rx={4} {...L} strokeWidth={5} stroke={i === 2 && p < 0.6 ? VERMELHO : '#fff'} fill="rgba(255,255,255,0.04)" />;
				})}
			</g>
			<Rotulo x={700} y={200} txt={`${(ang * (p > 1.2 ? 4 : 1)).toFixed(1)}°`} s={64} cor={p > 1.2 ? VERMELHO : '#fff'} />
		</Svg>
	);
};

const Solo: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<g transform="rotate(4 450 440)">
			<rect x={380} y={110} width={140} height={330} rx={6} {...L} fill="rgba(255,255,255,0.05)" />
		</g>
		{['areia', 'argila', 'água'].map((n, i) => (
			<g key={n}>
				<rect x={60} y={460 + i * 130} width={780} height={120} rx={16} fill={i === 1 ? '#2b2b2b' : '#1c1c1c'} stroke="#555" strokeWidth={3} />
				<Rotulo x={100} y={535 + i * 130} txt={n} s={36} anchor="start" cor="#bbb" />
			</g>
		))}
		{p > 0.3 && p < 0.9 ? <Seta x1={300} y1={560} x2={150} y2={700} cor={VERMELHO} /> : null}
		{p > 0.3 && p < 0.9 ? <Rotulo x={250} y={760} txt="terra retirada" s={32} cor="#ff8a80" /> : null}
		{p >= 0.9 ? <Rotulo x={450} y={880} txt="o solo se firmou" s={40} cor="#fff" /> : null}
	</Svg>
);

// ── Penicilina: placa de Petri
const Petri: React.FC<P> = ({w, h, p}) => {
	const pontos = Array.from({length: 70}).map((_, i) => ({x: 450 + Math.cos(i * 2.39) * (40 + (i * 37) % 290), y: 450 + Math.sin(i * 2.39) * (40 + (i * 37) % 290)}));
	return (
		<Svg w={w} h={h} vb={V}>
			<circle cx={450} cy={450} r={360} {...L} fill="rgba(255,255,255,0.04)" />
			<circle cx={450} cy={450} r={340} stroke="#444" strokeWidth={3} fill="none" />
			{pontos.map((pt, i) => {
				const d = Math.hypot(pt.x - 330, pt.y - 360);
				const morto = p > 0.8 && d < 200;
				return <circle key={i} cx={pt.x} cy={pt.y} r={12} fill={morto ? 'none' : '#e6e6e6'} stroke={morto ? '#444' : 'none'} strokeWidth={2} />;
			})}
			{p > 0.3 ? <circle cx={330} cy={360} r={90} fill={VERMELHO} opacity={0.85} style={{filter: 'drop-shadow(0 0 20px rgba(229,57,53,0.7))'}} /> : null}
			{p > 0.8 ? <circle cx={330} cy={360} r={200} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="12 10" /> : null}
			<Rotulo x={450} y={870} txt={p > 0.8 ? 'zona sem bactérias' : p > 0.3 ? 'mofo' : 'bactérias'} s={40} cor={p > 0.3 ? '#ff8a80' : '#ccc'} />
		</Svg>
	);
};

// ── Cócegas
const Previsao: React.FC<P> = ({w, h, p}) => {
	const atraso = p > 0.8 ? 60 : 0;
	const onda = (dx: number) => Array.from({length: 60}).map((_, k) => `${k ? 'L' : 'M'} ${100 + k * 12 + dx} ${Math.sin(k * 0.35) * 70}`).join(' ');
	return (
		<Svg w={w} h={h} vb={V}>
			<g transform="translate(0 300)">
				<path d={onda(0)} stroke="#888" strokeWidth={6} fill="none" strokeDasharray="14 10" />
			</g>
			<g transform="translate(0 600)">
				<path d={onda(atraso)} stroke={atraso ? VERMELHO : '#fff'} strokeWidth={7} fill="none" />
			</g>
			<Rotulo x={100} y={190} txt="previsão do cérebro" s={36} anchor="start" cor="#aaa" />
			<Rotulo x={100} y={490} txt="toque real" s={36} anchor="start" cor={atraso ? '#ff8a80' : '#fff'} />
			<Rotulo x={450} y={820} txt={atraso ? 'não bateu → cócegas' : 'bateu → cancela'} s={44} cor={atraso ? VERMELHO : '#fff'} />
		</Svg>
	);
};

const Cerebelo: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<path d="M 180 520 C 120 300 300 140 480 150 C 680 160 790 300 760 450 C 740 540 680 560 640 560 L 360 600 C 260 610 200 590 180 520 Z" {...L} fill="rgba(255,255,255,0.05)" />
		<path d="M 300 300 q 60 -40 120 0 M 420 240 q 60 -30 120 10 M 520 330 q 60 -20 110 20 M 280 420 q 80 -30 160 10" stroke="#777" strokeWidth={4} fill="none" />
		<ellipse cx={640} cy={600} rx={120} ry={75} fill={VERMELHO} style={{filter: 'drop-shadow(0 0 20px rgba(229,57,53,0.7))'}} />
		<path d="M 560 560 v 40 M 600 545 v 100 M 640 540 v 120 M 680 545 v 110 M 720 560 v 70" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
		<path d="M 470 600 L 470 820" stroke="#fff" strokeWidth={30} strokeLinecap="round" opacity={0.6} />
		<Rotulo x={640} y={740} txt="cerebelo" s={44} cor="#fff" />
	</Svg>
);

const Robo: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<Ico x={200} y={420} s={200} g="hand" />
		<Seta x1={330} y1={420} x2={480} y2={420} cor="#aaa" />
		<Ico x={600} y={420} s={200} g="bot" />
		<path d="M 690 560 C 700 700 520 760 300 700" stroke="#fff" strokeWidth={5} fill="none" strokeDasharray="14 12" />
		<Rotulo x={300} y={800} txt="você mexe → robô toca você" s={38} />
	</Svg>
);

// ── Pompeia
const Vulcao: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<path d="M 60 800 L 330 360 L 420 380 L 480 360 L 840 800" {...L} fill="rgba(255,255,255,0.04)" />
		<line x1={20} y1={800} x2={880} y2={800} stroke={CINZA} strokeWidth={4} />
		{[0, 1, 2, 3].map((i) => <rect key={i} x={640 + i * 50} y={750 - (i % 2) * 20} width={36} height={50 + (i % 2) * 20} fill="#ddd" />)}
		<Rotulo x={720} y={850} txt="Pompeia" s={32} />
		{p > 0.3 ? (
			<g>
				{Array.from({length: 7}).map((_, i) => <circle key={i} cx={400 + Math.cos(i) * 120 * p} cy={260 - i * 25 * p} r={40 + i * 12} fill="#bbb" opacity={0.35} />)}
				{Array.from({length: 10}).map((_, i) => <circle key={`p${i}`} cx={520 + i * 30} cy={420 + ((i * 53) % 200)} r={6} fill="#fff" />)}
			</g>
		) : null}
		{p > 0.9 ? <path d="M 480 380 C 560 520 640 640 900 700 L 900 800 L 520 800 C 520 640 460 520 480 380 Z" fill="rgba(229,57,53,0.55)" style={{filter: 'blur(6px)'}} /> : null}
	</Svg>
);

const CamadasCinza: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<line x1={60} y1={180} x2={840} y2={180} stroke="#fff" strokeWidth={4} />
		<rect x={60} y={180} width={780} height={520} fill="rgba(255,255,255,0.08)" />
		{Array.from({length: 12}).map((_, i) => <line key={i} x1={60} y1={220 + i * 40} x2={840} y2={220 + i * 40} stroke="#555" strokeWidth={2} />)}
		{[0, 1, 2].map((i) => <rect key={i} x={200 + i * 200} y={700} width={110} height={90} fill="#ddd" />)}
		<line x1={860} y1={180} x2={860} y2={700} stroke={VERMELHO} strokeWidth={6} />
		<Rotulo x={760} y={140} txt="6 metros" s={48} cor={VERMELHO} />
		<Rotulo x={450} y={850} txt="a cidade embaixo" s={36} />
	</Svg>
);

const Molde: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<rect x={80} y={200} width={740} height={500} rx={20} fill="#3a3a3a" />
		<path d="M 220 520 C 260 430 360 420 420 450 C 480 470 560 440 620 470 C 680 500 700 560 640 580 C 520 610 330 600 240 580 Z" fill={p > 0.5 ? '#f0f0f0' : '#0a0a0a'} stroke="#777" strokeWidth={3} />
		<circle cx={200} cy={500} r={42} fill={p > 0.5 ? '#f0f0f0' : '#0a0a0a'} stroke="#777" strokeWidth={3} />
		<Rotulo x={450} y={790} txt={p > 0.5 ? 'gesso no lugar do corpo' : 'buraco na cinza'} s={40} cor="#fff" />
	</Svg>
);

// ── Avião: camadas da atmosfera
const Altitude: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<line x1={140} y1={60} x2={140} y2={840} stroke="#666" strokeWidth={4} />
		{[0, 3, 6, 9, 12].map((km) => (
			<g key={km}>
				<line x1={125} y1={840 - km * 62} x2={155} y2={840 - km * 62} stroke="#888" strokeWidth={4} />
				<Rotulo x={110} y={852 - km * 62} txt={`${km} km`} s={30} anchor="end" cor="#999" />
			</g>
		))}
		<path d={`M 200 840 L 470 ${840 - 8.85 * 62} L 720 840`} {...L} fill="rgba(255,255,255,0.05)" />
		<Rotulo x={470} y={840 - 8.85 * 62 - 24} txt="Everest 8,8 km" s={30} cor="#bbb" />
		{[[300, 720], [560, 650], [760, 700]].map(([x, y], i) => (
			<G key={i} x={x} y={y} s={110} g="cloud" cor={p < 0.7 ? '#fff' : '#777'} />
		))}
		<line x1={150} y1={840 - 11 * 62} x2={860} y2={840 - 11 * 62} stroke={VERMELHO} strokeWidth={4} strokeDasharray="14 12" />
		<G x={700} y={840 - 11 * 62 - 10} s={110} g="plane" />
		<Rotulo x={560} y={840 - 11 * 62 - 30} txt="avião: ~11 km" s={36} cor="#fff" />
	</Svg>
);

// ── Tomada
const TomadaCorte: React.FC<P> = ({w, h, p}) => (
	<Svg w={w} h={h} vb={V}>
		<path d="M 560 200 L 820 200 L 820 700 L 560 700 L 560 560 L 640 560 L 640 340 L 560 340 Z" {...L} fill="rgba(255,255,255,0.05)" />
		<Rotulo x={700} y={760} txt="tomada funda" s={34} />
		<g transform={`translate(${p * 180} 0)`}>
			<rect x={120} y={330} width={300} height={240} rx={40} fill="#e8e8e8" />
			<rect x={420} y={390} width={110} height={26} rx={10} fill="#bbb" />
			<rect x={420} y={484} width={110} height={26} rx={10} fill="#bbb" />
		</g>
		{p > 0.8 ? <Rotulo x={450} y={150} txt="metal já está escondido" s={40} cor="#fff" /> : <Ico x={300} y={180} s={120} g="hand" />}
	</Svg>
);

const Pinos: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<circle cx={270} cy={420} r={70} fill="#e8e8e8" />
		<circle cx={630} cy={420} r={84} fill={VERMELHO} style={{filter: 'drop-shadow(0 0 20px rgba(229,57,53,0.6))'}} />
		<Rotulo x={270} y={580} txt="4 mm" s={56} cor="#fff" />
		<Rotulo x={630} y={580} txt="4,8 mm" s={56} cor={VERMELHO} />
		<Rotulo x={270} y={640} txt="10 A" s={36} />
		<Rotulo x={630} y={640} txt="20 A" s={36} />
	</Svg>
);

// ── Mona Lisa
const ParedeVazia: React.FC<P> = ({w, h}) => (
	<Svg w={w} h={h} vb={V}>
		<rect x={0} y={0} width={900} height={900} fill="rgba(0,0,0,0.12)" />
		{[[280, 140], [620, 140]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#222" />)}
		<rect x={300} y={200} width={300} height={420} rx={6} fill="none" stroke="#222" strokeWidth={6} strokeDasharray="18 14" />
		{Array.from({length: 7}).map((_, i) => (
			<G key={i} x={150 + i * 100} y={780} s={90} g="pessoa-cheia" cor="#222" />
		))}
	</Svg>
);

registrarDesenhos({
	tun: Tun,
	barras: BarrasControle,
	zona: Zona,
	geladeira: Geladeira,
	ondas: Ondas,
	camadas: Camadas,
	pratoGira: PratoGira,
	intestino: Intestino,
	ciclo: Ciclo,
	fonteFundo: FonteFundo,
	junta: Junta,
	maos: Maos,
	moduloBote: ModuloBote,
	quadradoRedondo: QuadradoRedondo,
	voltaLua: VoltaLua,
	torre: Torre,
	solo: Solo,
	petri: Petri,
	previsao: Previsao,
	cerebelo: Cerebelo,
	robo: Robo,
	vulcao: Vulcao,
	camadasCinza: CamadasCinza,
	molde: Molde,
	altitude: Altitude,
	tomadaCorte: TomadaCorte,
	pinos: Pinos,
	paredeVazia: ParedeVazia,
});

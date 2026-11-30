import React from 'react';
import {VERMELHO} from './Icone3D';
import {DesenhoProps as P, Rotulo, registrarDesenhos} from './Desenhos';

// Ilustrações com volume (gradientes, brilho e sombra), no mesmo acabamento dos ícones 3D.
// Paleta: brancos/cinzas + vermelho. Todas pensadas para viewBox 900×900.
const V = '0 0 900 900';

const Defs: React.FC = () => (
	<defs>
		<linearGradient id="d3-branco" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#ffffff" />
			<stop offset="0.55" stopColor="#e3e3e3" />
			<stop offset="1" stopColor="#a9a9a9" />
		</linearGradient>
		<linearGradient id="d3-cinza" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#5a5a5a" />
			<stop offset="1" stopColor="#262626" />
		</linearGradient>
		<linearGradient id="d3-visor" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#3a3a3a" />
			<stop offset="0.5" stopColor="#0b0b0b" />
			<stop offset="1" stopColor="#1e1e1e" />
		</linearGradient>
		<linearGradient id="d3-osso" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#ffffff" />
			<stop offset="0.5" stopColor="#ececec" />
			<stop offset="1" stopColor="#b5b5b5" />
		</linearGradient>
		<radialGradient id="d3-pele" cx="0.5" cy="0.35" r="0.7">
			<stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
			<stop offset="1" stopColor="#ffffff" stopOpacity="0.05" />
		</radialGradient>
		<radialGradient id="d3-vermelho" cx="0.4" cy="0.35" r="0.7">
			<stop offset="0" stopColor="#ff8a80" />
			<stop offset="0.6" stopColor={VERMELHO} />
			<stop offset="1" stopColor="#9e1b18" />
		</radialGradient>
		<radialGradient id="d3-disco" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
			<stop offset="0.7" stopColor="#ffffff" stopOpacity="0.95" />
			<stop offset="0.85" stopColor="#d0d0d0" stopOpacity="0.35" />
			<stop offset="1" stopColor="#000" stopOpacity="0" />
		</radialGradient>
		<filter id="d3-sombra" x="-30%" y="-30%" width="160%" height="160%">
			<feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity="0.75" />
		</filter>
		<filter id="d3-brilho" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="14" />
		</filter>
	</defs>
);

// ── Astronauta (corpo inteiro, de frente), desenhado em ~200×330 a partir de (0,0)
const Astronauta: React.FC = () => (
	<g filter="url(#d3-sombra)">
		{/* mochila */}
		<rect x={30} y={78} width={140} height={120} rx={26} fill="url(#d3-cinza)" />
		{/* pernas */}
		<rect x={54} y={210} width={42} height={96} rx={20} fill="url(#d3-branco)" />
		<rect x={104} y={210} width={42} height={96} rx={20} fill="url(#d3-branco)" />
		<rect x={48} y={290} width={52} height={34} rx={14} fill="url(#d3-cinza)" />
		<rect x={100} y={290} width={52} height={34} rx={14} fill="url(#d3-cinza)" />
		{/* braços */}
		<rect x={0} y={108} width={40} height={104} rx={20} fill="url(#d3-branco)" transform="rotate(14 20 110)" />
		<rect x={160} y={108} width={40} height={104} rx={20} fill="url(#d3-branco)" transform="rotate(-14 180 110)" />
		<circle cx={-4} cy={214} r={18} fill="url(#d3-cinza)" />
		<circle cx={204} cy={214} r={18} fill="url(#d3-cinza)" />
		{/* tronco */}
		<rect x={40} y={92} width={120} height={140} rx={40} fill="url(#d3-branco)" />
		<rect x={70} y={130} width={60} height={40} rx={10} fill="#d6d6d6" stroke="#9a9a9a" strokeWidth={3} />
		<circle cx={86} cy={150} r={6} fill={VERMELHO} />
		<circle cx={106} cy={150} r={6} fill="#555" />
		{/* capacete */}
		<circle cx={100} cy={58} r={62} fill="url(#d3-branco)" />
		<ellipse cx={100} cy={62} rx={44} ry={36} fill="url(#d3-visor)" />
		<ellipse cx={84} cy={48} rx={16} ry={8} fill="#fff" opacity={0.55} transform="rotate(-20 84 48)" />
	</g>
);

const Espaguete: React.FC<P> = ({w, h, p, t}) => {
	const est = 1 + 1.2 * Math.min(1, p);
	const base = 0.72;
	const sx = base / Math.sqrt(est);
	const sy = base * est;
	const cx = 450;
	const bnY = 760;
	const topo = 40 + Math.sin(t) * 4;
	return (
		<svg width={w} height={h} viewBox={V} style={{overflow: 'visible'}}>
			<Defs />
			{/* buraco negro embaixo, com disco de luz */}
			<ellipse cx={cx} cy={bnY} rx={300} ry={250} fill="url(#d3-disco)" filter="url(#d3-brilho)" opacity={0.8} />
			<ellipse cx={cx} cy={bnY} rx={300} ry={46} fill="none" stroke="#fff" strokeWidth={9} opacity={0.85} filter="url(#d3-brilho)" />
			<circle cx={cx} cy={bnY} r={105} fill="#000" />
			<path d={`M ${cx - 300} ${bnY} A 300 46 0 0 0 ${cx + 300} ${bnY}`} fill="none" stroke="#fff" strokeWidth={7} />
			{/* rastro: cópias apagadas do corpo, puxadas para baixo */}
			{[1, 2].map((i) => (
				<g key={i} opacity={0.14 / i} transform={`translate(${cx - 100 * sx} ${topo + i * 50}) scale(${sx} ${sy})`}>
					<Astronauta />
				</g>
			))}
			<g transform={`translate(${cx - 100 * sx} ${topo}) scale(${sx} ${sy})`}>
				<Astronauta />
			</g>
			<g stroke="#8a8a8a" strokeWidth={6} strokeLinecap="round" fill="none">
				<path d="M 720 260 V 90 M 702 112 L 720 90 L 738 112" />
			</g>
			<g stroke={VERMELHO} strokeWidth={6} strokeLinecap="round" fill="none">
				<path d="M 720 340 V 540 M 702 518 L 720 540 L 738 518" />
			</g>
			<Rotulo x={720} y={308} txt="esticado" s={34} cor="#cfcfcf" anchor="middle" />
		</svg>
	);
};

// ── Dedo por dentro: pele, dois ossos (falanges), cartilagem, líquido e a bolha
const Osso: React.FC<{x: number; y: number; comp: number; alt: number; cabeca: 'dir' | 'esq'}> = ({x, y, comp, alt, cabeca}) => {
	// osso em pé deitado: haste fina com as pontas mais largas (epífises)
	const r = alt / 2;
	const haste = alt * 0.32;
	const d = [
		`M ${x + r} ${y - r}`,
		`C ${x + r * 1.8} ${y - r} ${x + r * 2} ${y - haste} ${x + r * 2.6} ${y - haste}`,
		`L ${x + comp - r * 2.6} ${y - haste}`,
		`C ${x + comp - r * 2} ${y - haste} ${x + comp - r * 1.8} ${y - r} ${x + comp - r} ${y - r}`,
		`A ${r} ${r} 0 0 1 ${x + comp - r} ${y + r}`,
		`C ${x + comp - r * 1.8} ${y + r} ${x + comp - r * 2} ${y + haste} ${x + comp - r * 2.6} ${y + haste}`,
		`L ${x + r * 2.6} ${y + haste}`,
		`C ${x + r * 2} ${y + haste} ${x + r * 1.8} ${y + r} ${x + r} ${y + r}`,
		`A ${r} ${r} 0 0 1 ${x + r} ${y - r}`,
		'Z',
	].join(' ');
	const cx = cabeca === 'dir' ? x + comp - r : x + r;
	return (
		<g filter="url(#d3-sombra)">
			<path d={d} fill="url(#d3-osso)" stroke="#8f8f8f" strokeWidth={2} />
			{/* cartilagem brilhante na ponta da junta */}
			<path
				d={cabeca === 'dir' ? `M ${cx} ${y - r} A ${r} ${r} 0 0 1 ${cx} ${y + r}` : `M ${cx} ${y + r} A ${r} ${r} 0 0 1 ${cx} ${y - r}`}
				fill="none"
				stroke="#ffffff"
				strokeWidth={10}
				opacity={0.9}
			/>
			<path d={`M ${x + r * 2.6} ${y - haste * 0.55} L ${x + comp - r * 2.6} ${y - haste * 0.55}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
		</g>
	);
};

const Junta: React.FC<P> = ({w, h, p}) => {
	const abre = p >= 0.4 ? 26 : 0;
	const bolha = p >= 0.9;
	return (
		<svg width={w} height={h} viewBox={V} style={{overflow: 'visible'}}>
			<Defs />
			{/* pele do dedo (translúcida) */}
			<path
				d="M 20 330 C 200 300 330 318 430 330 C 520 318 640 304 760 330 C 850 350 880 420 880 450 C 880 480 850 550 760 570 C 640 596 520 582 430 570 C 330 582 200 600 20 570 Z"
				fill="url(#d3-pele)"
				stroke="#ffffff"
				strokeOpacity={0.35}
				strokeWidth={4}
			/>
			{/* unha */}
			<path d="M 770 352 C 830 360 860 410 862 450 L 790 450 C 790 410 784 380 770 352 Z" fill="#ffffff" opacity={0.18} />
			{/* cápsula da junta com líquido */}
			<ellipse cx={450 + abre / 2} cy={450} rx={92 + abre} ry={92} fill="rgba(255,255,255,0.10)" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={4} strokeDasharray="10 8" />
			<Osso x={30} y={450} comp={440} alt={118} cabeca="dir" />
			<g transform={`translate(${abre} 0)`}>
				<Osso x={444} y={450} comp={340} alt={110} cabeca="esq" />
			</g>
			{bolha ? (
				<g>
					<circle cx={457 + abre / 2} cy={450} r={46} fill="url(#d3-vermelho)" opacity={0.25} filter="url(#d3-brilho)" />
					<circle cx={457 + abre / 2} cy={450} r={24} fill="url(#d3-vermelho)" stroke="#fff" strokeWidth={3} />
					<circle cx={449 + abre / 2} cy={441} r={6} fill="#fff" opacity={0.8} />
				</g>
			) : null}
			{abre ? (
				<g stroke="#9a9a9a" strokeWidth={6} strokeLinecap="round" fill="none">
					<path d="M 300 680 H 160 M 182 662 L 160 680 L 182 698" />
					<path d="M 620 680 H 760 M 738 662 L 760 680 L 738 698" />
				</g>
			) : null}
			<Rotulo x={230} y={290} txt="osso" s={36} cor="#cfcfcf" />
			<Rotulo x={640} y={290} txt="osso" s={36} cor="#cfcfcf" />
			<Rotulo x={455} y={230} txt={bolha ? 'bolha de gás' : 'líquido da junta'} s={42} cor={bolha ? '#ff8a80' : '#ffffff'} />
			<line x1={455} y1={246} x2={455} y2={bolha ? 410 : 360} stroke={bolha ? VERMELHO : '#fff'} strokeWidth={3} strokeDasharray="6 6" />
		</svg>
	);
};

// ── Tardígrado: ativo (corpo gordinho, 8 patas com garras) ou "tun" (bolinha seca)
const Tun: React.FC<P> = ({w, h, p}) => {
	const k = Math.min(1, Math.max(0, p));
	const seg = 4;
	return (
		<svg width={w} height={h} viewBox={V} style={{overflow: 'visible'}}>
			<Defs />
			{k < 0.5 ? (
				<g filter="url(#d3-sombra)">
					{/* patas */}
					{Array.from({length: seg}).map((_, i) => {
						const x = 230 + i * 140;
						return (
							<g key={i}>
								<path d={`M ${x} 520 q -6 70 -2 110`} stroke="url(#d3-branco)" strokeWidth={46} strokeLinecap="round" fill="none" />
								{[-14, 0, 14].map((dx) => (
									<path key={dx} d={`M ${x - 2 + dx} 640 q ${dx * 0.6} 18 ${dx * 1.2} 26`} stroke="#d0d0d0" strokeWidth={5} strokeLinecap="round" fill="none" />
								))}
							</g>
						);
					})}
					{/* corpo segmentado */}
					<path d="M 140 450 C 140 300 300 250 460 260 C 640 268 790 320 790 450 C 790 560 640 590 460 590 C 290 590 140 570 140 450 Z" fill="url(#d3-branco)" />
					{[300, 420, 540, 660].map((x) => (
						<path key={x} d={`M ${x} 280 C ${x + 20} 380 ${x + 20} 500 ${x} 585`} stroke="#9e9e9e" strokeWidth={4} fill="none" opacity={0.7} />
					))}
					{/* cabeça e boca */}
					<circle cx={170} cy={440} r={8} fill="#222" />
					<ellipse cx={130} cy={470} rx={18} ry={14} fill="#bdbdbd" />
					<path d="M 260 300 C 360 270 520 268 640 300" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.75} fill="none" />
				</g>
			) : (
				<g filter="url(#d3-sombra)">
					<path d="M 260 470 C 260 360 360 330 450 330 C 560 330 650 370 650 470 C 650 560 560 590 450 590 C 350 590 260 560 260 470 Z" fill="url(#d3-osso)" />
					{[340, 410, 480, 550].map((x) => (
						<path key={x} d={`M ${x} 345 C ${x + 14} 420 ${x + 14} 520 ${x} 580`} stroke="#8f8f8f" strokeWidth={5} fill="none" />
					))}
					<path d="M 320 380 C 380 352 480 350 560 372" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} fill="none" />
				</g>
			)}
			<Rotulo x={450} y={180} txt={k >= 0.5 ? 'tun: quase sem água' : 'tardígrado ativo'} s={44} cor={k >= 0.5 ? '#ff8a80' : '#ffffff'} />
			<Rotulo x={450} y={760} txt={k >= 0.5 ? '−97% de água' : '+ uma gota d’água'} s={50} cor="#fff" />
		</svg>
	);
};

// ── Primeiro micro-ondas (1947) ao lado de uma pessoa, para dar escala
const Pessoa: React.FC<{x: number; y: number; alt: number}> = ({x, y, alt}) => {
	const k = alt / 600;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`} filter="url(#d3-sombra)">
			<circle cx={0} cy={-540} r={52} fill="url(#d3-branco)" />
			<path d="M -80 -470 C -80 -480 80 -480 80 -470 L 92 -250 C 92 -236 70 -232 64 -246 L 54 -380 L 54 0 L 10 0 L 6 -230 L -6 -230 L -10 0 L -54 0 L -54 -380 L -64 -246 C -70 -232 -92 -236 -92 -250 Z" fill="url(#d3-branco)" />
		</g>
	);
};

const Geladeira: React.FC<P> = ({w, h}) => (
	<svg width={w} height={h} viewBox={V} style={{overflow: 'visible'}}>
		<Defs />
		<line x1={60} y1={830} x2={840} y2={830} stroke="#4a4a4a" strokeWidth={4} />
		<g filter="url(#d3-sombra)">
			<rect x={200} y={150} width={300} height={680} rx={22} fill="url(#d3-branco)" />
			<rect x={228} y={190} width={244} height={190} rx={12} fill="url(#d3-visor)" />
			<ellipse cx={300} cy={230} rx={44} ry={14} fill="#fff" opacity={0.35} />
			<rect x={228} y={410} width={244} height={70} rx={10} fill="#d0d0d0" stroke="#9e9e9e" strokeWidth={3} />
			{[0, 1, 2, 3].map((i) => (
				<circle key={i} cx={262 + i * 58} cy={445} r={15} fill={i === 3 ? VERMELHO : '#555'} />
			))}
			{Array.from({length: 7}).map((_, i) => (
				<line key={i} x1={240} y1={530 + i * 34} x2={460} y2={530 + i * 34} stroke="#9e9e9e" strokeWidth={4} />
			))}
		</g>
		<Pessoa x={680} y={830} alt={590} />
		<g stroke="#8a8a8a" strokeWidth={4}>
			<line x1={150} y1={150} x2={150} y2={830} />
			<line x1={135} y1={150} x2={165} y2={150} />
			<line x1={135} y1={830} x2={165} y2={830} />
		</g>
		<Rotulo x={130} y={500} txt="1,8 m" s={38} anchor="end" cor="#ffffff" />
		<Rotulo x={350} y={110} txt="340 kg" s={60} cor="#ffffff" />
	</svg>
);

// ── Apollo 13: nave danificada (módulo de comando + serviço) e o módulo lunar como bote
const ModuloBote: React.FC<P> = ({w, h}) => (
	<svg width={w} height={h} viewBox={V} style={{overflow: 'visible'}}>
		<Defs />
		<g filter="url(#d3-sombra)">
			{/* módulo de comando (cone) */}
			<path d="M 60 450 L 190 360 L 190 540 Z" fill="url(#d3-branco)" />
			{/* módulo de serviço (cilindro) com o rombo */}
			<rect x={190} y={360} width={250} height={180} rx={10} fill="url(#d3-branco)" />
			{[240, 300, 360].map((x) => (
				<line key={x} x1={x} y1={362} x2={x} y2={538} stroke="#9e9e9e" strokeWidth={3} />
			))}
			<path d="M 280 362 L 330 362 L 352 410 L 318 470 L 268 430 Z" fill="#111" stroke={VERMELHO} strokeWidth={5} />
			<path d="M 440 400 L 490 380 L 490 520 L 440 500 Z" fill="url(#d3-cinza)" />
			{/* módulo lunar acoplado */}
			<rect x={510} y={390} width={56} height={120} rx={8} fill="url(#d3-cinza)" />
			<path d="M 566 360 L 730 340 L 790 400 L 790 500 L 730 560 L 566 540 Z" fill="url(#d3-branco)" />
			<rect x={600} y={400} width={60} height={48} rx={8} fill="url(#d3-visor)" />
			{[[600, 560, 560, 650], [740, 560, 800, 650], [700, 560, 700, 660]].map(([x1, y1, x2, y2], i) => (
				<g key={i}>
					<line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#cfcfcf" strokeWidth={8} strokeLinecap="round" />
					<ellipse cx={x2} cy={y2 + 6} rx={26} ry={8} fill="#cfcfcf" />
				</g>
			))}
		</g>
		<circle cx={310} cy={420} r={60} fill={VERMELHO} opacity={0.25} filter="url(#d3-brilho)" />
		<Rotulo x={260} y={650} txt="nave danificada" s={36} cor="#ff8a80" />
		<Rotulo x={690} y={740} txt="módulo lunar" s={38} cor="#ffffff" />
		<Rotulo x={690} y={784} txt="= bote salva-vidas" s={32} cor="#bdbdbd" />
	</svg>
);

registrarDesenhos({espaguete: Espaguete, junta: Junta, tun: Tun, geladeira: Geladeira, moduloBote: ModuloBote});

// Animações "de edição" para o estilo documentário: textos cinéticos, datas, carimbos,
// linha do tempo, contadores, lower thirds, grão de filme. Tudo branco/vermelho, um de cada vez.
import React from 'react';
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTE, VERMELHO } from './base';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Grão de filme + leve oscilação de luz (dá textura de documentário). */
export const Grao: React.FC = () => {
  const frame = useCurrentFrame();
  const sx = Math.floor(random(`g${frame}`) * 200);
  const sy = Math.floor(random(`h${frame}`) * 200);
  const luz = 0.04 + random(`l${Math.floor(frame / 2)}`) * 0.03;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.11, mixBlendMode: 'overlay' }}>
        <filter id="grao">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 30} />
        </filter>
        <rect x={-sx} y={-sy} width="120%" height="120%" filter="url(#grao)" />
      </svg>
      <AbsoluteFill style={{ background: `rgba(255,255,255,${luz})`, mixBlendMode: 'overlay' }} />
    </AbsoluteFill>
  );
};

/** Faixa escura que cobre a imagem (para o texto grande ler bem). */
export const Escurecer: React.FC<{ ate?: number; de?: number; inicio?: number }> = ({ ate = 0.55, inicio = 0 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [inicio, inicio + 10], [0, ate], clamp);
  return <AbsoluteFill style={{ background: '#000', opacity: o }} />;
};

/** Texto que entra palavra por palavra subindo de uma máscara. */
export const TextoCinetico: React.FC<{
  texto: string;
  inicio?: number;
  tamanho?: number;
  vermelhas?: string[];
  peso?: number;
  y?: number; // % da altura
  intervalo?: number;
  espacamento?: number;
}> = ({ texto, inicio = 0, tamanho = 120, vermelhas = [], peso = 900, y = 42, intervalo = 4, espacamento = -2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: 'absolute',
        left: '8%',
        right: '8%',
        top: `${y}%`,
        transform: 'translateY(-50%)',
        textAlign: 'center',
        fontFamily: FONTE,
        fontWeight: peso,
        fontSize: tamanho,
        lineHeight: 1.05,
        letterSpacing: espacamento,
        textTransform: 'uppercase',
      }}
    >
      {texto.split(' ').map((p, i) => {
        const s = spring({ frame: frame - inicio - i * intervalo, fps, config: { damping: 16, stiffness: 140 } });
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: tamanho * 0.25 }}>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - s) * 110}%)`,
                color: vermelhas.includes(p) ? VERMELHO : '#fff',
                textShadow: '0 10px 40px rgba(0,0,0,0.6)',
              }}
            >
              {p}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/** Ano grande que conta de `de` até `para`, com uma linha vermelha que se desenha embaixo. */
export const AnoContando: React.FC<{ de: number; para: number; inicio?: number; fim?: number; rotulo?: string; y?: number }> = ({
  de,
  para,
  inicio = 4,
  fim = 40,
  rotulo,
  y = 40,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const v = Math.round(interpolate(frame, [inicio, fim], [de, para], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const linha = interpolate(frame, [inicio, fim], [0, 1], clamp);
  const entra = interpolate(frame, [0, 8], [0, 1], clamp);
  const t = width > 1500 ? 260 : 220;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: `translateY(-50%) scale(${0.9 + 0.1 * entra})`, opacity: entra, textAlign: 'center', fontFamily: FONTE }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: t * 0.25, fontWeight: 900, fontSize: t, color: '#fff', letterSpacing: -6, fontVariantNumeric: 'tabular-nums', textShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
        <span style={{ opacity: 0.55 }}>{de}</span>
        <span style={{ width: t * 1.1, height: 10, background: 'rgba(255,255,255,0.25)', position: 'relative', borderRadius: 5 }}>
          <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${linha * 100}%`, background: VERMELHO, borderRadius: 5, boxShadow: `0 0 30px ${VERMELHO}` }} />
        </span>
        <span>{v}</span>
      </div>
      {rotulo ? <div style={{ marginTop: 18, fontSize: t * 0.22, fontWeight: 700, letterSpacing: 10, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' }}>{rotulo}</div> : null}
    </div>
  );
};

/** Carimbo vermelho que bate na tela (escala + rotação + tremida). */
export const Carimbo: React.FC<{ texto: string; inicio?: number; tamanho?: number; y?: number; rot?: number }> = ({ texto, inicio = 6, tamanho = 150, y = 42, rot = -8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 9, stiffness: 260, mass: 0.6 } });
  const visivel = frame >= inicio;
  const tremor = visivel ? interpolate(frame - inicio, [0, 6], [14, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ transform: `translate(${Math.sin(frame * 3) * tremor}px, ${Math.cos(frame * 2.3) * tremor}px)` }}>
      {visivel ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: `${y}%`,
            transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${2.2 - 1.2 * s})`,
            opacity: Math.min(1, s * 1.6),
            padding: `${tamanho * 0.12}px ${tamanho * 0.35}px`,
            border: `${tamanho * 0.07}px solid ${VERMELHO}`,
            borderRadius: tamanho * 0.12,
            color: VERMELHO,
            fontFamily: FONTE,
            fontWeight: 900,
            fontSize: tamanho,
            letterSpacing: tamanho * 0.06,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            background: 'rgba(0,0,0,0.35)',
            boxShadow: `0 0 60px rgba(229,57,53,0.35)`,
          }}
        >
          {texto}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Lower third: tarja com local/data deslizando da esquerda. */
export const LowerThird: React.FC<{ titulo: string; sub?: string; inicio?: number }> = ({ titulo, sub, inicio = 4 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const p = interpolate(frame, [inicio, inicio + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const h = width > height;
  return (
    <div style={{ position: 'absolute', left: h ? 90 : 60, top: h ? 90 : 220, fontFamily: FONTE, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'stretch', transform: `translateX(${(p - 1) * 110}%)` }}>
        <div style={{ width: 10, background: VERMELHO }} />
        <div style={{ background: 'rgba(0,0,0,0.72)', padding: '16px 28px' }}>
          <div style={{ color: '#fff', fontWeight: 800, fontSize: h ? 40 : 44, letterSpacing: 3, textTransform: 'uppercase' }}>{titulo}</div>
          {sub ? <div style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600, fontSize: h ? 26 : 30, marginTop: 4, letterSpacing: 2, textTransform: 'uppercase' }}>{sub}</div> : null}
        </div>
      </div>
    </div>
  );
};

/** Cartão de capítulo: "PARTE 1" pequeno + título grande, com linha vermelha. */
export const Capitulo: React.FC<{ numero: string; titulo: string }> = ({ numero, titulo }) => {
  const frame = useCurrentFrame();
  const linha = interpolate(frame, [4, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONTE }}>
      <div style={{ color: VERMELHO, fontWeight: 800, fontSize: 40, letterSpacing: 14, opacity: interpolate(frame, [0, 8], [0, 1], clamp) }}>{numero}</div>
      <div style={{ width: 520 * linha, height: 4, background: VERMELHO, margin: '22px 0 26px' }} />
      <TextoCinetico texto={titulo} inicio={8} tamanho={130} y={58} />
    </AbsoluteFill>
  );
};

/** Número grande contando (formato pt-BR) + rótulo. */
export const NumeroGrande: React.FC<{
  para: number;
  de?: number;
  inicio?: number;
  fim?: number;
  casas?: number;
  prefixo?: string;
  sufixo?: string;
  rotulo?: string;
  cor?: string;
  y?: number;
}> = ({ para, de = 0, inicio = 4, fim = 36, casas = 0, prefixo = '', sufixo = '', rotulo, cor = VERMELHO, y = 40 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const v = interpolate(frame, [inicio, fim], [de, para], { ...clamp, easing: Easing.out(Easing.cubic) });
  const txt = v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const t = width > 1500 ? 230 : 190;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: FONTE }}>
      <div style={{ fontWeight: 900, fontSize: t, color: cor, letterSpacing: -6, fontVariantNumeric: 'tabular-nums', textShadow: `0 0 80px ${cor === VERMELHO ? 'rgba(229,57,53,0.5)' : 'rgba(0,0,0,0.5)'}` }}>
        {prefixo}
        {txt}
        <span style={{ fontSize: t * 0.45, marginLeft: 16, color: '#fff' }}>{sufixo}</span>
      </div>
      {rotulo ? <div style={{ marginTop: 6, fontSize: t * 0.2, fontWeight: 700, letterSpacing: 8, color: '#fff', textTransform: 'uppercase', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>{rotulo}</div> : null}
    </div>
  );
};

export type ItemLinha = { data: string; texto: string };

/** Linha do tempo horizontal: os itens até `ate` acendem em vermelho; o último entra animado. */
export const LinhaDoTempo: React.FC<{ itens: ItemLinha[]; ate: number; y?: number }> = ({ itens, ate, y = 40 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const larg = width * 0.84;
  const passo = larg / 4; // ~5 datas visíveis; a linha desliza
  // a "câmera" da linha desliza para manter o item atual perto do centro
  const alvo = ate * passo - larg * 0.5;
  const desloc = interpolate(frame, [0, 14], [(ate - 1) * passo - larg * 0.5, alvo], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const novo = interpolate(frame, [4, 16], [0, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: width * 0.08, width: larg, top: `${y}%`, fontFamily: FONTE }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 4, background: 'rgba(255,255,255,0.25)' }} />
      <div style={{ position: 'absolute', left: 0, top: 0, height: 4, width: Math.max(0, Math.min(larg, (ate - 1 + novo) * passo - desloc)), background: VERMELHO, boxShadow: `0 0 20px ${VERMELHO}` }} />
      {itens.map((it, i) => {
        const x = i * passo - desloc;
        if (x < -passo * 0.6 || x > larg + passo * 0.6) return null;
        const aceso = i < ate || (i === ate && novo > 0.5);
        const atual = i === ate;
        const s = atual ? novo : 1;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 0, transform: 'translateX(-50%)', textAlign: 'center', width: passo * 0.95, opacity: i > ate ? 0.35 : 1 }}>
            <div style={{ width: atual ? 30 : 20, height: atual ? 30 : 20, borderRadius: '50%', margin: `${atual ? -13 : -8}px auto 0`, background: aceso ? VERMELHO : '#555', boxShadow: aceso ? `0 0 24px ${VERMELHO}` : undefined, transform: `scale(${0.4 + 0.6 * s})` }} />
            <div style={{ marginTop: 22, color: aceso ? VERMELHO : '#bbb', fontWeight: 800, fontSize: atual ? 34 : 26, letterSpacing: 2 }}>{it.data}</div>
            <div style={{ marginTop: 8, color: '#fff', fontWeight: atual ? 800 : 600, fontSize: atual ? 40 : 26, lineHeight: 1.15, opacity: atual ? s : 0.75, transform: `translateY(${(1 - s) * 20}px)`, textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>{it.texto}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Lista de palavras que vão sendo riscadas em vermelho, uma por uma. */
export const ListaRiscada: React.FC<{ palavras: string[]; inicio?: number; intervalo?: number; y?: number }> = ({ palavras, inicio = 4, intervalo = 9, y = 40 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const t = width > 1500 ? 84 : 70;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: 'translateY(-50%)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `10px ${t * 0.5}px`, padding: '0 8%', fontFamily: FONTE }}>
      {palavras.map((p, i) => {
        const a = interpolate(frame, [inicio + i * intervalo, inicio + i * intervalo + 6], [0, 1], clamp);
        const r = interpolate(frame, [inicio + i * intervalo + 6, inicio + i * intervalo + 12], [0, 1], clamp);
        return (
          <span key={i} style={{ position: 'relative', fontWeight: 900, fontSize: t, color: r > 0.9 ? 'rgba(255,255,255,0.45)' : '#fff', opacity: a, transform: `translateY(${(1 - a) * 30}px)`, textTransform: 'uppercase', display: 'inline-block' }}>
            {p}
            <span style={{ position: 'absolute', left: -6, top: '52%', height: t * 0.12, width: `${r * 108}%`, background: VERMELHO, borderRadius: 6 }} />
          </span>
        );
      })}
    </div>
  );
};

/** Onda de voz que vai achatando até virar uma linha (para "proibir a voz"). */
export const OndaSilenciada: React.FC<{ inicio?: number; fim?: number; y?: number }> = ({ inicio = 0, fim = 40, y = 40 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const amp = interpolate(frame, [inicio, fim], [1, 0.02], { ...clamp, easing: Easing.in(Easing.cubic) });
  const n = 64;
  const w = width * 0.7;
  const barras = Array.from({ length: n }, (_, i) => {
    const base = Math.abs(Math.sin(i * 0.7 + frame * 0.35) * Math.cos(i * 0.23 + frame * 0.12));
    return 12 + base * 220 * amp;
  });
  const cor = amp < 0.2 ? VERMELHO : '#fff';
  return (
    <div style={{ position: 'absolute', left: (width - w) / 2, width: w, top: `${y}%`, transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 260 }}>
      {barras.map((h, i) => (
        <div key={i} style={{ width: (w / n) * 0.55, height: h, background: cor, borderRadius: 6, boxShadow: amp < 0.2 ? `0 0 16px ${VERMELHO}` : undefined }} />
      ))}
    </div>
  );
};

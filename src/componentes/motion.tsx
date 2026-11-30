// Edição MINIMALISTA (pedido do dono, 30/11/2026): só preto e branco nos textos/gráficos,
// tipografia fina, linhas de 1–2 px, movimentos suaves (desfoque → foco, máscaras, linhas que se desenham).
// Nada de vermelho, brilho, carimbo, grão ou caixas pesadas.
import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTE } from './base';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const suave = Easing.bezier(0.22, 1, 0.36, 1);
const sombra = '0 2px 24px rgba(0,0,0,0.45)';

/** 0→1 suave entre dois frames. */
const useP = (de: number, dur: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [de, de + dur], [0, 1], { ...clamp, easing: suave });
};

/** Mantido por compatibilidade: no minimalista não há grão. */
export const Grao: React.FC = () => null;

/** Escurece a imagem de leve. */
export const Escurecer: React.FC<{ ate?: number; inicio?: number }> = ({ ate = 0.45, inicio = 0 }) => {
  const p = useP(inicio, 12);
  return <AbsoluteFill style={{ background: '#000', opacity: p * ate }} />;
};

/** Frase que aparece palavra por palavra, saindo do desfoque (fina, sem caixa alta). */
export const TextoCinetico: React.FC<{
  texto: string;
  inicio?: number;
  tamanho?: number;
  y?: number;
  intervalo?: number;
  peso?: number;
  /** palavras em peso maior (destaque sem cor) */
  fortes?: string[];
  /** compatibilidade: tratadas como `fortes` */
  vermelhas?: string[];
  espacamento?: number;
}> = ({ texto, inicio = 0, tamanho = 96, y = 44, intervalo = 3, peso = 300, fortes = [], vermelhas = [], espacamento = -1 }) => {
  const frame = useCurrentFrame();
  const fortesTodos = [...fortes, ...vermelhas];
  return (
    <div style={{ position: 'absolute', left: '10%', right: '10%', top: `${y}%`, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: FONTE, fontSize: tamanho, lineHeight: 1.12, letterSpacing: espacamento, color: '#fff', textShadow: sombra }}>
      {texto.split(' ').map((p, i) => {
        const k = interpolate(frame, [inicio + i * intervalo, inicio + i * intervalo + 14], [0, 1], { ...clamp, easing: suave });
        return (
          <span key={i} style={{ display: 'inline-block', marginRight: tamanho * 0.26, opacity: k, filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 14}px)`, fontWeight: fortesTodos.includes(p) ? 600 : peso }}>
            {p}
          </span>
        );
      })}
    </div>
  );
};

/** Dois anos ligados por uma linha fina que se desenha; o segundo rola até o valor. */
export const AnoContando: React.FC<{ de: number; para: number; inicio?: number; fim?: number; rotulo?: string; y?: number }> = ({ de, para, inicio = 4, fim = 40, rotulo, y = 44 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const v = Math.round(interpolate(frame, [inicio, fim], [de, para], { ...clamp, easing: suave }));
  const linha = useP(inicio, fim - inicio);
  const entra = useP(0, 16);
  const rot = useP(fim - 6, 16);
  const t = width > 1500 ? 170 : 140;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: FONTE, color: '#fff', textShadow: sombra }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: t * 0.35, fontWeight: 200, fontSize: t, letterSpacing: -2, fontVariantNumeric: 'tabular-nums', opacity: entra, filter: `blur(${(1 - entra) * 8}px)` }}>
        <span style={{ opacity: 0.5 }}>{de}</span>
        <span style={{ width: t * 1.2, height: 1.5, background: 'rgba(255,255,255,0.3)', position: 'relative' }}>
          <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${linha * 100}%`, background: '#fff' }} />
        </span>
        <span>{v}</span>
      </div>
      {rotulo ? <div style={{ marginTop: 26, fontSize: t * 0.15, fontWeight: 400, letterSpacing: 8, textTransform: 'uppercase', opacity: rot * 0.85 }}>{rotulo}</div> : null}
    </div>
  );
};

/** Palavra de impacto: entra fina e espaçada e as letras se aproximam (sem linha embaixo — pedido do dono). */
export const Carimbo: React.FC<{ texto: string; inicio?: number; tamanho?: number; y?: number; rot?: number }> = ({ texto, inicio = 6, tamanho = 120, y = 44 }) => {
  const p = useP(inicio, 22);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: FONTE, color: '#fff', textShadow: sombra }}>
      <div style={{ display: 'inline-block', fontWeight: 300, fontSize: tamanho * 0.8, letterSpacing: interpolate(p, [0, 1], [tamanho * 0.35, tamanho * 0.06]), textTransform: 'uppercase', opacity: p, filter: `blur(${(1 - p) * 12}px)` }}>
        {texto}
      </div>
    </div>
  );
};

/** Local e data, mínimo: linha fina + duas linhas de texto, no canto. */
export const LowerThird: React.FC<{ titulo: string; sub?: string; inicio?: number }> = ({ titulo, sub, inicio = 4 }) => {
  const { width, height } = useVideoConfig();
  const h = width > height;
  const l = useP(inicio, 18);
  const t1 = useP(inicio + 6, 16);
  const t2 = useP(inicio + 12, 16);
  return (
    <div style={{ position: 'absolute', left: h ? 96 : 64, top: h ? 86 : 200, fontFamily: FONTE, color: '#fff', textShadow: sombra }}>
      <div style={{ width: 64 * l, height: 1.5, background: '#fff', marginBottom: 18 }} />
      <div style={{ fontWeight: 500, fontSize: h ? 30 : 34, letterSpacing: 6, textTransform: 'uppercase', opacity: t1, transform: `translateX(${(1 - t1) * -16}px)` }}>{titulo}</div>
      {sub ? <div style={{ fontWeight: 300, fontSize: h ? 26 : 28, marginTop: 8, letterSpacing: 1, opacity: t2 * 0.85, transform: `translateX(${(1 - t2) * -16}px)` }}>{sub}</div> : null}
    </div>
  );
};

/** Capítulo: número pequeno, linha fina, título fino. Fundo preto. */
export const Capitulo: React.FC<{ numero: string; titulo: string }> = ({ numero, titulo }) => {
  const a = useP(2, 16);
  const l = useP(6, 24);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONTE, color: '#fff' }}>
      <div style={{ fontWeight: 400, fontSize: 26, letterSpacing: 10, opacity: a * 0.7 }}>{numero}</div>
      <div style={{ width: 180 * l, height: 1.5, background: '#fff', margin: '26px 0 30px' }} />
      <div style={{ position: 'relative', width: '100%', height: 140 }}>
        <TextoCinetico texto={titulo} inicio={10} tamanho={84} y={50} peso={200} />
      </div>
    </AbsoluteFill>
  );
};

/** Número grande e fino que rola até o valor (pt-BR) + rótulo pequeno. */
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
}> = ({ para, de = 0, inicio = 4, fim = 36, casas = 0, prefixo = '', sufixo = '', rotulo, y = 44 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const v = interpolate(frame, [inicio, fim], [de, para], { ...clamp, easing: suave });
  const txt = v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const entra = useP(0, 14);
  const rot = useP(fim - 8, 16);
  const t = width > 1500 ? 190 : 160;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: 'translateY(-50%)', textAlign: 'center', fontFamily: FONTE, color: '#fff', textShadow: sombra }}>
      <div style={{ fontWeight: 200, fontSize: t, letterSpacing: -3, fontVariantNumeric: 'tabular-nums', opacity: entra, filter: `blur(${(1 - entra) * 8}px)` }}>
        {prefixo}
        {txt}
        {sufixo ? <span style={{ fontSize: t * 0.32, marginLeft: 18, fontWeight: 300, letterSpacing: 0 }}>{sufixo}</span> : null}
      </div>
      {rotulo ? <div style={{ marginTop: 10, fontSize: t * 0.13, fontWeight: 400, letterSpacing: 7, textTransform: 'uppercase', opacity: rot * 0.85 }}>{rotulo}</div> : null}
    </div>
  );
};

export type ItemLinha = { data: string; texto: string };

/** Linha do tempo fina: datas pequenas, item atual em branco, os outros apagados; desliza suave. */
export const LinhaDoTempo: React.FC<{ itens: ItemLinha[]; ate: number; y?: number }> = ({ itens, ate, y = 44 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const larg = width * 0.84;
  const passo = larg / 4;
  const desloc = interpolate(frame, [0, 20], [(ate - 1) * passo - larg * 0.5, ate * passo - larg * 0.5], { ...clamp, easing: suave });
  const novo = useP(6, 18);
  return (
    <div style={{ position: 'absolute', left: width * 0.08, width: larg, top: `${y}%`, fontFamily: FONTE, color: '#fff', textShadow: sombra }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1, background: 'rgba(255,255,255,0.35)' }} />
      {itens.map((it, i) => {
        const x = i * passo - desloc;
        if (x < -passo * 0.6 || x > larg + passo * 0.6) return null;
        const atual = i === ate;
        const k = atual ? novo : 1;
        const op = i < ate ? 0.45 : i > ate ? 0.2 : 1;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 0, transform: 'translateX(-50%)', textAlign: 'center', width: passo * 0.92, opacity: op }}>
            <div style={{ width: atual ? 11 : 7, height: atual ? 11 : 7, borderRadius: '50%', margin: `${atual ? -5 : -3}px auto 0`, background: atual ? '#fff' : 'transparent', border: '1.5px solid #fff', transform: `scale(${0.3 + 0.7 * k})` }} />
            <div style={{ marginTop: 24, fontWeight: 400, fontSize: 22, letterSpacing: 5 }}>{it.data}</div>
            <div style={{ marginTop: 10, fontWeight: atual ? 400 : 300, fontSize: atual ? 38 : 24, lineHeight: 1.2, opacity: atual ? k : 1, filter: atual ? `blur(${(1 - k) * 8}px)` : undefined }}>{it.texto}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Palavras que aparecem e, uma a uma, recebem um traço fino por cima e esmaecem. */
export const ListaRiscada: React.FC<{ palavras: string[]; inicio?: number; intervalo?: number; y?: number }> = ({ palavras, inicio = 4, intervalo = 9, y = 44 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const t = width > 1500 ? 64 : 56;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, transform: 'translateY(-50%)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `14px ${t * 0.8}px`, padding: '0 10%', fontFamily: FONTE, color: '#fff', textShadow: sombra }}>
      {palavras.map((p, i) => {
        const a = interpolate(frame, [inicio + i * intervalo, inicio + i * intervalo + 12], [0, 1], { ...clamp, easing: suave });
        const r = interpolate(frame, [inicio + i * intervalo + 10, inicio + i * intervalo + 22], [0, 1], { ...clamp, easing: suave });
        return (
          <span key={i} style={{ position: 'relative', fontWeight: 300, fontSize: t, opacity: a * (1 - r * 0.6), filter: `blur(${(1 - a) * 8}px)`, display: 'inline-block' }}>
            {p}
            <span style={{ position: 'absolute', left: -4, top: '55%', height: 1.5, width: `${r * 104}%`, background: '#fff' }} />
          </span>
        );
      })}
    </div>
  );
};

/** Linhas finas de uma onda de voz que vão achatando até ficar uma linha reta. */
export const OndaSilenciada: React.FC<{ inicio?: number; fim?: number; y?: number }> = ({ inicio = 0, fim = 40, y = 44 }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const amp = interpolate(frame, [inicio, fim], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const n = 90;
  const w = width * 0.6;
  return (
    <div style={{ position: 'absolute', left: (width - w) / 2, width: w, top: `${y}%`, transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 200 }}>
      {Array.from({ length: n }, (_, i) => {
        const base = Math.abs(Math.sin(i * 0.5 + frame * 0.3) * Math.cos(i * 0.17 + frame * 0.1));
        return <div key={i} style={{ width: 2, height: 2 + base * 170 * amp, background: '#fff', opacity: 0.9 }} />;
      })}
    </div>
  );
};

/** A imagem "abre" de uma faixa fina no meio para a tela inteira (cortina horizontal). */
export const Abertura: React.FC<{ children: React.ReactNode; inicio?: number; dur?: number }> = ({ children, inicio = 0, dur = 22 }) => {
  const p = useP(inicio, dur);
  const fecho = (1 - p) * 49.5;
  return <AbsoluteFill style={{ clipPath: `inset(${fecho}% 0 ${fecho}% 0)` }}>{children}</AbsoluteFill>;
};

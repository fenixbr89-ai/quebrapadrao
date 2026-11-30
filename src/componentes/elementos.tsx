import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTE, VERMELHO } from './base';
import { Glifo, NomeGlifo } from './glifos';

/** Ícone 3D estilo "app icon": azulejo com volume, brilho no topo e sombra. */
export const Icone3D: React.FC<{
  nome: NomeGlifo;
  variante?: 'branco' | 'vermelho';
  tamanho?: number;
  desfoque?: number;
  rot?: number;
}> = ({ nome, variante = 'branco', tamanho = 220, desfoque = 0, rot = 0 }) => {
  const verm = variante === 'vermelho';
  const r = tamanho * 0.27;
  return (
    <div
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: r,
        position: 'relative',
        transform: `rotate(${rot}deg)`,
        filter: desfoque ? `blur(${desfoque}px)` : undefined,
        background: verm
          ? 'linear-gradient(170deg, #ff6b63 0%, #ec3b36 45%, #b51d1a 100%)'
          : 'linear-gradient(170deg, #ffffff 0%, #ececec 45%, #bdbdbd 100%)',
        boxShadow: [
          `0 ${tamanho * 0.12}px ${tamanho * 0.22}px rgba(0,0,0,0.65)`,
          `0 ${tamanho * 0.03}px ${tamanho * 0.05}px rgba(0,0,0,0.5)`,
          `inset 0 ${-tamanho * 0.05}px ${tamanho * 0.08}px ${verm ? 'rgba(90,0,0,0.55)' : 'rgba(0,0,0,0.28)'}`,
          `inset 0 ${tamanho * 0.025}px ${tamanho * 0.02}px rgba(255,255,255,${verm ? 0.5 : 1})`,
          verm ? `0 0 ${tamanho * 0.35}px rgba(229,57,53,0.35)` : '',
        ]
          .filter(Boolean)
          .join(', '),
      }}
    >
      {/* brilho superior */}
      <div
        style={{
          position: 'absolute',
          left: '8%',
          right: '8%',
          top: '4%',
          height: '42%',
          borderRadius: `${r * 0.9}px ${r * 0.9}px 50% 50%`,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))',
          opacity: verm ? 0.6 : 0.9,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: `drop-shadow(0 ${tamanho * 0.015}px ${tamanho * 0.01}px ${verm ? 'rgba(80,0,0,0.6)' : 'rgba(255,255,255,0.9)'})`,
        }}
      >
        <Glifo
          nome={nome}
          tamanho={tamanho * 0.52}
          cor={verm ? '#fff' : '#1b1b1b'}
          fundo={verm ? '#d32f2f' : '#e6e6e6'}
        />
      </div>
    </div>
  );
};

/** Ícones pequenos desfocados flutuando em volta (profundidade). */
export const Satelites: React.FC<{
  itens: { nome: NomeGlifo; x: number; y: number; tamanho?: number; variante?: 'branco' | 'vermelho'; desfoque?: number }[];
}> = ({ itens }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {itens.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y + Math.sin(frame / 25 + i * 2) * 14,
            transform: `translate(-50%,-50%) translateX(${Math.cos(frame / 31 + i) * 10}px)`,
            opacity: 0.85,
          }}
        >
          <Icone3D nome={s.nome} tamanho={s.tamanho ?? 90} variante={s.variante} desfoque={s.desfoque ?? 5} rot={(i % 2 ? 1 : -1) * 12} />
        </div>
      ))}
    </>
  );
};

/** Foto em moldura arredondada, borda escura grossa, sombra. */
export const FotoMoldura: React.FC<{
  src: string;
  largura: number;
  altura: number;
  pb?: boolean;
  posicao?: string;
  zoom?: number;
}> = ({ src, largura, altura, pb = true, posicao = 'center', zoom = 1 }) => (
  <div
    style={{
      width: largura,
      height: altura,
      borderRadius: 26,
      border: '9px solid #202020',
      boxShadow: '0 40px 80px rgba(0,0,0,0.75), 0 0 0 2px #3a3a3a',
      overflow: 'hidden',
      background: '#111',
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: posicao,
        filter: pb ? 'grayscale(1) contrast(1.12) brightness(1.02)' : undefined,
        transform: `scale(${zoom})`,
      }}
    />
  </div>
);

/** Card de vidro (translúcido, borda clara). */
export const CardVidro: React.FC<{ children: React.ReactNode; largura?: number; style?: React.CSSProperties }> = ({
  children,
  largura = 760,
  style,
}) => (
  <div
    style={{
      width: largura,
      borderRadius: 40,
      padding: '40px 46px',
      background: 'linear-gradient(160deg, rgba(255,255,255,0.13), rgba(255,255,255,0.04))',
      border: '2px solid rgba(255,255,255,0.18)',
      boxShadow: '0 40px 90px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.25)',
      backdropFilter: 'blur(18px)',
      fontFamily: FONTE,
      color: '#fff',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Anéis pulsando atrás do elemento principal. */
export const Aneis: React.FC<{ cor?: string; raio?: number }> = ({ cor = 'rgba(255,255,255,0.18)', raio = 260 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((i) => {
        const p = ((frame + i * 20) % 60) / 60;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: raio * 2 * (0.7 + p * 0.7),
              height: raio * 2 * (0.7 + p * 0.7),
              transform: 'translate(-50%,-50%)',
              borderRadius: '50%',
              border: `3px solid ${cor}`,
              opacity: 1 - p,
            }}
          />
        );
      })}
    </>
  );
};

/** Texto girando em círculo. */
export const TextoCircular: React.FC<{ texto: string; raio: number; cor?: string; tamanho?: number }> = ({
  texto,
  raio,
  cor = 'rgba(255,255,255,0.55)',
  tamanho = 30,
}) => {
  const frame = useCurrentFrame();
  const id = `c${raio}`;
  return (
    <svg
      width={raio * 2 + 80}
      height={raio * 2 + 80}
      style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) rotate(${frame * 0.6}deg)` }}
    >
      <defs>
        <path id={id} d={`M ${raio + 40},${raio + 40} m -${raio},0 a ${raio},${raio} 0 1,1 ${raio * 2},0 a ${raio},${raio} 0 1,1 -${raio * 2},0`} />
      </defs>
      <text fill={cor} fontFamily={FONTE} fontWeight={700} fontSize={tamanho} letterSpacing={8}>
        <textPath href={`#${id}`}>{texto}</textPath>
      </text>
    </svg>
  );
};

/** Número grande que conta de `de` até `para`. */
export const Contador: React.FC<{
  de: number;
  para: number;
  inicio: number;
  fim: number;
  formatar: (n: number) => string;
  cor?: string;
  tamanho?: number;
}> = ({ de, para, inicio, fim, formatar, cor = VERMELHO, tamanho = 210 }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [inicio, fim], [de, para], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: (x) => 1 - Math.pow(1 - x, 3),
  });
  return (
    <div
      style={{
        fontFamily: FONTE,
        fontWeight: 900,
        fontSize: tamanho,
        color: cor,
        letterSpacing: -6,
        textShadow: `0 0 60px ${cor === VERMELHO ? 'rgba(229,57,53,0.45)' : 'rgba(0,0,0,0.5)'}`,
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
      }}
    >
      {formatar(v)}
    </div>
  );
};

/** Grade de ícones de pessoas; `vermelhas` = quantas acendem em vermelho (em ordem, animadas). */
export const GradePessoas: React.FC<{
  colunas: number;
  linhas: number;
  vermelhas: number;
  inicio: number;
  fim: number;
  glifo?: NomeGlifo;
  tamanho?: number;
  corAcesa?: string;
}> = ({ colunas, linhas, vermelhas, inicio, fim, glifo = 'mulher', tamanho = 70, corAcesa = VERMELHO }) => {
  const frame = useCurrentFrame();
  const total = colunas * linhas;
  const acesas = interpolate(frame, [inicio, fim], [0, vermelhas], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${colunas}, ${tamanho}px)`, gap: tamanho * 0.28 }}>
      {Array.from({ length: total }).map((_, i) => {
        const on = i < acesas;
        return (
          <div key={i} style={{ transform: `scale(${on ? 1.05 : 1})` }}>
            <Glifo nome={glifo} tamanho={tamanho} cor={on ? corAcesa : '#3c3c3c'} fundo={on ? '#000' : '#111'} />
          </div>
        );
      })}
    </div>
  );
};

/** Card de aviso (data + frase) no tamanho do conteúdo — não esticado. Dono gostou: "como uma legendazinha". */
export const CardAviso: React.FC<{ icone: NomeGlifo; data: string; texto: string }> = ({ icone, data, texto }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 24,
      padding: '22px 34px 22px 22px',
      borderRadius: 30,
      background: 'linear-gradient(160deg, rgba(34,34,34,0.92), rgba(14,14,14,0.92))',
      border: '1.5px solid rgba(255,255,255,0.16)',
      boxShadow: '0 30px 70px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)',
      backdropFilter: 'blur(14px)',
      fontFamily: FONTE,
      color: '#fff',
      maxWidth: 560,
    }}
  >
    <Icone3D nome={icone} tamanho={96} />
    <div style={{ maxWidth: 400 }}>
      <div style={{ fontSize: 21, fontWeight: 700, letterSpacing: 4, color: '#9a9a9a' }}>{data}</div>
      <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15, marginTop: 4 }}>{texto}</div>
    </div>
  </div>
);

/** Anel que enche até `pct` (0–100) com número no meio. */
export const AnelPct: React.FC<{ pct: number; inicio?: number; fim?: number; centro: string; rotulo: string; tamanho?: number }> = ({ pct, inicio = 4, fim = 34, centro, rotulo, tamanho = 360 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [inicio, fim], [0, pct / 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3) });
  const r = tamanho / 2 - 14;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 60, fontFamily: FONTE }}>
      <div style={{ position: 'relative', width: tamanho, height: tamanho }}>
        <svg width={tamanho} height={tamanho} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={22} />
          <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: tamanho * 0.26 }}>{centro}</div>
      </div>
      <div style={{ color: '#fff', fontWeight: 800, fontSize: 56, maxWidth: 620, lineHeight: 1.1 }}>{rotulo}</div>
    </div>
  );
};

/** Fileira de ícones com nome embaixo, acendendo um por um. */
export const FileiraAcende: React.FC<{ itens: { icone: NomeGlifo; nome: string }[]; passo?: number }> = ({ itens, passo = 8 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', gap: 70, fontFamily: FONTE }}>
      {itens.map((it, i) => {
        const k = interpolate(frame, [i * passo, i * passo + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div key={it.nome} style={{ textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${0.85 + 0.15 * k})` }}>
            <Icone3D nome={it.icone} tamanho={170} />
            <div style={{ marginTop: 28, color: '#fff', fontWeight: 800, fontSize: 36 }}>{it.nome}</div>
          </div>
        );
      })}
    </div>
  );
};

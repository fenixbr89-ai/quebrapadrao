import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTE } from './base';
import { Glifo } from './glifos';

/** Balão "você: <pergunta>" (penúltima cena). */
export const BalaoPergunta: React.FC<{ pergunta: string }> = ({ pergunta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13 } });
  return (
    <div
      style={{
        transform: `scale(${0.7 + 0.3 * s}) translateY(${(1 - s) * 60}px)`,
        opacity: s,
        display: 'flex',
        alignItems: 'center',
        gap: 30,
        width: 860,
        padding: '34px 40px',
        borderRadius: 40,
        background: 'linear-gradient(160deg, #262626, #151515)',
        border: '2px solid #2f2f2f',
        boxShadow: '0 40px 90px rgba(0,0,0,0.7)',
        fontFamily: FONTE,
      }}
    >
      <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'linear-gradient(160deg,#ddd,#888)', flexShrink: 0 }} />
      <div>
        <div style={{ color: '#9a9a9a', fontSize: 30, fontWeight: 600 }}>você</div>
        <div style={{ color: '#fff', fontSize: 44, fontWeight: 800, lineHeight: 1.15 }}>{pergunta}</div>
      </div>
    </div>
  );
};

/** Card final: avatar "?", @quebra.padrao, subtítulo e botão Seguir → Seguindo. */
export const CardSeguir: React.FC<{ trocaEm?: number; antes?: string; depois?: string }> = ({ trocaEm = 28, antes = 'Seguir', depois = 'Seguindo' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  const clique = spring({ frame: frame - trocaEm, fps, config: { damping: 10, stiffness: 200 } });
  const seguindo = frame >= trocaEm;
  return (
    <div
      style={{
        transform: `scale(${0.8 + 0.2 * s})`,
        opacity: s,
        width: 720,
        padding: '70px 60px 60px',
        borderRadius: 48,
        background: 'linear-gradient(170deg, #232323, #0f0f0f)',
        border: '2px solid #2c2c2c',
        boxShadow: '0 50px 110px rgba(0,0,0,0.8)',
        fontFamily: FONTE,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: 230,
          height: 230,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 40% 30%, #2a2a2a, #050505)',
          border: '6px solid #e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        }}
      >
        <Glifo nome="interrogacao" tamanho={140} cor="#d9d9d9" />
      </div>
      <div style={{ color: '#fff', fontWeight: 800, fontSize: 64, marginTop: 40 }}>@quebra.padrao</div>
      <div style={{ color: '#9a9a9a', fontWeight: 500, fontSize: 32, marginTop: 10 }}>Te explicando coisas em 1 minuto</div>
      <div
        style={{
          marginTop: 46,
          width: 520,
          padding: '26px 0',
          borderRadius: 22,
          fontWeight: 800,
          fontSize: 42,
          transform: `scale(${1 - 0.08 * Math.sin(Math.min(1, clique) * Math.PI)})`,
          background: seguindo ? '#2c2c2c' : antes === 'Seguir' ? '#f2f2f2' : '#E53935',
          color: seguindo || antes !== 'Seguir' ? '#fff' : '#111',
          border: seguindo ? '2px solid #444' : '2px solid #fff',
        }}
      >
        {seguindo ? depois : antes}
      </div>
    </div>
  );
};

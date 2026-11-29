import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion';

export const VERMELHO = '#E53935';
export const FONTE = 'Inter, "Inter Display", system-ui, sans-serif';

/** Fundo preto com vinheta radial suave. */
export const Fundo: React.FC<{ claro?: boolean }> = ({ claro }) => (
  <AbsoluteFill
    style={{
      background: claro
        ? 'radial-gradient(ellipse at 50% 40%, #b9b9b9 0%, #8a8a8a 60%, #6b6b6b 100%)'
        : 'radial-gradient(ellipse at 50% 38%, #1c1c1c 0%, #0b0b0b 55%, #000 100%)',
    }}
  />
);

/** Câmera: entrada com zoom+blur (motion blur simulado), deriva/zoom lento contínuo e inclinação 3D. */
export const Camera: React.FC<{
  children: React.ReactNode;
  rotX?: number;
  rotY?: number;
  zoomDe?: number;
  zoomPara?: number;
  deriva?: number;
}> = ({ children, rotX = 0, rotY = 0, zoomDe = 1, zoomPara = 1.06, deriva = 14 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = frame / Math.max(1, durationInFrames);
  const entrada = interpolate(frame, [0, 9], [0, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const zoom = interpolate(p, [0, 1], [zoomDe, zoomPara]) * interpolate(entrada, [0, 1], [0.9, 1]);
  const blur = interpolate(entrada, [0, 1], [14, 0]);
  const rx = rotX * (1 - p * 0.6);
  const ry = rotY * (1 - p * 0.6) + interpolate(entrada, [0, 1], [8, 0]);
  return (
    <AbsoluteFill style={{ perspective: 1600 }}>
      <AbsoluteFill
        style={{
          transform: `translateY(${-deriva * p}px) scale(${zoom}) rotateX(${rx}deg) rotateY(${ry}deg)`,
          filter: blur > 0.1 ? `blur(${blur}px)` : undefined,
          opacity: entrada,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Posiciona um filho centrado em (x, y) em px do quadro 1080×1920. */
export const Em: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  x,
  y,
  children,
  style,
}) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', ...style }}>{children}</div>
);

/** Entrada com mola (escala + subida), atrasada em `atraso` frames. */
export const Surge: React.FC<{
  atraso?: number;
  children: React.ReactNode;
  de?: number;
  subida?: number;
  flutua?: number;
}> = ({ atraso = 0, children, de = 0.6, subida = 40, flutua = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - atraso, fps, config: { damping: 14, stiffness: 120 } });
  const f = Math.sin((frame + atraso * 7) / 22) * flutua;
  return (
    <div
      style={{
        transform: `translateY(${(1 - s) * subida + f}px) scale(${de + (1 - de) * s})`,
        opacity: Math.min(1, s * 1.5),
      }}
    >
      {children}
    </div>
  );
};

/** Valor 0→1 com easing entre dois frames. */
export const useProgresso = (de: number, ate: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [de, ate], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
};

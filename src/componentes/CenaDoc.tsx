import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Estilo DOCUMENTÁRIO: vídeo ou foto em tela cheia, zoom lento (Ken Burns), sem nenhum outro elemento.
 * Só a legenda (desenhada pelo Video) fica por cima; aqui entra um degradê escuro embaixo para ela ler bem.
 */
export const CenaDoc: React.FC<{
  src: string; // relativo a videos/
  video?: boolean;
  /** segundos de início dentro do clipe */
  inicio?: number;
  posicao?: string; // object-position (vertical)
  /** object-position no formato horizontal (YouTube); se omitido usa `posicao` */
  posicaoH?: string;
  zoomDe?: number;
  zoomPara?: number;
  /** deslocamento horizontal em px ao longo da cena (pan) */
  pan?: number;
  pb?: boolean;
  /** escurece até o preto no fim da cena */
  fadeFinal?: boolean;
  /** rotação lenta (graus ao longo da cena) */
  rot?: number;
  /** "soco" de zoom neste ponto da cena (0–1) */
  punchEm?: number;
  /** escurecimento extra da imagem (0–1), para texto grande por cima */
  escuro?: number;
}> = ({ src, video, inicio = 0, posicao = 'center', posicaoH, zoomDe = 1.04, zoomPara = 1.14, pan = 0, pb = true, fadeFinal, rot = 0, punchEm, escuro = 0 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps, width, height } = useVideoConfig();
  const horizontal = width > height;
  const p = frame / Math.max(1, durationInFrames);
  const punch = punchEm === undefined ? 0 : spring({ frame: frame - Math.round(punchEm * durationInFrames), fps, config: { damping: 12, stiffness: 180 } });
  const zoom = interpolate(p, [0, 1], [zoomDe, zoomPara], { easing: Easing.inOut(Easing.sin) }) + punch * 0.08;
  const entra = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
  const sai = fadeFinal ? interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], { extrapolateLeft: 'clamp' }) : 1;
  const estilo: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: horizontal ? posicaoH ?? posicao : posicao,
    transform: `scale(${zoom}) translateX(${pan * p}px) rotate(${rot * p}deg)`,
    filter: `${pb ? 'grayscale(1) contrast(1.12) ' : 'contrast(1.04) saturate(0.92) '}brightness(${0.95 - escuro * 0.6}) blur(${(1 - entra) * 10}px)`,
  };
  return (
    <AbsoluteFill style={{ background: '#000', opacity: entra * sai }}>
      {video ? (
        <OffthreadVideo src={staticFile(src)} startFrom={Math.round(inicio * fps)} muted style={estilo} />
      ) : (
        <Img src={staticFile(src)} style={estilo} />
      )}
      {/* vinheta + degradê para a legenda */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)' }} />
      <AbsoluteFill style={{ background: horizontal
            ? 'linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.8) 78%, rgba(0,0,0,0.9) 100%)'
            : 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.82) 66%, rgba(0,0,0,0.92) 100%)' }} />
    </AbsoluteFill>
  );
};

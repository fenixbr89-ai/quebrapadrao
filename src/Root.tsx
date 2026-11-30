import React from 'react';
import { Composition } from 'remotion';
import { calcularMetadata, criarVideo, DefCena } from './Video';
import { Roteiro } from './roteiro';
import { cenasTalibaMulheresDoc } from './videos/taliba-mulheres-doc'; // estilo documentário (o estilo Titanic fica em ./videos/taliba-mulheres)
import roteiroTaliba from '../videos/2026-11-29-taliba-mulheres/roteiro.json';

// Um vídeo = roteiro.json (texto) + mapa de cenas (visual). Registre cada novo vídeo aqui.
const VIDEOS: { roteiro: Roteiro; cenas: Record<string, DefCena> }[] = [
  { roteiro: roteiroTaliba as Roteiro, cenas: cenasTalibaMulheresDoc },
];

export const Root: React.FC = () => (
  <>
    {VIDEOS.map(({ roteiro, cenas }) => (
      <Composition
        key={roteiro.slug}
        id={roteiro.slug}
        component={criarVideo(cenas) as React.FC<any>}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={1}
        defaultProps={{ roteiro, timing: null, audio: null }}
        calculateMetadata={calcularMetadata as any}
      />
    ))}
  </>
);

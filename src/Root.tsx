import React from 'react';
import { Composition } from 'remotion';
import { calcularMetadata, criarVideo, DefCena } from './Video';
import { Roteiro } from './roteiro';
import { cenasTalibaMulheresDoc } from './videos/taliba-mulheres-doc'; // estilo documentário (o estilo Titanic fica em ./videos/taliba-mulheres)
import roteiroTaliba from '../videos/2026-11-29-taliba-mulheres/roteiro.json';
import { cenasTalibaDocShorts } from './videos/taliba-documentario-shorts'; // estilo dos shorts sem vermelho (a versão com animações minimalistas fica em ./videos/taliba-documentario)
import roteiroDoc from '../videos/2026-11-30-taliba-documentario/roteiro.json';

// Um vídeo = roteiro.json (texto) + mapa de cenas (visual). Registre cada novo vídeo aqui.
const VIDEOS: { roteiro: Roteiro; cenas: Record<string, DefCena>; formato?: 'vertical' | 'horizontal'; tema?: 'padrao' | 'minimal' | 'mono' }[] = [
  { roteiro: roteiroTaliba as Roteiro, cenas: cenasTalibaMulheresDoc },
  { roteiro: roteiroDoc as Roteiro, cenas: cenasTalibaDocShorts, formato: 'horizontal', tema: 'mono' },
];

export const Root: React.FC = () => (
  <>
    {VIDEOS.map(({ roteiro, cenas, formato, tema }) => (
      <Composition
        key={roteiro.slug}
        id={roteiro.slug}
        component={criarVideo(cenas) as React.FC<any>}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={1}
        defaultProps={{ roteiro, timing: null, audio: null, formato, tema }}
        calculateMetadata={calcularMetadata as any}
      />
    ))}
  </>
);

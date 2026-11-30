import React from 'react';
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Fundo } from './componentes/base';
import { Legenda } from './componentes/Legenda';
import { calcularCenas, duracaoTotal, estimarTiming, Roteiro, Timing } from './roteiro';

export type DefCena = { C: React.FC; claro?: boolean };

export type VideoProps = {
  roteiro: Roteiro;
  /** null → tempos estimados (storyboard antes da narração). */
  timing: Timing | null;
  /** Caminho do áudio relativo a videos/ (ou null). */
  audio: string | null;
  /** 'horizontal' = 1920×1080 (YouTube); padrão vertical 1080×1920 (Reels). */
  formato?: 'vertical' | 'horizontal';
  /** estilo da legenda */
  tema?: 'padrao' | 'minimal' | 'mono';
  /** música de fundo (relativa a videos/), tocada baixinho por baixo da voz */
  musica?: string | null;
  /** volume da música (0–1). Padrão 0.18 (~16 dB abaixo da voz) */
  volumeMusica?: number;
};

const timingDe = (p: VideoProps) => p.timing ?? estimarTiming(p.roteiro);

export const calcularMetadata: CalculateMetadataFunction<VideoProps> = ({ props }) => {
  const cenas = calcularCenas(props.roteiro, timingDe(props), 30);
  const h = props.formato === 'horizontal';
  return { durationInFrames: duracaoTotal(cenas), fps: 30, width: h ? 1920 : 1080, height: h ? 1080 : 1920 };
};

export const criarVideo = (defs: Record<string, DefCena>): React.FC<VideoProps> => {
  const VideoComp: React.FC<VideoProps> = (props) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const timing = timingDe(props);
    const cenas = calcularCenas(props.roteiro, timing, fps);
    const t = frame / fps;
    const atual = cenas.findLast((c) => frame >= c.inicioFrame) ?? cenas[0];
    const cenaR = props.roteiro.cenas.find((c) => c.id === atual.id)!;
    const claro = defs[atual.id]?.claro;
    return (
      <AbsoluteFill style={{ background: '#000' }}>
        {cenas.map((c) => {
          const def = defs[c.id];
          if (!def) throw new Error(`Cena sem visual: ${c.id}`);
          return (
            <Sequence key={c.id} from={c.inicioFrame} durationInFrames={c.duracaoFrames} name={c.id}>
              <Fundo claro={def.claro} />
              <def.C />
            </Sequence>
          );
        })}
        <Legenda
          palavras={timing.palavras.slice(atual.palavraInicio, atual.palavraFim)}
          destaques={cenaR.destaques ?? []}
          vermelhos={cenaR.vermelhos ?? []}
          t={t}
          claro={claro}
          tema={props.tema}
        />
        {props.audio ? <Audio src={staticFile(props.audio)} /> : null}
        {props.musica ? (
          <Audio
            src={staticFile(props.musica)}
            loop
            volume={(f) => {
              const total = cenas[cenas.length - 1].inicioFrame + cenas[cenas.length - 1].duracaoFrames;
              const entra = Math.min(1, f / (fps * 2));
              const sai = Math.min(1, Math.max(0, (total - f) / (fps * 3)));
              return (props.volumeMusica ?? 0.18) * entra * sai;
            }}
          />
        ) : null}
      </AbsoluteFill>
    );
  };
  return VideoComp;
};

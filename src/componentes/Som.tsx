import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';

export type Efeito = 'clique-1' | 'clique-2' | 'clique-3' | 'swipe' | 'tom-vidro' | 'confirma-seco' | 'confirma-reverb' | 'negado' | 'riser' | 'ui-02' | 'ui-03' | 'ui-06' | 'notificacao';

const ARQ: Record<Efeito, string> = {
  'clique-1': 'clique-1.mp3', 'clique-2': 'clique-2.mp3', 'clique-3': 'clique-3.mp3', swipe: 'swipe.mp3', 'tom-vidro': 'tom-vidro.mp3',
  'confirma-seco': 'confirma-seco.mp3', 'confirma-reverb': 'confirma-reverb.mp3', negado: 'negado.mp3', riser: 'riser.wav',
  'ui-02': 'ui-02.mp3', 'ui-03': 'ui-03.mp3', 'ui-06': 'ui-06.mp3', notificacao: 'notificacao.mp3',
};

export type SomCena = { e: Efeito; em: number; v?: number };

/** Efeitos sonoros curtos, baixos, presos ao frame da animação. Arquivos em videos/_som/efeitos (ver SONS.md). */
export const Sons: React.FC<{ sons: SomCena[]; desloc?: number }> = ({ sons, desloc = 0 }) => (
  <>
    {sons.map((s, i) => (
      <Sequence key={i} from={desloc + s.em} layout="none" name={`som ${s.e}`}>
        <Audio src={staticFile('_som/efeitos/' + ARQ[s.e])} volume={s.v ?? 0.35} />
      </Sequence>
    ))}
  </>
);

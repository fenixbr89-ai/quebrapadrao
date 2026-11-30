import React from 'react';
import { interpolate, useVideoConfig } from 'remotion';
import { FONTE, VERMELHO } from './base';
import { normalizar, PalavraTempo } from '../roteiro';

type Props = {
  palavras: PalavraTempo[];
  destaques: string[];
  vermelhos: string[];
  /** Tempo atual em segundos. */
  t: number;
  /** Fundo claro: inverte as cores. */
  claro?: boolean;
  /** 'minimal': só branco (sem vermelho), letra mais fina, destaque por peso. */
  tema?: 'padrao' | 'minimal' | 'mono';
};


/** Divide a frase em blocos equilibrados de até 2 linhas (sem sobras de 1–2 palavras). */
const blocos = (palavras: PalavraTempo[], MAX_BLOCO: number): number[][] => {
  const lens = palavras.map((p) => p.palavra.length + 1);
  const total = lens.reduce((a, b) => a + b, 0);
  const k = Math.max(1, Math.ceil(total / MAX_BLOCO));
  const alvo = total / k;
  const res: number[][] = [];
  let atual: number[] = [];
  let acum = 0;
  palavras.forEach((p, i) => {
    atual.push(i);
    acum += lens[i];
    const corte = alvo * (res.length + 1);
    const prox = lens[i + 1] ?? 0;
    // corta quando passar do alvo (ou perto dele, preferindo após pontuação)
    if (res.length < k - 1 && (acum + prox / 2 >= corte || (/[,;:]$/.test(p.palavra) && acum >= corte - 8))) {
      res.push(atual);
      atual = [];
    }
  });
  if (atual.length) res.push(atual);
  return res;
};

/** Legenda karaokê: palavra futura quase invisível, falada em branco, destaques em negrito (branco/vermelho). */
export const Legenda: React.FC<Props> = ({ palavras, destaques, vermelhos, t, claro, tema = 'padrao' }) => {
  const min = tema === 'minimal';
  const mono = tema === 'mono'; // estilo dos shorts, sem vermelho: destaque em negrito branco
  const { width, height } = useVideoConfig();
  const horizontal = width > height;
  if (!palavras.length) return null;
  // vertical: 2 linhas a 48px em 864px (~56 caracteres); horizontal (YouTube): até 2 linhas a 56px em 1400px
  const bs = blocos(palavras, horizontal ? 70 : 56);
  // bloco atual = o último cuja 1ª palavra já começou
  let atual = 0;
  bs.forEach((b, i) => {
    if (t >= palavras[b[0]].inicio - 0.02) atual = i;
  });
  const bloco = bs[atual];
  const nd = destaques.map(normalizar);
  const nv = vermelhos.map(normalizar);
  return (
    <div
      style={{
        position: 'absolute',
        top: horizontal ? 850 : 1360,
        left: horizontal ? 260 : 108,
        width: horizontal ? 1400 : 864,
        textAlign: 'center',
        fontFamily: FONTE,
        fontSize: min ? (horizontal ? 46 : 44) : horizontal ? 52 : 48,
        lineHeight: 1.3,
        letterSpacing: -0.3,
      }}
    >
      {bloco.map((i) => {
        const p = palavras[i];
        const n = normalizar(p.palavra);
        const verm = !min && !mono && nv.includes(n);
        const dest = verm || nd.includes(n) || ((min || mono) && nv.includes(n));
        const k = interpolate(t, [p.inicio - 0.04, p.inicio + 0.1], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const corFalada = verm ? VERMELHO : claro ? '#111' : '#fff';
        const corFutura = verm ? 'rgba(229,57,53,0.22)' : claro ? 'rgba(0,0,0,0.16)' : min ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.17)';
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: 13,
              fontWeight: min ? (dest ? 600 : 400) : dest ? 800 : 600,
              color: k > 0.5 ? corFalada : corFutura,
              transform: `translateY(${(1 - k) * 6}px)`,
              textShadow: k > 0.5 && !claro ? '0 2px 18px rgba(0,0,0,0.8)' : undefined,
            }}
          >
            {p.palavra}
          </span>
        );
      })}
    </div>
  );
};

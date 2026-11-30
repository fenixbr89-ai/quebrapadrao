import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FONTE, VERMELHO } from './base';
import { Glifo, NomeGlifo } from './glifos';

/** Documento/receita com um campo de nome que pode ser apagado, riscado ou trocado. */
export const Documento: React.FC<{
  titulo: string;
  rotulo: string;
  nome: string;
  /** frame em que o nome começa a sumir (apagar) — omitido = não some */
  apagarEm?: number;
  /** frame em que o nome é riscado em vermelho */
  riscarEm?: number;
  /** nome em vermelho, digitado letra a letra a partir de `digitarEm` */
  novoNome?: string;
  digitarEm?: number;
  icone?: NomeGlifo;
  claro?: boolean;
  linhas?: string[];
  /** foto (relativa a videos/) no lugar do ícone */
  foto?: string;
  /** cor do risco e do nome novo (padrão vermelho) */
  destaque?: string;
}> = ({ titulo, rotulo, nome, apagarEm, riscarEm, novoNome, digitarEm = 0, icone = 'mulher', claro, linhas = [], foto, destaque = VERMELHO }) => {
  const frame = useCurrentFrame();
  const apagado = apagarEm === undefined ? 0 : interpolate(frame, [apagarEm, apagarEm + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const risco = riscarEm === undefined ? 0 : interpolate(frame, [riscarEm, riscarEm + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const letras = novoNome ? Math.floor(interpolate(frame, [digitarEm, digitarEm + novoNome.length * 4], [0, novoNome.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })) : 0;
  const texto = claro ? '#111' : '#fff';
  const sub = claro ? '#6a6a6a' : '#8d8d8d';
  return (
    <div
      style={{
        width: 820,
        padding: '48px 54px',
        borderRadius: 44,
        fontFamily: FONTE,
        background: claro
          ? 'linear-gradient(165deg, #fafafa, #dedede)'
          : 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))',
        border: claro ? '2px solid #fff' : '2px solid rgba(255,255,255,0.2)',
        boxShadow: claro ? '0 40px 90px rgba(0,0,0,0.35)' : '0 40px 90px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.25)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
        <div
          style={{
            width: foto ? 190 : 150,
            height: foto ? 230 : 150,
            borderRadius: 30,
            background: claro ? '#cfcfcf' : 'rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {foto ? (
            <Img src={staticFile(foto)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.1)' }} />
          ) : (
            <Glifo nome={icone} tamanho={128} cor={claro ? '#555' : '#bdbdbd'} fundo={claro ? '#cfcfcf' : '#2a2a2a'} />
          )}
        </div>
        <div>
          <div style={{ color: sub, fontSize: 30, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase' }}>{titulo}</div>
          <div style={{ color: sub, fontSize: 30, fontWeight: 500, marginTop: 18 }}>{rotulo}</div>
          <div style={{ position: 'relative', height: 80, marginTop: 4 }}>
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                fontSize: 66,
                fontWeight: 800,
                color: texto,
                opacity: 1 - apagado,
                filter: `blur(${apagado * 14}px)`,
                transform: `translateX(${apagado * 40}px)`,
                whiteSpace: 'nowrap',
              }}
            >
              {nome}
              <span
                style={{
                  position: 'absolute',
                  left: -6,
                  top: '52%',
                  height: 9,
                  borderRadius: 5,
                  width: `${risco * 106}%`,
                  background: destaque,
                }}
              />
            </span>
            {novoNome ? (
              <span style={{ position: 'absolute', left: 0, top: 0, fontSize: 66, fontWeight: 900, color: destaque, whiteSpace: 'nowrap' }}>
                {novoNome.slice(0, letras)}
              </span>
            ) : null}
          </div>
        </div>
      </div>
      {linhas.length ? (
        <div style={{ marginTop: 36, borderTop: `2px solid ${claro ? '#c9c9c9' : 'rgba(255,255,255,0.12)'}`, paddingTop: 26 }}>
          {linhas.map((l, i) => (
            <div key={i} style={{ color: sub, fontSize: 30, fontWeight: 500, marginTop: i ? 12 : 0 }}>
              {l}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

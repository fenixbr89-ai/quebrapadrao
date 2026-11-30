import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { CenaDoc } from '../componentes/CenaDoc';
import { CardSeguir } from '../componentes/CardFinal';
import { Camera, Em } from '../componentes/base';
import { DefCena } from '../Video';

// Estilo DOCUMENTÁRIO (pedido do dono, 30/11/2026): só vídeo/foto em tela cheia + legenda. Sem elementos.
const B = '2026-11-29-taliba-mulheres/';
const F = (arq: string) => B + 'imagens/' + arq;
const V = (arq: string) => B + 'videos/' + arq;

const cena = (props: React.ComponentProps<typeof CenaDoc>): React.FC => {
  const C: React.FC = () => <CenaDoc {...props} />;
  return C;
};

const Final: React.FC = () => {
  const { width, height } = useVideoConfig();
  const h = width > height;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Camera zoomPara={1.03} deriva={4}>
        <Em x={width / 2} y={h ? 430 : 760}>
          <div style={{ transform: h ? 'scale(0.78)' : undefined }}>
            <CardSeguir trocaEm={30} />
          </div>
        </Em>
      </Camera>
    </AbsoluteFill>
  );
};

export const cenasTalibaMulheresDoc: Record<string, DefCena> = {
  abertura: { C: cena({ src: F('rosto-coberto.jpg'), posicao: 'center 35%', posicaoH: 'center 62%', zoomDe: 1.25, zoomPara: 1.05 }) },
  poder: { C: cena({ src: V('aeroporto-talibas.mp4'), video: true, posicao: '82% center', zoomDe: 1.0, zoomPara: 1.08 }) },
  escola: { C: cena({ src: F('meninas-aula.jpg'), posicao: 'center 55%', posicaoH: 'center 48%' }) },
  milhoes: { C: cena({ src: F('sala-cheia.jpg'), posicao: '45% center', zoomDe: 1.0, zoomPara: 1.12, pan: -60 }) },
  universidade: { C: cena({ src: F('estudantes.jpg'), posicao: '62% center' }) },
  enfermagem: { C: cena({ src: F('enfermeiras.jpg'), posicao: '18% center', pan: 40 }) },
  voz: { C: cena({ src: F('menina-porta.jpg'), posicao: '86% center', posicaoH: 'center 25%', zoomDe: 1.12, zoomPara: 1.0 }) },
  medicos: { C: cena({ src: F('medico.jpg'), posicao: '62% center' }) },
  balkh: { C: cena({ src: V('hospital-corredor.mp4'), video: true, posicao: '55% center', zoomDe: 1.0, zoomPara: 1.06 }) },
  bibi: { C: cena({ src: F('meninas-janela.jpg'), posicao: '60% center', zoomDe: 1.05, zoomPara: 1.2 }) },
  russia: { C: cena({ src: V('talibas-mercado.mp4'), video: true, posicao: '44% center', zoomDe: 1.0, zoomPara: 1.06 }) },
  virada1: { C: cena({ src: V('aeroporto-talibas.mp4'), video: true, inicio: 3, posicao: '86% center', zoomDe: 1.1, zoomPara: 1.15 }) },
  virada2: { C: cena({ src: V('aeroporto-multidao.mp4'), video: true, posicao: '30% center', zoomDe: 1.0, zoomPara: 1.08, fadeFinal: true }) },
  pergunta: { C: cena({ src: V('rua-cabul.mp4'), video: true, posicao: '50% center', zoomDe: 1.0, zoomPara: 1.05 }) },
  final: { C: Final },
};

// Documentário longo (YouTube, horizontal): "Como o Talibã apagou as mulheres do Afeganistão".
// Base: vídeo/foto em tela cheia + legenda. Por cima, UMA animação de edição por vez
// (datas, carimbos, mapa, linha do tempo, contadores, tarjas) — pedido do dono para "prender o público".
import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { CenaDoc } from '../componentes/CenaDoc';
import { CardSeguir } from '../componentes/CardFinal';
import { Camera, Em } from '../componentes/base';
import { Mapa, PAIS } from '../componentes/Mapa';
import { Abertura, AnoContando, Capitulo, Carimbo, ItemLinha, LinhaDoTempo, ListaRiscada, LowerThird, NumeroGrande, OndaSilenciada, TextoCinetico } from '../componentes/motion';
import { DefCena } from '../Video';
import { SomCena, Sons } from '../componentes/Som';

const S = '2026-11-29-taliba-mulheres/';
const L = '2026-11-30-taliba-documentario/';
const FS = (a: string) => S + 'imagens/' + a;
const VS = (a: string) => S + 'videos/' + a;
const FL = (a: string) => L + 'imagens/' + a;
const VL = (a: string) => L + 'videos/' + a;

type Midia = React.ComponentProps<typeof CenaDoc>;

/** Uma cena = mídia em tela cheia (cores reais) + (opcional) animação por cima + (opcional) capítulo no começo.
 *  `cortina`: a imagem abre de uma faixa fina no meio. */
const cena = (m: Midia, extra?: React.ReactNode, cap?: [string, string], cortina?: boolean): DefCena => {
  const C: React.FC = () => {
    const { durationInFrames } = useVideoConfig();
    const capDur = cap ? Math.min(48, Math.floor(durationInFrames * 0.45)) : 0;
    const midia = <CenaDoc pb={false} {...m} />;
    return (
      <AbsoluteFill style={{ background: '#000' }}>
        {cortina || cap ? <Sequence from={capDur} layout="none"><Abertura>{midia}</Abertura></Sequence> : midia}
        {extra ? (
          <Sequence from={capDur} layout="none">
            {extra}
          </Sequence>
        ) : null}
        {cap ? (
          <Sequence durationInFrames={capDur}>
            <AbsoluteFill style={{ background: '#000' }} />
            <Capitulo numero={cap[0]} titulo={cap[1]} />
          </Sequence>
        ) : null}
      </AbsoluteFill>
    );
  };
  return { C };
};

/** Cena só com animação sobre fundo escuro (mapa etc.). */
const anim = (no: React.ReactNode): DefCena => {
  const C: React.FC = () => (
    <AbsoluteFill style={{ background: '#000' }}>
      {no}
    </AbsoluteFill>
  );
  return { C };
};

const AFEG: [[number, number], [number, number]] = [[59.5, 28.5], [75.5, 39.5]];
const CABUL = { lon: 69.17, lat: 34.53 };
const MAZAR = { lon: 67.11, lat: 36.71 };

const LINHA: ItemLinha[] = [
  { data: 'SET 2021', texto: 'Escola só até o 6º ano' },
  { data: 'DEZ 2021', texto: 'Viajar só com homem' },
  { data: 'MAR 2022', texto: 'Reabertura cancelada' },
  { data: 'MAI 2022', texto: 'Rosto coberto' },
  { data: 'NOV 2022', texto: 'Parques e academias' },
  { data: 'DEZ 2022', texto: 'Universidade e ONGs' },
  { data: 'JUL 2023', texto: 'Salões de beleza' },
  { data: 'AGO 2024', texto: 'Lei: a voz' },
  { data: 'DEZ 2024', texto: 'Enfermagem e parteira' },
  { data: 'DEZ 2024', texto: 'Janelas' },
  { data: '2026', texto: 'Médicos homens' },
  { data: '2026', texto: 'O nome' },
];
const linha = (ate: number, foto: Midia) => cena({ ...foto, escuro: 0.55 }, <LinhaDoTempo itens={LINHA} ate={ate} y={40} />);

const Final: React.FC = () => {
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Camera zoomPara={1.03} deriva={4}>
        <Em x={width / 2} y={430}>
          <div style={{ transform: 'scale(0.78)' }}>
            <CardSeguir trocaEm={40} antes="Inscrever-se" depois="Inscrito ✓" />
          </div>
        </Em>
      </Camera>
    </AbsoluteFill>
  );
};

const cenasBase: Record<string, DefCena> = {
  // ABERTURA
  'a-01': cena({ src: FS('meninas-janela.jpg'), posicaoH: 'center 40%', zoomDe: 1.25, zoomPara: 1.05 }, <LowerThird titulo="Mazar-i-Sharif" sub="Província de Balkh · Afeganistão" inicio={10} />, undefined, true),
  'a-02': cena({ src: FS('rosto-coberto.jpg'), posicaoH: 'center 62%', escuro: 0.6, zoomDe: 1.1, zoomPara: 1.2 }, <TextoCinetico texto="“BIBI”" vermelhas={['“BIBI”']} tamanho={260} y={38} />),
  'a-03': cena({ src: VS('hospital-corredor.mp4'), video: true, punchEm: 0.55 }, <Carimbo texto="Ordem" inicio={22} tamanho={190} />),
  'a-04': anim(<Mapa area={AFEG} destaques={[{ id: PAIS.afeganistao }]} pinos={[{ ...MAZAR, nome: 'Balkh', vermelho: true, inicio: 22 }, { ...CABUL, nome: 'Cabul', inicio: 34 }]} />),
  'a-05': cena({ src: VS('rua-cabul.mp4'), video: true, escuro: 0.45 }, <AnoContando de={2021} para={2026} rotulo="Uma regra de cada vez" inicio={6} fim={60} />),
  'a-06': cena({ src: FS('talibas-cabul.jpg'), zoomDe: 1.2, zoomPara: 1.0, rot: -2, escuro: 0.5 }, <AnoContando de={2026} para={1996} rotulo="Voltando no tempo" inicio={4} fim={50} />),
  // PARTE 1
  'p1-01': cena({ src: FL('rua-soldados.jpg'), posicaoH: 'left center', escuro: 0.45 }, <AnoContando de={1996} para={2001} rotulo="O primeiro governo do Talibã" inicio={4} fim={50} />, ['PARTE 1', 'A primeira vez']),
  'p1-02': cena({ src: FL('rua-soldados.jpg'), posicaoH: '15% center', zoomDe: 1.05, zoomPara: 1.25, escuro: 0.35 }, <ListaRiscada palavras={['Estudar', 'Trabalhar', 'Sair sem cobrir']} inicio={8} intervalo={16} y={38} />),
  'p1-03': cena({ src: FL('rua-soldados.jpg'), posicaoH: '85% center', zoomDe: 1.0, zoomPara: 1.1, pan: -40 }, <LowerThird titulo="Outubro de 2001" sub="EUA invadem o Afeganistão" inicio={10} />),
  'p1-04': cena({ src: FL('mulher-eleicao.jpg'), posicaoH: '75% 20%', escuro: 0.35, zoomDe: 1.0, zoomPara: 1.12 }, <NumeroGrande para={20} sufixo="anos" rotulo="Médicas · juízas · jornalistas · deputadas" cor="#fff" y={36} fim={30} />),
  'p1-05': cena({ src: FS('talibas-cabul.jpg'), posicaoH: 'center 40%', zoomDe: 1.0, zoomPara: 1.15, punchEm: 0.62 }),
  // PARTE 2
  'p2-01': anim(<><Mapa area={[[47, 22], [76, 40]]} destaques={[{ id: PAIS.catar, inicio: 2 }, { id: PAIS.afeganistao, inicio: 10 }]} pinos={[{ lon: 51.53, lat: 25.29, nome: 'Doha', inicio: 8 }, { ...CABUL, nome: 'Cabul', inicio: 30, vermelho: true }]} arco={{ de: [51.53, 25.29], para: [CABUL.lon, CABUL.lat], inicio: 12, fim: 40 }} /><LowerThird titulo="Acordo de Doha" sub="29 de fevereiro de 2020" inicio={6} /></>),
  'p2-02': cena({ src: FS('humvee-cabul.jpg'), zoomDe: 1.0, zoomPara: 1.15, pan: 60 }, <LowerThird titulo="Agosto de 2021" sub="As tropas dos EUA saem" inicio={8} />, ['PARTE 2', 'A volta']),
  'p2-03': cena({ src: VS('aeroporto-talibas.mp4'), video: true, punchEm: 0.4 }, <LowerThird titulo="Cabul" sub="15 de agosto de 2021" inicio={6} />, undefined, true),
  'p2-04': cena({ src: VL('evacuacao.mp4'), video: true, zoomDe: 1.0, zoomPara: 1.1 }),
  'p2-05': cena({ src: VS('talibas-mercado.mp4'), video: true, escuro: 0.45 }, <TextoCinetico texto="“Dessa vez vai ser diferente”" tamanho={110} y={38} peso={800} />),
  'p2-06': cena({ src: FS('talibas-cabul.jpg'), escuro: 0.5, zoomDe: 1.15, zoomPara: 1.25 }, <Carimbo texto="Durou menos de 1 mês" inicio={14} tamanho={110} />),
  // PARTE 3
  'p3-01': cena({ src: FS('meninas-aula.jpg'), posicaoH: 'center 45%', escuro: 0.55 }, <LinhaDoTempo itens={LINHA} ate={0} />, ['PARTE 3', 'Uma regra de cada vez']),
  'p3-02': cena({ src: FS('meninas-aula.jpg'), posicaoH: 'center 48%', zoomDe: 1.05, zoomPara: 1.3, punchEm: 0.5 }, <Carimbo texto="Pra casa" inicio={20} tamanho={150} />),
  'p3-03': cena({ src: VS('rua-cabul.mp4'), video: true, escuro: 0.4 }, <NumeroGrande para={72} sufixo="km" rotulo="Mais que isso, só com um homem da família" y={36} fim={34} />),
  'p3-04': linha(2, { src: FS('sala-cheia.jpg') }),
  'p3-05': cena({ src: FS('sala-cheia.jpg'), zoomDe: 1.1, zoomPara: 1.3, punchEm: 0.35 }, <Carimbo texto="Cancelado" inicio={14} tamanho={170} />),
  'p3-06': linha(3, { src: FS('rosto-coberto.jpg'), posicaoH: 'center 62%' }),
  'p3-07': linha(4, { src: FL('rua-soldados.jpg'), posicaoH: '20% center' }),
  'p3-08': cena({ src: FS('estudantes.jpg'), posicaoH: '62% center', escuro: 0.35, zoomDe: 1.0, zoomPara: 1.12 }, <ListaRiscada palavras={['Universidade', 'ONGs']} inicio={10} intervalo={40} y={36} />),
  'p3-09': cena({ src: FL('mulher-eleicao.jpg'), posicaoH: '75% 20%', escuro: 0.5 }, <NumeroGrande para={60000} rotulo="Mulheres sem emprego" y={36} fim={40} />),
  'p3-10': cena({ src: VS('talibas-mercado.mp4'), video: true, escuro: 0.55 }, <><TextoCinetico texto="Lei do vício e da virtude" tamanho={110} y={34} /><TextoCinetico texto="35 artigos" vermelhas={['35']} tamanho={60} y={52} inicio={18} peso={700} /></>),
  'p3-11': cena({ src: FS('menina-porta.jpg'), posicaoH: 'center 25%', escuro: 0.6 }, <OndaSilenciada inicio={4} fim={60} y={38} />),
  'p3-12': cena({ src: FS('enfermeiras.jpg'), posicaoH: '25% center', zoomDe: 1.0, zoomPara: 1.15, punchEm: 0.45 }, <Carimbo texto="Proibido" inicio={18} tamanho={170} />),
  'p3-13': cena({ src: FS('meninas-janela.jpg'), posicaoH: 'center 40%', zoomDe: 1.3, zoomPara: 1.0 }, <LowerThird titulo="Dezembro de 2024" sub="Janelas para dentro de casa: proibidas" inicio={8} />),
  'p3-14': cena({ src: FS('medico.jpg'), posicaoH: '60% center', zoomDe: 1.0, zoomPara: 1.15 }, <LowerThird titulo="2026" sub="Só com um homem da família junto" inicio={8} />),
  'p3-15': cena({ src: VS('hospital-corredor.mp4'), video: true, escuro: 0.55 }, <TextoCinetico texto="Quem vai cuidar delas?" vermelhas={['delas?']} tamanho={130} y={38} inicio={30} />),
  // PARTE 4
  'p4-01': cena({ src: FS('sala-cheia.jpg'), escuro: 0.5, zoomDe: 1.0, zoomPara: 1.15 }, <NumeroGrande para={2600000} rotulo="Meninas fora da escola" y={36} fim={50} />, ['PARTE 4', 'O preço']),
  'p4-02': anim(<><Mapa area={AFEG} destaques={[{ id: PAIS.afeganistao }]} pinos={[{ lon: 70.9, lat: 34.9, nome: 'Kunar', vermelho: true, inicio: 16 }]} zoomPara={1.25} /><LowerThird titulo="Terremoto" sub="31 de agosto de 2025 · +2.000 mortos" inicio={6} /></>),
  'p4-03': cena({ src: FS('rosto-coberto.jpg'), posicaoH: 'center 60%', zoomDe: 1.3, zoomPara: 1.5, escuro: 0.2 }),
  'p4-04': cena({ src: FS('talibas-cabul.jpg'), escuro: 0.5 }, <TextoCinetico texto="O Talibã nega" vermelhas={['nega']} tamanho={140} y={38} />),
  'p4-05': cena({ src: VL('pobreza.mp4'), video: true, zoomDe: 1.0, zoomPara: 1.08 }, undefined, undefined, true),
  'p4-06': cena({ src: VS('rua-cabul.mp4'), video: true, escuro: 0.5 }, <NumeroGrande para={21.9} casas={1} sufixo="milhões" rotulo="Precisam de ajuda para sobreviver" y={36} fim={40} />),
  'p4-07': anim(<><Mapa area={[[44, 23], [76, 40]]} destaques={[{ id: PAIS.ira, cor: 'vermelho', inicio: 2 }, { id: PAIS.paquistao, cor: 'vermelho', inicio: 8 }, { id: PAIS.afeganistao, inicio: 14 }]} arco={{ de: [51.4, 35.7], para: [CABUL.lon, CABUL.lat], inicio: 20, fim: 46 }} /><LowerThird titulo="Quase 3 milhões" sub="voltaram ou foram expulsos em 2025" inicio={10} /></>),
  // PARTE 5
  'p5-01': cena({ src: FL('tpi-haia.jpg'), zoomDe: 1.0, zoomPara: 1.12 }, <LowerThird titulo="Tribunal Penal Internacional" sub="Haia · 8 de julho de 2025" inicio={6} />, ['PARTE 5', 'E o mundo?']),
  'p5-02': cena({ src: FL('tpi-haia.jpg'), escuro: 0.5, zoomDe: 1.15, zoomPara: 1.25 }, <Carimbo texto="Perseguição de gênero" inicio={10} tamanho={100} />),
  'p5-03': anim(<Mapa area={[[25, 22], [150, 72]]} destaques={[{ id: PAIS.russia, cor: 'vermelho', inicio: 4 }, { id: PAIS.afeganistao, inicio: 18 }]} pinos={[{ lon: 37.6, lat: 55.75, nome: 'Moscou', inicio: 16 }, { ...CABUL, nome: 'Cabul', inicio: 28 }]} />),
  'p5-04': anim(<NumeroGrande para={1} rotulo="País reconheceu o Talibã" y={40} fim={20} />),
  'p5-05': cena({ src: VS('talibas-mercado.mp4'), video: true }),
  'p5-06': cena({ src: FS('humvee-cabul.jpg'), escuro: 0.5 }, <TextoCinetico texto="Condena. Mas conversa." vermelhas={['conversa.']} tamanho={130} y={38} />),
  // PARTE 6
  'p6-01': cena({ src: FS('estudantes.jpg'), posicaoH: '60% center', zoomDe: 1.0, zoomPara: 1.1 }, undefined, ['PARTE 6', 'Quem não desistiu']),
  'p6-02': cena({ src: FS('meninas-aula.jpg'), posicaoH: 'center 48%', zoomDe: 1.0, zoomPara: 1.2 }, <LowerThird titulo="Escolas secretas" sub="Aulas escondidas, dentro de casa" inicio={10} />),
  'p6-03': cena({ src: FS('estudantes.jpg'), escuro: 0.5 }, <Carimbo texto="Risco de prisão" inicio={8} tamanho={120} />),
  'p6-04': cena({ src: FS('meninas-janela.jpg'), posicaoH: 'center 40%', zoomDe: 1.0, zoomPara: 1.2, rot: 1.5 }),
  'p6-05': cena({ src: FL('mulher-eleicao.jpg'), posicaoH: '75% 20%', escuro: 0.45 }, <TextoCinetico texto="Foram pra rua" tamanho={150} y={38} inicio={20} />),
  'p6-06': cena({ src: FL('mulher-eleicao.jpg'), posicaoH: '75% 20%', zoomDe: 1.1, zoomPara: 1.3, punchEm: 0.6 }),
  'p6-07': cena({ src: FS('rosto-coberto.jpg'), posicaoH: 'center 62%', escuro: 0.55 }, <TextoCinetico texto="Existir em público" vermelhas={['público']} tamanho={140} y={38} inicio={36} />),
  // FECHAMENTO
  'f-01': cena({ src: FL('rua-soldados.jpg'), posicaoH: '15% center', zoomDe: 1.0, zoomPara: 1.15 }, undefined, undefined, true),
  'f-02': anim(<ListaRiscada palavras={['Escola', 'Faculdade', 'Trabalho', 'Rosto', 'Voz']} inicio={14} intervalo={20} y={40} />),
  'f-03': cena({ src: FS('meninas-janela.jpg'), posicaoH: 'center 40%', escuro: 0.5, zoomDe: 1.2, zoomPara: 1.3 }, <Carimbo texto="O nome" inicio={20} tamanho={180} />),
  'f-04': cena({ src: FS('rosto-coberto.jpg'), posicaoH: 'center 62%', escuro: 0.5, fadeFinal: true, zoomDe: 1.0, zoomPara: 1.2 }, <TextoCinetico texto="O que ainda falta tirar?" vermelhas={['tirar?']} tamanho={120} y={38} inicio={10} />),
  'f-05': cena({ src: VS('rua-cabul.mp4'), video: true }),
  'f-06': { C: Final },
};

// Efeitos sonoros "de vez em quando" (frames contados a partir do começo da animação da cena).
const SONS: Record<string, SomCena[]> = {
  'a-01': [{ e: 'clique-1', em: 10 }],
  'a-02': [{ e: 'tom-vidro', em: 2, v: 0.3 }],
  'a-03': [{ e: 'confirma-seco', em: 22, v: 0.45 }],
  'a-04': [{ e: 'ui-03', em: 22, v: 0.3 }, { e: 'ui-03', em: 34, v: 0.25 }],
  'a-05': [{ e: 'riser', em: 6, v: 0.22 }],
  'a-06': [{ e: 'riser', em: 4, v: 0.28 }],
  'p1-01': [{ e: 'riser', em: 4, v: 0.22 }],
  'p1-02': [{ e: 'clique-2', em: 8 }, { e: 'clique-2', em: 24 }, { e: 'clique-2', em: 40 }],
  'p1-03': [{ e: 'clique-1', em: 10 }],
  'p1-04': [{ e: 'tom-vidro', em: 4, v: 0.3 }],
  'p2-01': [{ e: 'clique-1', em: 6 }, { e: 'ui-02', em: 12, v: 0.25 }, { e: 'ui-03', em: 30, v: 0.3 }],
  'p2-03': [{ e: 'clique-1', em: 6 }],
  'p2-06': [{ e: 'confirma-seco', em: 14, v: 0.45 }],
  'p3-01': [{ e: 'ui-02', em: 6, v: 0.3 }],
  'p3-02': [{ e: 'confirma-seco', em: 20, v: 0.45 }],
  'p3-03': [{ e: 'tom-vidro', em: 4, v: 0.3 }],
  'p3-05': [{ e: 'confirma-seco', em: 14, v: 0.45 }],
  'p3-08': [{ e: 'clique-2', em: 10 }, { e: 'clique-2', em: 50 }],
  'p3-09': [{ e: 'tom-vidro', em: 4, v: 0.3 }],
  'p3-12': [{ e: 'confirma-seco', em: 18, v: 0.45 }],
  'p3-13': [{ e: 'clique-1', em: 8 }],
  'p3-14': [{ e: 'clique-1', em: 8 }],
  'p4-01': [{ e: 'tom-vidro', em: 4, v: 0.3 }],
  'p4-02': [{ e: 'clique-1', em: 6 }, { e: 'ui-03', em: 16, v: 0.3 }],
  'p4-06': [{ e: 'tom-vidro', em: 4, v: 0.3 }],
  'p4-07': [{ e: 'clique-1', em: 10 }, { e: 'ui-02', em: 20, v: 0.25 }],
  'p5-01': [{ e: 'clique-1', em: 6 }],
  'p5-02': [{ e: 'confirma-seco', em: 10, v: 0.45 }],
  'p5-03': [{ e: 'ui-03', em: 16, v: 0.3 }, { e: 'ui-03', em: 28, v: 0.25 }],
  'p5-04': [{ e: 'tom-vidro', em: 4, v: 0.3 }],
  'p6-02': [{ e: 'clique-1', em: 10 }],
  'p6-03': [{ e: 'confirma-seco', em: 8, v: 0.45 }],
  'f-02': [14, 34, 54, 74, 94].map((em) => ({ e: 'clique-2' as const, em })),
  'f-03': [{ e: 'confirma-seco', em: 20, v: 0.45 }],
  'f-06': [{ e: 'clique-3', em: 40, v: 0.5 }],
};
const CAPITULOS = new Set(['p1-01', 'p2-02', 'p3-01', 'p4-01', 'p5-01', 'p6-01']);
const CORTINA = new Set(['a-01', 'p2-03', 'p4-05', 'f-01']);

export const cenasTalibaDocumentario: Record<string, DefCena> = Object.fromEntries(
  Object.entries(cenasBase).map(([id, def]) => {
    const C: React.FC = () => {
      const { durationInFrames } = useVideoConfig();
      const capDur = CAPITULOS.has(id) ? Math.min(48, Math.floor(durationInFrames * 0.45)) : 0;
      const sons: SomCena[] = [...(SONS[id] ?? [])];
      if (CAPITULOS.has(id)) sons.push({ e: 'swipe', em: -capDur, v: 0.25 });
      if (CORTINA.has(id)) sons.push({ e: 'swipe', em: 0, v: 0.18 });
      return (
        <>
          <def.C />
          <Sons sons={sons} desloc={capDur} />
        </>
      );
    };
    return [id, { ...def, C }];
  }),
);

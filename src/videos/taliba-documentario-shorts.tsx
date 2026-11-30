// Documentário longo (YouTube, horizontal) no ESTILO DOS SHORTS (Titanic), SEM VERMELHO — pedido do dono 30/11/2026.
// Fundo preto com vinheta; foto em moldura flutuando em 3D; ícone 3D branco como selo; cards de vidro de aviso;
// contadores; mapas em linha; de vez em quando um vídeo em tela cheia "para respirar".
import React from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { Aneis, CardVidro, Contador, FotoMoldura, GradePessoas, Icone3D } from '../componentes/elementos';
import { Camera, Em, FONTE, Surge } from '../componentes/base';
import { CenaDoc } from '../componentes/CenaDoc';
import { Documento } from '../componentes/Documento';
import { BalaoPergunta, CardSeguir } from '../componentes/CardFinal';
import { Mapa, PAIS } from '../componentes/Mapa';
import { NomeGlifo } from '../componentes/glifos';
import { DefCena } from '../Video';

const S = '2026-11-29-taliba-mulheres/';
const L = '2026-11-30-taliba-documentario/';
const FS = (a: string) => S + 'imagens/' + a;
const VS = (a: string) => S + 'videos/' + a;
const FL = (a: string) => L + 'imagens/' + a;
const VL = (a: string) => L + 'videos/' + a;

const CX = 960;
const CY = 450;
const BRANCO = '#ffffff';
const useD = () => useVideoConfig().durationInFrames;
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const def = (C: React.FC): DefCena => ({ C });

/** Foto em TELA CHEIA (dono: "não quero no quadradinho, quero inteira na tela"), com zoom lento
 *  e selo (ícone 3D branco) que entra no canto, acima da legenda. */
const foto = (src: string, o: { pos?: string; larg?: number; alt?: number; selo?: NomeGlifo; seloEm?: number; rotY?: number; rotX?: number; zoom?: [number, number] } = {}) =>
  def(() => {
    const d = useD();
    const { pos = 'center', selo, seloEm = 0.4, zoom = [1.02, 1.12] } = o;
    return (
      <>
        <CenaDoc src={src} pb={false} posicaoH={pos} zoomDe={zoom[0]} zoomPara={zoom[1]} />
        {selo ? (
          <Em x={1660} y={600}>
            <Surge atraso={Math.round(d * seloEm)} de={0.2}>
              <Icone3D nome={selo} tamanho={190} rot={8} />
            </Surge>
          </Em>
        ) : null}
      </>
    );
  });

/** Vídeo em tela cheia (respiro). */
const video = (src: string, inicio = 0, pos = 'center') => def(() => <CenaDoc src={src} video inicio={inicio} pb={false} posicaoH={pos} zoomDe={1.02} zoomPara={1.1} />);

/** Aviso: foto em TELA CHEIA + card de vidro (notificação) entrando à direita. */
const aviso = (src: string, icone: NomeGlifo, data: string, texto: string, pos = 'center') =>
  def(() => {
    const d = useD();
    return (
      <>
        <CenaDoc src={src} pb={false} posicaoH={pos} zoomDe={1.02} zoomPara={1.12} />
        <Em x={1380} y={560}>
          <Surge atraso={Math.round(d * 0.22)} de={0.85} subida={60}>
            <CardVidro largura={640} style={{ display: 'flex', alignItems: 'center', gap: 30, background: 'linear-gradient(160deg, rgba(30,30,30,0.9), rgba(12,12,12,0.9))' }}>
              <Icone3D nome={icone} tamanho={120} />
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 4, color: '#9a9a9a' }}>{data}</div>
                <div style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.15, marginTop: 6 }}>{texto}</div>
              </div>
            </CardVidro>
          </Surge>
        </Em>
      </>
    );
  });

/** Ícone 3D grande com anéis e selo opcional. */
const icone = (nome: NomeGlifo, selo?: NomeGlifo, seloEm = 0.4) =>
  def(() => {
    const d = useD();
    return (
      <Camera rotX={6} rotY={-5} zoomPara={1.08}>
        <Em x={CX} y={CY}>
          <div style={{ position: 'relative' }}>
            <Aneis raio={230} />
            <Surge>
              <Icone3D nome={nome} tamanho={320} />
            </Surge>
            {selo ? (
              <div style={{ position: 'absolute', right: -80, bottom: -70 }}>
                <Surge atraso={Math.round(d * seloEm)} de={0.2}>
                  <Icone3D nome={selo} tamanho={170} rot={8} />
                </Surge>
              </div>
            ) : null}
          </div>
        </Em>
      </Camera>
    );
  });

/** Número grande contando + rótulo (+ ícone ao lado, ou grade de pessoas embaixo). */
const numero = (para: number, o: { casas?: number; sufixo?: string; rotulo: string; ic?: NomeGlifo; grade?: boolean; de?: number }) =>
  def(() => {
    const d = useD();
    const fmt = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: o.casas ?? 0, maximumFractionDigits: o.casas ?? 0 });
    return (
      <Camera rotX={5} zoomPara={1.05}>
        <Em x={CX} y={o.grade ? 260 : CY - 20}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
            {o.ic ? (
              <Surge>
                <Icone3D nome={o.ic} tamanho={200} />
              </Surge>
            ) : null}
            <div style={{ textAlign: o.ic ? 'left' : 'center' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, justifyContent: o.ic ? 'flex-start' : 'center' }}>
                <Contador de={o.de ?? 0} para={para} inicio={4} fim={Math.min(36, Math.round(d * 0.55))} formatar={fmt} cor={BRANCO} tamanho={200} />
                {o.sufixo ? <span style={{ fontFamily: FONTE, fontWeight: 800, fontSize: 80, color: '#fff' }}>{o.sufixo}</span> : null}
              </div>
              <div style={{ fontFamily: FONTE, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: '#aaa', textTransform: 'uppercase', marginTop: 4 }}>{o.rotulo}</div>
            </div>
          </div>
        </Em>
        {o.grade ? (
          <Em x={CX} y={610}>
            <GradePessoas colunas={14} linhas={3} vermelhas={42} inicio={6} fim={Math.min(50, Math.round(d * 0.8))} tamanho={62} corAcesa={BRANCO} />
          </Em>
        ) : null}
      </Camera>
    );
  });

/** Ano rolando de `de` até `para`, com anéis e ícone de relógio. */
const ano = (de: number, para: number, rotulo: string) =>
  def(() => {
    const d = useD();
    return (
      <Camera rotX={5} zoomPara={1.06}>
        <Em x={CX} y={CY - 10}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 60 }}>
            <Surge>
              <Icone3D nome="relogio" tamanho={200} />
            </Surge>
            <div>
              <Contador de={de} para={para} inicio={4} fim={Math.min(30, Math.round(d * 0.6))} formatar={(n) => String(Math.round(n))} cor={BRANCO} tamanho={220} />
              <div style={{ fontFamily: FONTE, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: '#aaa', textTransform: 'uppercase' }}>{rotulo}</div>
            </div>
          </div>
        </Em>
      </Camera>
    );
  });

/** Receita/documento com foto da paciente. */
const receita = (o: { nome: string; novo?: string; riscar?: boolean; linha: string }) =>
  def(() => {
    const d = useD();
    return (
      <Camera rotY={6} rotX={4} zoomPara={1.08}>
        <Em x={CX} y={CY}>
          <Surge>
            <div style={{ transform: 'scale(1.15)' }}>
              <Documento titulo="Receita médica" rotulo="Paciente" nome={o.nome} novoNome={o.novo} digitarEm={Math.round(d * 0.45)} riscarEm={o.riscar ? Math.round(d * 0.5) : undefined} foto={FS('meninas-janela.jpg')} linhas={[o.linha]} destaque={BRANCO} />
            </div>
          </Surge>
        </Em>
      </Camera>
    );
  });

/** Fileira de ícones que aparecem um a um e recebem um X (o que foi tirado). */
const fileira = (nomes: NomeGlifo[]) =>
  def(() => {
    const frame = useCurrentFrame();
    const d = useD();
    const passo = Math.max(6, Math.floor((d * 0.8) / nomes.length));
    return (
      <Camera rotX={6} zoomPara={1.05}>
        <Em x={CX} y={CY}>
          <div style={{ display: 'flex', gap: 60 }}>
            {nomes.map((n, i) => {
              const off = frame > i * passo + passo * 0.6;
              return (
                <div key={n} style={{ position: 'relative', opacity: interpolate(frame, [i * passo + passo * 0.6, i * passo + passo], [1, 0.35], cl) }}>
                  <Surge atraso={i * passo}>
                    <Icone3D nome={n} tamanho={190} />
                  </Surge>
                  {off ? (
                    <div style={{ position: 'absolute', right: -30, bottom: -30 }}>
                      <Surge de={0.2}>
                        <Icone3D nome="x" tamanho={90} />
                      </Surge>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Em>
      </Camera>
    );
  });

const mapa = (no: React.ReactNode) => def(() => <>{no}</>);
/** Nome grande sobre a foto em tela cheia (no lugar do card de receita):
 *  `antes` some (desfoca) e `depois` vai sendo escrito letra por letra. */
const nome = (src: string, o: { pos?: string; antes?: string; depois?: string; rotulo?: string }) =>
  def(() => {
    const frame = useCurrentFrame();
    const d = useD();
    const tSome = Math.round(d * 0.35);
    const some = o.antes ? interpolate(frame, [tSome, tSome + 14], [0, 1], cl) : 1;
    const tEscreve = o.antes ? tSome + 12 : Math.round(d * 0.25);
    const letras = o.depois ? Math.floor(interpolate(frame, [tEscreve, tEscreve + o.depois.length * 4], [0, o.depois.length], cl)) : 0;
    const rot = interpolate(frame, [4, 16], [0, 1], cl);
    return (
      <>
        <CenaDoc src={src} pb={false} posicaoH={o.pos ?? 'center'} zoomDe={1.05} zoomPara={1.18} escuro={0.45} />
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', fontFamily: FONTE, color: '#fff', paddingBottom: 160 }}>
          {o.rotulo ? <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 8, color: '#bbb', textTransform: 'uppercase', opacity: rot, marginBottom: 10 }}>{o.rotulo}</div> : null}
          <div style={{ position: 'relative', height: 220, fontSize: 200, fontWeight: 900, letterSpacing: -4, textShadow: '0 10px 50px rgba(0,0,0,0.6)' }}>
            {o.antes ? <span style={{ opacity: 1 - some, filter: `blur(${some * 18}px)`, display: 'inline-block', transform: `scale(${1 - some * 0.1})` }}>{o.antes}</span> : null}
            {o.depois ? (
              <span style={{ position: o.antes ? 'absolute' : 'static', left: 0, right: 0, top: 0, textAlign: 'center' }}>
                {o.depois.slice(0, letras)}
                <span style={{ opacity: letras < o.depois.length && Math.floor(frame / 8) % 2 === 0 ? 1 : 0, fontWeight: 300 }}>|</span>
              </span>
            ) : null}
          </div>
        </AbsoluteFill>
      </>
    );
  });

/** Dono: "esses efeitos estão ficando muito tempo na tela". O gráfico aparece por no máx. `max` frames
 *  e depois a frase continua sobre uma foto/vídeo em tela cheia. */
const curto = (grafico: DefCena, depois: { src: string; video?: boolean; pos?: string; inicio?: number }, max = 66): DefCena =>
  def(() => {
    const d = useD();
    const g = Math.min(max, d);
    const G = grafico.C;
    return (
      <>
        <Sequence durationInFrames={g} layout="none">
          <G />
        </Sequence>
        {d > g ? (
          <Sequence from={g} layout="none">
            <CenaDoc src={depois.src} video={depois.video} inicio={depois.inicio ?? 0} pb={false} posicaoH={depois.pos ?? 'center'} zoomDe={1.04} zoomPara={1.14} />
          </Sequence>
        ) : null}
      </>
    );
  });

const AFEG: [[number, number], [number, number]] = [[59.5, 28.5], [75.5, 39.5]];
const CABUL = { lon: 69.17, lat: 34.53 };

const Pergunta: React.FC = () => (
  <Camera zoomPara={1.04} deriva={6}>
    <Em x={CX} y={CY}>
      <BalaoPergunta pergunta="qual regra te chocou mais?" />
    </Em>
  </Camera>
);
const Final: React.FC = () => (
  <Camera zoomPara={1.03} deriva={4}>
    <Em x={CX} y={430}>
      <div style={{ transform: 'scale(0.8)' }}>
        <CardSeguir trocaEm={40} antes="Inscrever-se" depois="Inscrito ✓" />
      </div>
    </Em>
  </Camera>
);

export const cenasTalibaDocShorts: Record<string, DefCena> = {
  // ABERTURA
  'a-01': nome(FS('meninas-janela.jpg'), { pos: 'center 40%', depois: 'Bibi', rotulo: 'Paciente' }),
  'a-02': foto(FS('rosto-coberto.jpg'), { pos: 'center 60%', zoom: [1.1, 1.2] }),
  'a-03': video(VS('hospital-corredor.mp4')),
  'a-04': curto(mapa(<Mapa area={AFEG} destaques={[{ id: PAIS.afeganistao }]} pinos={[{ lon: 67.11, lat: 36.71, nome: 'Balkh', inicio: 20 }, { ...CABUL, nome: 'Cabul', inicio: 32 }]} />), { src: VS('hospital-corredor.mp4'), video: true, inicio: 3 }),
  'a-05': curto(ano(2021, 2026, 'Uma regra de cada vez'), { src: VS('rua-cabul.mp4'), video: true }),
  'a-06': curto(ano(2026, 1996, 'Voltando no tempo'), { src: FS('talibas-cabul.jpg') }),
  // PARTE 1
  'p1-01': foto(FL('rua-soldados.jpg'), { pos: '20% center', selo: 'relogio' }),
  'p1-02': curto(fileira(['livro', 'tesoura', 'casa']), { src: FL('rua-soldados.jpg'), pos: '15% center' }),
  'p1-03': foto(FL('rua-soldados.jpg'), { pos: '85% center', selo: 'bandeira', rotY: -7 }),
  'p1-04': foto(FL('mulher-eleicao.jpg'), { pos: '75% 22%', selo: 'capelo' }),
  'p1-05': foto(FS('talibas-cabul.jpg'), { selo: 'relogio', seloEm: 0.55 }),
  // PARTE 2
  'p2-01': curto(mapa(<Mapa area={[[47, 22], [76, 40]]} destaques={[{ id: PAIS.catar, inicio: 2 }, { id: PAIS.afeganistao, inicio: 10 }]} pinos={[{ lon: 51.53, lat: 25.29, nome: 'Doha', inicio: 8 }, { ...CABUL, nome: 'Cabul', inicio: 30 }]} arco={{ de: [51.53, 25.29], para: [CABUL.lon, CABUL.lat], inicio: 12, fim: 40 }} />), { src: FS('humvee-cabul.jpg') }),
  'p2-02': foto(FS('humvee-cabul.jpg'), { selo: 'bandeira', rotY: -7 }),
  'p2-03': video(VS('aeroporto-talibas.mp4')),
  'p2-04': video(VL('evacuacao.mp4')),
  'p2-05': aviso(FS('talibas-cabul.jpg'), 'check', 'AGO 2021', '“Dessa vez vai ser diferente”'),
  'p2-06': curto(icone('relogio', 'x', 0.5), { src: VS('talibas-mercado.mp4'), video: true }),
  // PARTE 3
  'p3-01': aviso(FS('meninas-aula.jpg'), 'escola', 'SET 2021', 'Escola só até o 6º ano', 'center 45%'),
  'p3-02': foto(FS('meninas-aula.jpg'), { pos: 'center 45%', selo: 'casa', zoom: [1.05, 1.2] }),
  'p3-03': curto(numero(72, { sufixo: 'km', rotulo: 'Mais que isso, só com um homem', ic: 'carro' }), { src: VS('rua-cabul.mp4'), video: true, inicio: 1.5 }),
  'p3-04': aviso(FS('sala-cheia.jpg'), 'escola', 'MAR 2022', 'As escolas vão reabrir'),
  'p3-05': foto(FS('sala-cheia.jpg'), { selo: 'x', zoom: [1.05, 1.2] }),
  'p3-06': aviso(FS('rosto-coberto.jpg'), 'mulher', 'MAI 2022', 'Rosto coberto em público', 'center 60%'),
  'p3-07': aviso(FL('rua-soldados.jpg'), 'cadeado', 'NOV 2022', 'Parques e academias: proibido', '20% center'),
  'p3-08': aviso(FS('estudantes.jpg'), 'capelo', 'DEZ 2022', 'Universidade e ONGs: proibido', '62% center'),
  'p3-09': curto(numero(60000, { rotulo: 'Mulheres sem emprego', ic: 'tesoura' }), { src: FL('mulher-eleicao.jpg'), pos: '75% 22%' }),
  'p3-10': curto(numero(35, { sufixo: 'artigos', rotulo: 'Lei do vício e da virtude', ic: 'documento' }), { src: VS('talibas-mercado.mp4'), video: true, inicio: 1.5 }),
  'p3-11': foto(FS('menina-porta.jpg'), { pos: 'center 25%', selo: 'voz-riscada', seloEm: 0.3 }),
  'p3-12': aviso(FS('enfermeiras.jpg'), 'cruz', 'DEZ 2024', 'Enfermagem e parteira: proibido', '25% center'),
  'p3-13': curto(icone('janela', 'x', 0.45), { src: FS('meninas-janela.jpg'), pos: 'center 40%' }),
  'p3-14': aviso(FS('medico.jpg'), 'estetoscopio', '2026', 'Só com um homem da família junto', '60% center'),
  'p3-15': curto(icone('cruz', 'interrogacao', 0.55), { src: VS('hospital-corredor.mp4'), video: true, inicio: 1 }),
  // PARTE 4
  'p4-01': curto(numero(2600000, { rotulo: 'Meninas fora da escola', grade: true }), { src: FS('sala-cheia.jpg') }),
  'p4-02': curto(mapa(<Mapa area={AFEG} destaques={[{ id: PAIS.afeganistao }]} pinos={[{ lon: 70.9, lat: 34.9, nome: 'Kunar', inicio: 16 }]} zoomPara={1.2} />), { src: VL('pobreza.mp4'), video: true, inicio: 4 }),
  'p4-03': foto(FS('rosto-coberto.jpg'), { pos: 'center 60%', zoom: [1.2, 1.35] }),
  'p4-04': foto(FS('talibas-cabul.jpg'), { selo: 'x', seloEm: 0.3, rotY: -7 }),
  'p4-05': video(VL('pobreza.mp4')),
  'p4-06': curto(numero(21.9, { casas: 1, sufixo: 'milhões', rotulo: 'Precisam de ajuda para sobreviver' }), { src: VS('rua-cabul.mp4'), video: true, inicio: 2.5 }),
  'p4-07': curto(mapa(<Mapa area={[[44, 23], [76, 40]]} destaques={[{ id: PAIS.ira, cor: 'vermelho', inicio: 2 }, { id: PAIS.paquistao, cor: 'vermelho', inicio: 8 }, { id: PAIS.afeganistao, inicio: 14 }]} />), { src: VS('aeroporto-multidao.mp4'), video: true }),
  // PARTE 5
  'p5-01': foto(FL('tpi-haia.jpg'), { selo: 'balanca' }),
  'p5-02': curto(icone('balanca', 'mulher', 0.4), { src: FL('tpi-haia.jpg') }),
  'p5-03': curto(mapa(<Mapa area={[[25, 22], [150, 72]]} destaques={[{ id: PAIS.russia, cor: 'vermelho', inicio: 4 }, { id: PAIS.afeganistao, inicio: 18 }]} pinos={[{ lon: 37.6, lat: 55.75, nome: 'Moscou', inicio: 16 }, { ...CABUL, nome: 'Cabul', inicio: 28 }]} />), { src: FS('humvee-cabul.jpg'), pos: '30% center' }),
  'p5-04': curto(numero(1, { rotulo: 'País reconheceu o Talibã', ic: 'globo' }), { src: VS('talibas-mercado.mp4'), video: true, inicio: 2 }),
  'p5-05': video(VS('talibas-mercado.mp4')),
  'p5-06': foto(FS('humvee-cabul.jpg'), { selo: 'globo', rotY: 7 }),
  // PARTE 6
  'p6-01': foto(FS('estudantes.jpg'), { pos: '60% center' }),
  'p6-02': aviso(FS('meninas-aula.jpg'), 'casa', 'HOJE', 'Aulas escondidas, dentro de casa', 'center 45%'),
  'p6-03': curto(icone('cadeado'), { src: FS('estudantes.jpg'), pos: '60% center' }),
  'p6-04': foto(FS('meninas-janela.jpg'), { pos: 'center 40%', zoom: [1, 1.15] }),
  'p6-05': foto(FL('mulher-eleicao.jpg'), { pos: '75% 22%', selo: 'voz', seloEm: 0.5 }),
  'p6-06': foto(FL('mulher-eleicao.jpg'), { pos: '75% 22%', zoom: [1.15, 1.3] }),
  'p6-07': foto(FS('rosto-coberto.jpg'), { pos: 'center 60%', zoom: [1, 1.15] }),
  // FECHAMENTO
  'f-01': video(VS('rua-cabul.mp4')),
  'f-02': curto(fileira(['escola', 'capelo', 'tesoura', 'mulher', 'voz']), { src: FS('meninas-aula.jpg'), pos: 'center 45%' }),
  'f-03': nome(FS('meninas-janela.jpg'), { pos: 'center 40%', antes: 'Fatima', depois: 'Bibi' }),
  'f-04': curto(icone('interrogacao'), { src: FS('rosto-coberto.jpg'), pos: 'center 60%' }),
  'f-05': def(Pergunta),
  'f-06': def(Final),
};

import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, Em, FONTE, Surge, VERMELHO } from '../componentes/base';
import { Contador, FotoMoldura, Icone3D } from '../componentes/elementos';
import { Documento } from '../componentes/Documento';
import { BalaoPergunta, CardSeguir } from '../componentes/CardFinal';
import { DefCena } from '../Video';
import { NomeGlifo } from '../componentes/glifos';

// Regra do dono: cada cena = UM elemento grande, com foto real dentro. Sem ícones espalhados.
const IMG = '2026-11-29-taliba-mulheres/imagens/';
const CX = 540;
const CY = 740; // centro visual (acima da legenda)

const useD = () => useVideoConfig().durationInFrames;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Foto grande em moldura + selo vermelho (cadeado, X...) que entra no canto. */
const FotoComSelo: React.FC<{
  foto: string;
  largura?: number;
  altura?: number;
  posicao?: string;
  selo?: NomeGlifo;
  seloEm?: number; // fração da cena
  rotY?: number;
}> = ({ foto, largura = 900, altura = 1000, posicao = 'center', selo, seloEm = 0.4, rotY = 5 }) => {
  const d = useD();
  return (
    <Camera rotY={rotY} zoomPara={1.08}>
      <Em x={CX} y={CY}>
        <Surge>
          <FotoMoldura src={IMG + foto} largura={largura} altura={altura} posicao={posicao} />
        </Surge>
        {selo ? (
          <div style={{ position: 'absolute', right: -40, bottom: -60 }}>
            <Surge atraso={Math.round(d * seloEm)} de={0.2}>
              <Icone3D nome={selo} variante="vermelho" tamanho={230} rot={8} />
            </Surge>
          </div>
        ) : null}
      </Em>
    </Camera>
  );
};

const Abertura: React.FC = () => {
  const d = useD();
  const frame = useCurrentFrame();
  const apaga = interpolate(frame, [d * 0.6, d * 0.85], [0, 1], clamp);
  return (
    <Camera rotX={6} zoomDe={1.02} zoomPara={1.1}>
      <Em x={CX} y={CY}>
        <Surge>
          <FotoMoldura src={IMG + 'rosto-coberto.jpg'} largura={820} altura={1000} posicao="center 30%" />
        </Surge>
        {/* etiqueta com o nome, que se apaga */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -50,
            transform: 'translateX(-50%)',
            padding: '22px 60px',
            borderRadius: 26,
            background: 'linear-gradient(160deg, #2a2a2a, #141414)',
            border: '2px solid #3a3a3a',
            boxShadow: '0 30px 60px rgba(0,0,0,0.7)',
            fontFamily: FONTE,
            whiteSpace: 'nowrap',
            minWidth: 420,
            textAlign: 'center',
          }}
        >
          <div style={{ color: '#8d8d8d', fontSize: 26, fontWeight: 700, letterSpacing: 4 }}>NOME</div>
          <div style={{ position: 'relative', height: 76 }}>
            <span
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: '#fff',
                opacity: 1 - apaga,
                filter: `blur(${apaga * 16}px)`,
                display: 'inline-block',
                transform: `translateX(${apaga * 50}px)`,
              }}
            >
              Mariam
            </span>
            <span style={{ position: 'absolute', left: 0, right: 0, top: 0, fontSize: 64, fontWeight: 900, color: VERMELHO, opacity: apaga }}>?</span>
          </div>
        </div>
      </Em>
    </Camera>
  );
};

const Poder: React.FC = () => <FotoComSelo foto="talibas-cabul.jpg" largura={940} altura={860} posicao="40% center" rotY={-6} />;

const Escola: React.FC = () => <FotoComSelo foto="meninas-aula.jpg" largura={780} altura={1040} posicao="center 60%" selo="cadeado" seloEm={0.35} />;

const Milhoes: React.FC = () => {
  const d = useD();
  const frame = useCurrentFrame();
  const verm = interpolate(frame, [d * 0.15, d * 0.7], [0, 0.55], clamp);
  return (
    <Camera zoomDe={1} zoomPara={1.06}>
      <Em x={CX} y={CY + 60}>
        <Surge>
          <div style={{ position: 'relative' }}>
            <FotoMoldura src={IMG + 'sala-cheia.jpg'} largura={940} altura={900} posicao="center" />
            {/* tinta vermelha subindo sobre a sala */}
            <div style={{ position: 'absolute', inset: 9, borderRadius: 18, background: VERMELHO, mixBlendMode: 'multiply', opacity: verm }} />
          </div>
        </Surge>
      </Em>
      <Em x={CX} y={300}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 22, padding: '10px 44px', borderRadius: 34, background: 'rgba(0,0,0,0.75)' }}>
          <Contador de={0} para={2.6} inicio={4} fim={Math.round(d * 0.55)} formatar={(n) => n.toFixed(1).replace('.', ',')} tamanho={190} />
          <div style={{ fontFamily: FONTE, fontWeight: 800, fontSize: 70, color: '#fff' }}>milhões</div>
        </div>
      </Em>
    </Camera>
  );
};

const Universidade: React.FC = () => <FotoComSelo foto="estudantes.jpg" largura={940} altura={900} posicao="60% center" selo="x" seloEm={0.45} />;

const Enfermagem: React.FC = () => <FotoComSelo foto="enfermeiras.jpg" largura={940} altura={900} posicao="25% center" selo="cadeado" seloEm={0.45} rotY={-5} />;

const Voz: React.FC = () => <FotoComSelo foto="menina-porta.jpg" largura={620} altura={1020} posicao="100% center" selo="voz-riscada" seloEm={0.3} />;

const Medicos: React.FC = () => <FotoComSelo foto="medico.jpg" largura={940} altura={900} posicao="60% center" selo="x" seloEm={0.35} rotY={-5} />;

const Balkh: React.FC = () => {
  const d = useD();
  return (
    <Camera rotY={6} zoomPara={1.07}>
      <Em x={CX} y={CY}>
        <Surge>
          <div style={{ transform: 'scale(1.1)' }}>
            <Documento claro titulo="Receita médica" rotulo="Paciente" nome="Fatima" riscarEm={Math.round(d * 0.55)} foto={IMG + 'meninas-janela.jpg'} linhas={['Hospital — Mazar-i-Sharif, Balkh']} />
          </div>
        </Surge>
      </Em>
    </Camera>
  );
};

const Bibi: React.FC = () => {
  const d = useD();
  return (
    <Camera rotY={-4} zoomDe={1.04} zoomPara={1.12}>
      <Em x={CX} y={CY}>
        <Surge>
          <div style={{ transform: 'scale(1.1)' }}>
            <Documento titulo="Receita médica" rotulo="Paciente" nome="" novoNome="Bibi" digitarEm={Math.round(d * 0.4)} foto={IMG + 'meninas-janela.jpg'} linhas={['= "senhora"']} />
          </div>
        </Surge>
      </Em>
    </Camera>
  );
};

const Russia: React.FC = () => <FotoComSelo foto="humvee-cabul.jpg" largura={940} altura={860} posicao="35% center" />;

const Virada1: React.FC = () => <FotoComSelo foto="talibas-cabul.jpg" largura={900} altura={820} posicao="40% center" selo="alerta" seloEm={0.15} rotY={4} />;

const Virada2: React.FC = () => {
  const d = useD();
  const frame = useCurrentFrame();
  const verm = interpolate(frame, [d * 0.2, d * 0.5], [0, 0.6], clamp);
  const apaga = interpolate(frame, [d * 0.55, d * 0.95], [0, 1], clamp);
  return (
    <Camera zoomDe={1} zoomPara={1.1}>
      <Em x={CX} y={CY}>
        <div style={{ opacity: 1 - apaga * 0.85, filter: `blur(${apaga * 22}px)`, transform: `translateX(${apaga * 60}px)` }}>
          <Surge>
            <div style={{ position: 'relative' }}>
              <FotoMoldura src={IMG + 'meninas-janela.jpg'} largura={880} altura={1000} posicao="center" />
              <div style={{ position: 'absolute', inset: 9, borderRadius: 18, background: VERMELHO, mixBlendMode: 'multiply', opacity: verm }} />
            </div>
          </Surge>
        </div>
      </Em>
    </Camera>
  );
};

const Pergunta: React.FC = () => (
  <Camera zoomPara={1.04} deriva={6}>
    <Em x={CX} y={CY}>
      <BalaoPergunta pergunta="qual regra te chocou mais?" />
    </Em>
  </Camera>
);

const Final: React.FC = () => (
  <Camera zoomPara={1.03} deriva={4}>
    <Em x={CX} y={760}>
      <CardSeguir trocaEm={30} />
    </Em>
  </Camera>
);

export const cenasTalibaMulheres: Record<string, DefCena> = {
  abertura: { C: Abertura },
  poder: { C: Poder },
  escola: { C: Escola },
  milhoes: { C: Milhoes },
  universidade: { C: Universidade },
  enfermagem: { C: Enfermagem },
  voz: { C: Voz },
  medicos: { C: Medicos },
  balkh: { C: Balkh, claro: true },
  bibi: { C: Bibi },
  russia: { C: Russia },
  virada1: { C: Virada1 },
  virada2: { C: Virada2 },
  pergunta: { C: Pergunta },
  final: { C: Final },
};

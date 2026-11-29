import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, Em, Surge } from '../componentes/base';
import { Aneis, Contador, FotoMoldura, GradePessoas, Icone3D, TextoCircular } from '../componentes/elementos';
import { Documento } from '../componentes/Documento';
import { BalaoPergunta, CardSeguir } from '../componentes/CardFinal';
import { DefCena } from '../Video';
import { NomeGlifo } from '../componentes/glifos';

const IMG = '2026-11-29-taliba-mulheres/imagens/';
const CX = 540;
const CY = 760; // centro visual (acima da legenda)

const useD = () => useVideoConfig().durationInFrames;

const Abertura: React.FC = () => {
  const d = useD();
  return (
    <Camera rotX={8} zoomDe={1.02} zoomPara={1.1}>
      <Em x={CX} y={CY}>
        <Surge>
          <div style={{ transform: "scale(1.1)" }}><Documento titulo="Identidade" rotulo="Nome" nome="Mariam Ahmadi" apagarEm={Math.round(d * 0.62)} linhas={['Província: Cabul', 'Nascimento: 2004']} /></div>
        </Surge>
      </Em>
    </Camera>
  );
};

const Poder: React.FC = () => (
  <Camera rotY={-6} zoomPara={1.08}>
    <Em x={CX} y={CY}>
      <Surge>
        <FotoMoldura src={IMG + 'talibas-cabul.jpg'} largura={940} altura={860} posicao="40% center" />
      </Surge>
    </Em>
  </Camera>
);

/** Ícone principal + selo (cadeado/X) que entra depois. */
const IconeComSelo: React.FC<{ nome: NomeGlifo; selo: NomeGlifo; seloEm: number; armario?: boolean; satelites: NomeGlifo[] }> = ({
  nome,
  selo,
  seloEm,
  armario,
  satelites,
}) => (
  <Camera rotX={6} zoomPara={1.08}>
    <Em x={CX} y={CY}>
      {armario ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 700,
            height: 740,
            transform: 'translate(-50%,-50%)',
            borderRadius: 36,
            background: 'repeating-linear-gradient(90deg, #262626 0 128px, #1a1a1a 128px 130px)',
            boxShadow: '0 40px 90px rgba(0,0,0,0.8)',
          }}
        />
      ) : null}
      <Surge>
        <Icone3D nome={nome} tamanho={470} />
      </Surge>
      <div style={{ position: 'absolute', right: -90, bottom: -80 }}>
        <Surge atraso={seloEm} de={0.2}>
          <Icone3D nome={selo} variante="vermelho" tamanho={230} rot={8} />
        </Surge>
      </div>
    </Em>
  </Camera>
);

const Escola: React.FC = () => <IconeComSelo nome="escola" selo="cadeado" seloEm={Math.round(useD() * 0.35)} armario satelites={['livro', 'mulher']} />;

const Milhoes: React.FC = () => {
  const d = useD();
  return (
    <Camera zoomDe={1} zoomPara={1.05}>
      <Em x={CX} y={480}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
          <Contador de={0} para={2.6} inicio={4} fim={Math.round(d * 0.55)} formatar={(n) => n.toFixed(1).replace('.', ',')} />
          <div style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: '#fff' }}>milhões</div>
        </div>
      </Em>
      <Em x={CX} y={930}>
        <GradePessoas colunas={8} linhas={5} vermelhas={40} inicio={6} fim={Math.round(d * 0.8)} tamanho={78} />
      </Em>
    </Camera>
  );
};

const Universidade: React.FC = () => <IconeComSelo nome="capelo" selo="x" seloEm={Math.round(useD() * 0.45)} satelites={['livro', 'escola']} />;

const Enfermagem: React.FC = () => <IconeComSelo nome="cruz" selo="cadeado" seloEm={Math.round(useD() * 0.45)} satelites={['estetoscopio', 'capelo']} />;

const Voz: React.FC = () => {
  const d = useD();
  const frame = useCurrentFrame();
  const corta = Math.round(d * 0.3);
  return (
    <Camera zoomPara={1.08}>
      <Em x={CX} y={CY}>
        <div style={{ position: 'relative' }}>
          <Aneis cor={frame > corta ? 'rgba(229,57,53,0.35)' : 'rgba(255,255,255,0.2)'} raio={330} />
          <TextoCircular texto="SILÊNCIO • SILÊNCIO • SILÊNCIO • SILÊNCIO • " raio={390} />
          <Surge>
            <Icone3D nome={frame > corta ? 'voz-riscada' : 'voz'} variante={frame > corta ? 'vermelho' : 'branco'} tamanho={460} />
          </Surge>
        </div>
      </Em>
    </Camera>
  );
};

const Medicos: React.FC = () => <IconeComSelo nome="estetoscopio" selo="x" seloEm={Math.round(useD() * 0.35)} satelites={[]} />;

const Balkh: React.FC = () => {
  const d = useD();
  return (
    <Camera rotY={6} zoomPara={1.07}>
      <Em x={CX} y={CY}>
        <Surge>
          <div style={{ transform: "scale(1.1)" }}><Documento claro titulo="Receita médica" rotulo="Paciente" nome="Fatima" riscarEm={Math.round(d * 0.55)} icone="cruz" linhas={['Hospital — Mazar-i-Sharif, Balkh']} /></div>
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
          <div style={{ transform: "scale(1.1)" }}><Documento titulo="Receita médica" rotulo="Paciente" nome="" novoNome="Bibi" digitarEm={Math.round(d * 0.4)} icone="cruz" linhas={['= "senhora"']} /></div>
        </Surge>
      </Em>
    </Camera>
  );
};

const Russia: React.FC = () => (
  <Camera rotY={5} zoomPara={1.1}>
    <Em x={CX} y={CY}>
      <Surge>
        <FotoMoldura src={IMG + 'humvee-cabul.jpg'} largura={940} altura={860} posicao="35% center" />
      </Surge>
    </Em>
  </Camera>
);

const Virada1: React.FC = () => (
  <Camera zoomPara={1.05}>
    <Em x={CX} y={CY}>
      <Surge>
        <Icone3D nome="documento" tamanho={430} />
      </Surge>
      <div style={{ position: 'absolute', right: -90, top: -80 }}>
        <Surge atraso={10} de={0.2}>
          <Icone3D nome="alerta" variante="vermelho" tamanho={200} />
        </Surge>
      </div>
    </Em>
  </Camera>
);

const Virada2: React.FC = () => {
  const d = useD();
  const frame = useCurrentFrame();
  const verm = frame > d * 0.3;
  const apaga = interpolate(frame, [d * 0.5, d * 0.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Camera zoomDe={1} zoomPara={1.1}>
      <Em x={CX} y={CY}>
        <div style={{ opacity: 1 - apaga * 0.85, filter: `blur(${apaga * 22}px)`, transform: `translateX(${apaga * 60}px)` }}>
          <Surge>
            <Icone3D nome="mulher" tamanho={500} variante={verm ? 'vermelho' : 'branco'} />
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


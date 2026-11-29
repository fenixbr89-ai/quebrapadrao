// Tipos do roteiro e lógica de tempo (pura, sem React).

export type CenaRoteiro = {
  id: string;
  /** Texto falado nesta cena (grafia da legenda). */
  texto: string;
  /** Palavras destacadas em negrito branco (comparação sem acento/pontuação). */
  destaques?: string[];
  /** Palavras destacadas em negrito vermelho. */
  vermelhos?: string[];
  /** Descrição do visual (só documentação). */
  visual?: string;
};

export type Roteiro = {
  slug: string;
  titulo: string;
  pergunta: string;
  cenas: CenaRoteiro[];
};

export type PalavraTempo = { palavra: string; inicio: number; fim: number };

export type Timing = {
  palavras: PalavraTempo[];
  /** Duração do áudio em segundos (null = estimado, sem áudio). */
  duracaoAudio: number | null;
};

export type CenaTempo = {
  id: string;
  inicioFrame: number;
  duracaoFrames: number;
  /** Índices [palavraInicio, palavraFim) dentro de timing.palavras. */
  palavraInicio: number;
  palavraFim: number;
};

export const tokenizar = (texto: string): string[] =>
  texto.split(/\s+/).filter(Boolean);

export const normalizar = (p: string): string =>
  p
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9@.,]/g, '')
    .replace(/[.,]+$/g, '')
    .replace(/^[.,]+/g, '');

/** Tempos estimados (antes de existir narração): ~150 palavras/min + pausa no fim da frase. */
export const estimarTiming = (roteiro: Roteiro, palavrasPorMinuto = 150): Timing => {
  const porPalavra = 60 / palavrasPorMinuto;
  const palavras: PalavraTempo[] = [];
  let t = 0.3;
  for (const cena of roteiro.cenas) {
    for (const p of tokenizar(cena.texto)) {
      const dur = porPalavra * (0.6 + Math.min(p.length, 12) / 15);
      palavras.push({ palavra: p, inicio: t, fim: t + dur });
      t += dur;
    }
    t += 0.35;
  }
  return { palavras, duracaoAudio: null };
};

/** Início/duração de cada cena em frames, a partir dos tempos das palavras. */
export const calcularCenas = (roteiro: Roteiro, timing: Timing, fps = 30): CenaTempo[] => {
  const res: CenaTempo[] = [];
  let idx = 0;
  roteiro.cenas.forEach((cena, i) => {
    const n = tokenizar(cena.texto).length;
    const inicio = i === 0 ? 0 : Math.round(timing.palavras[idx].inicio * fps) - 3;
    res.push({ id: cena.id, inicioFrame: Math.max(0, inicio), duracaoFrames: 0, palavraInicio: idx, palavraFim: idx + n });
    idx += n;
  });
  const ultimaFala = timing.palavras[timing.palavras.length - 1]?.fim ?? 0;
  const fim = Math.round((Math.max(ultimaFala, timing.duracaoAudio ?? 0) + 1.5) * fps);
  res.forEach((c, i) => {
    const prox = i + 1 < res.length ? res[i + 1].inicioFrame : fim;
    c.duracaoFrames = Math.max(1, prox - c.inicioFrame);
  });
  return res;
};

export const duracaoTotal = (cenas: CenaTempo[]): number => {
  const u = cenas[cenas.length - 1];
  return u.inicioFrame + u.duracaoFrames;
};

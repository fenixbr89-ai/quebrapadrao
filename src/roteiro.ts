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

/**
 * Alinha as palavras do texto (grafia da legenda) com as transcritas (tempos da voz).
 * Saída tem exatamente textoPalavras.length itens. Palavras sem par recebem tempo
 * repartido no intervalo entre as vizinhas casadas (usando palavras transcritas que caiam ali).
 */
export const alinhar = (
  textoPalavras: string[],
  transcritas: PalavraTempo[],
): { palavras: PalavraTempo[]; divergencia: number; semPar: string[] } => {
  const a = textoPalavras.map(normalizar);
  const b = transcritas.map((p) => normalizar(p.palavra));
  const n = a.length;
  const m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      dp[i][j] = Math.min(dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1.5), dp[i - 1][j] + 1, dp[i][j - 1] + 1);
  const par: (number | null)[] = Array(n).fill(null);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      par[i - 1] = j - 1;
      i--;
      j--;
    } else if (dp[i][j] === dp[i - 1][j - 1] + 1.5) {
      i--;
      j--;
    } else if (dp[i][j] === dp[i - 1][j] + 1) i--;
    else j--;
  }
  const out: PalavraTempo[] = textoPalavras.map((p) => ({ palavra: p, inicio: 0, fim: 0 }));
  const semPar: string[] = [];
  let k = 0;
  while (k < n) {
    const pj = par[k];
    if (pj !== null) {
      out[k].inicio = transcritas[pj].inicio;
      out[k].fim = transcritas[pj].fim;
      k++;
      continue;
    }
    // trecho [k, f) sem par
    let f = k;
    while (f < n && par[f] === null) f++;
    const jAnt = k > 0 ? par[k - 1] : null;
    const jProx = f < n ? par[f] : null;
    const jIni = jAnt === null ? 0 : jAnt + 1;
    const jFim = jProx === null ? m : jProx; // exclusivo
    let t0: number;
    let t1: number;
    if (jFim > jIni) {
      t0 = transcritas[jIni].inicio;
      t1 = transcritas[jFim - 1].fim;
    } else {
      t0 = jAnt === null ? 0 : transcritas[jAnt].fim;
      t1 = jProx === null ? t0 + 0.4 * (f - k) : transcritas[jProx].inicio;
    }
    const lens = textoPalavras.slice(k, f).map((p) => p.length + 1);
    const tot = lens.reduce((x, y) => x + y, 0);
    let t = t0;
    for (let q = k; q < f; q++) {
      const dur = ((t1 - t0) * lens[q - k]) / tot;
      out[q].inicio = t;
      out[q].fim = t + dur;
      t += dur;
      semPar.push(textoPalavras[q]);
    }
    k = f;
  }
  return { palavras: out, divergencia: semPar.length / Math.max(1, n), semPar };
};

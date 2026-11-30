// Tipos do roteiro. Coordenadas em px no quadro 1080×1920 (x,y = centro do elemento).
// Texto da cena: **palavra** = destaque branco em negrito; ==palavra== = destaque vermelho.

export type Cor = 'branco' | 'vermelho';

type Base = {
	x?: number;
	y?: number;
	/** atraso de entrada, em fração da cena (0–1) */
	atraso?: number;
	rot?: number;
	/** desfoque (profundidade de campo) */
	blur?: number;
	opacidade?: number;
};

export type Elemento =
	| (Base & {t: 'foto'; src: string; w: number; h: number; pb?: boolean; oval?: boolean; semMoldura?: boolean; tilt?: number; pendente?: boolean; alt?: string})
	| (Base & {t: 'icone'; g: string; cor?: Cor; s?: number})
	| (Base & {t: 'satelites'; gs: string[]; semente?: number})
	| (Base & {t: 'alertas'; n: number; raio: number; g?: string; s?: number})
	| (Base & {t: 'numero'; valor: string; unidade?: string; cor?: Cor; s?: number; rotulo?: string})
	| (Base & {t: 'anel'; valor: string; unidade?: string; progresso: number; cor?: Cor; s?: number; rotulo?: string})
	| (Base & {t: 'grade'; total: number; vermelhos: number; g?: string; cols: number; s?: number; vermelhosNoInicio?: boolean})
	| (Base & {t: 'barras'; itens: {rotulo: string; valor: number; texto: string; cor?: Cor}[]; w?: number})
	| (Base & {t: 'linhaTempo'; marcos: {ano: string; texto: string; cor?: Cor}[]; w?: number})
	| (Base & {t: 'card'; titulo: string; texto?: string; g?: string; cor?: Cor; w?: number})
	| (Base & {t: 'texto'; txt: string; s?: number; cor?: Cor | 'cinza'; peso?: number; w?: number})
	| (Base & {t: 'circular'; txt: string; g: string; cor?: Cor; s?: number})
	| (Base & {t: 'medidor'; progresso: number; s?: number; rotulo?: string})
	| (Base & {t: 'aneis'; s?: number; cor?: Cor})
	| (Base & {t: 'raios'; s?: number})
	| (Base & {t: 'desenho'; d: string; w?: number; h?: number; p?: number})
	| (Base & {t: 'escala'; itens: {rotulo: string; valor: string; cor?: Cor}[]; h?: number; marcador?: number})
	| (Base & {t: 'final'; pergunta: string; seguindo?: boolean})
	| (Base & {t: 'balao'; pergunta: string});

export type Cena = {
	texto: string;
	visual: Elemento[];
	/** cena "clara" (fundo cinza) — no máximo uma por vídeo */
	clara?: boolean;
	/** fração de palavras já faladas no quadro do storyboard (padrão 0.75) */
	progressoStoryboard?: number;
};

export type Roteiro = {
	slug: string;
	titulo: string;
	pergunta: string;
	cenas: Cena[];
};

/** Tempos reais da narração (gerado por scripts/sincronizar.ts). Segundos. */
export type Timing = {
	duracaoAudio: number;
	divergencia: number;
	palavras: {palavra: string; cena: number; inicio: number; fim: number}[];
	cenas: {inicio: number; fim: number}[];
};

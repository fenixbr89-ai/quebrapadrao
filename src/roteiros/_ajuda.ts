import type {Cena, Cor, Elemento} from '../tipos';

// Atalhos para escrever roteiros curtos. Palco principal ≈ y 300–1250; legenda em y≈1330.

export const sat = (...gs: string[]): Elemento => ({t: 'satelites', gs});

export const ic = (g: string, o: Partial<{x: number; y: number; s: number; cor: Cor; atraso: number; blur: number; opacidade: number}> = {}): Elemento => ({
	t: 'icone',
	g,
	x: 540,
	y: 720,
	s: 300,
	...o,
});

export const icV = (g: string, o: Parameters<typeof ic>[1] = {}) => ic(g, {cor: 'vermelho', ...o});

export const foto = (
	src: string,
	o: Partial<{x: number; y: number; w: number; h: number; pb: boolean; oval: boolean; semMoldura: boolean; atraso: number; alt: string}> = {},
): Elemento => ({t: 'foto', src, x: 540, y: 700, w: 780, h: 540, ...o});

export const num = (valor: string, o: Partial<{x: number; y: number; s: number; cor: Cor; unidade: string; rotulo: string; atraso: number}> = {}): Elemento => ({
	t: 'numero',
	valor,
	x: 540,
	y: 720,
	...o,
});

export const txt = (t: string, o: Partial<{x: number; y: number; s: number; cor: Cor | 'cinza'; peso: number; w: number; atraso: number}> = {}): Elemento => ({
	t: 'texto',
	txt: t,
	x: 540,
	y: 720,
	...o,
});

export const des = (d: string, o: Partial<{x: number; y: number; w: number; h: number; p: number; atraso: number}> = {}): Elemento => ({
	t: 'desenho',
	d,
	x: 540,
	y: 720,
	w: 900,
	h: 900,
	...o,
});

export const card = (titulo: string, o: Partial<{texto: string; g: string; cor: Cor; x: number; y: number; w: number; atraso: number}> = {}): Elemento => ({
	t: 'card',
	titulo,
	x: 540,
	y: 720,
	...o,
});

/** Penúltima e última cenas fixas: pergunta (card com a logo, botão "Seguir") + "E segue o @quebra.padrao." ("Seguindo"). */
export const fechamento = (textoPergunta: string, _pergunta?: string): Cena[] => [
	{texto: textoPergunta, visual: [{t: 'final', pergunta: '', seguindo: false, x: 540, y: 700}], progressoStoryboard: 1},
	{texto: 'E segue o **@quebra.padrao.**', visual: [{t: 'final', pergunta: '', seguindo: true, x: 540, y: 700}], progressoStoryboard: 1},
];

/** Atalho: foto do próprio vídeo (videos/<slug>/imagens/<nome>.jpg). */
export const fotoDe = (slug: string) => (nome: string, o: Parameters<typeof foto>[1] = {}) => foto(`${slug}/imagens/${nome}.jpg`, o);

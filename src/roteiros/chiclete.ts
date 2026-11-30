import type {Roteiro} from '../tipos';
import {card, des, fechamento, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-chiclete';

const F = fotoDe(S);

export const chiclete: Roteiro = {
	slug: S,
	titulo: 'O que acontece se você engolir chiclete?',
	pergunta: 'quem te contou esse mito?',
	cenas: [
		{texto: 'Chiclete engolido ==não fica 7 anos== na sua barriga.', visual: [sat('candy', 'clock'), num('7 anos', {y: 700, s: 200, cor: 'vermelho'}), icV('x', {x: 840, y: 520, s: 140, atraso: 0.25})]},
		{texto: 'Esse é um dos **mitos** mais repetidos da infância.', visual: [sat('baby'), F('bola', {y: 680, alt: 'baby'})]},
		{texto: 'Mascar goma é antigo: os **maias** e os **astecas** já mascavam resina de árvore.', visual: [sat('trees'), ic('trees', {y: 720, s: 300})]},
		{texto: 'O nome vem de **chicle,** a seiva de uma árvore chamada sapoti.', visual: [card('Chicle', {texto: 'seiva da árvore sapoti', g: 'droplet', y: 720})]},
		{texto: 'Hoje, a maioria é feita de **borracha sintética.**', visual: [F('bola', {y: 680, alt: 'flask-conical'})]},
		{texto: 'O chiclete tem uma base de **borracha** que o corpo não digere.', visual: [F('chiclete', {y: 600, w: 700, h: 460, alt: 'candy'}), card('Goma-base', {texto: 'o corpo não digere', g: 'ban', cor: 'vermelho', y: 1010, atraso: 0.2})]},
		{texto: 'O açúcar e o sabor são absorvidos **normalmente.**', visual: [sat('candy'), ic('candy', {x: 420, y: 720, s: 260}), ic('check', {x: 700, y: 820, s: 160, atraso: 0.2})]},
		{texto: 'Mas não digerir não significa ==ficar preso.==', visual: [ic('lock-open', {y: 720, s: 300})]},
		{texto: 'O intestino empurra tudo para a frente com **ondas** de contração.', visual: [des('intestino', {y: 720})]},
		{texto: 'Esse movimento se chama **peristaltismo.**', visual: [des('intestino', {y: 720})]},
		{texto: 'Igual a sementes e fibras, que a gente também ==não digere.==', visual: [sat('wheat'), ic('wheat', {x: 330, y: 720, s: 200}), ic('candy', {x: 540, y: 720, s: 200}), ic('apple', {x: 750, y: 720, s: 200})]},
		{texto: 'Em poucos **dias,** o chiclete sai do corpo.', visual: [{t: 'linhaTempo', marcos: [{ano: 'Dia 1', texto: 'engoliu'}, {ano: 'Dia 2', texto: 'no intestino'}, {ano: 'Dia 3', texto: 'saiu', cor: 'vermelho'}], x: 540, y: 720}]},
		{texto: 'Não sete anos. **Alguns dias.**', visual: [{t: 'barras', itens: [{rotulo: 'Mito', valor: 2555, texto: '7 anos', cor: 'vermelho'}, {rotulo: 'Realidade', valor: 40, texto: 'poucos dias'}], x: 540, y: 720}]},
		{texto: 'O perigo é engolir ==muitos,== muitas vezes.', visual: [{t: 'grade', total: 24, vermelhos: 24, g: 'candy', cols: 6, x: 540, y: 720, s: 70}]},
		{texto: 'Médicos americanos descreveram crianças que engoliam **vários por dia.**', visual: [{t: 'grade', total: 30, vermelhos: 30, g: 'candy', cols: 6, x: 540, y: 720, s: 64}]},
		{texto: 'Médicos já relataram crianças com o intestino ==entupido== por isso.', visual: [sat('stethoscope'), ic('stethoscope', {y: 700, s: 300}), {t: 'alertas', n: 3, raio: 330, x: 540, y: 700, s: 110}]},
		{texto: 'Mas um chiclete engolido sem querer **não é** problema.', visual: [F('chiclete', {y: 680, alt: 'candy'}), ic('check', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		{texto: 'De vez em quando, não faz ==mal nenhum.== Só não vira hábito.', visual: [ic('check', {y: 720, s: 300})]},
		{texto: 'O mito provavelmente surgiu para as crianças ==pararem de engolir.==', visual: [sat('baby'), ic('message-circle-warning', {y: 720, s: 300})]},
		...fechamento('Quem te contou esse mito? **Comenta.**', 'quem te contou esse mito?'),
	],
};

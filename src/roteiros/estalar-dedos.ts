import type {Roteiro} from '../tipos';
import {des, fechamento, ic, icV, num, sat, fotoDe} from './_ajuda';

const S = '2026-11-30-estalar-dedos';

const F = fotoDe(S);

export const estalarDedos: Roteiro = {
	slug: S,
	titulo: 'Estalar os dedos faz mal?',
	pergunta: 'você estala os dedos?',
	cenas: [
		{texto: 'Estalar os dedos ==não== causa artrite.', visual: [sat('hand', 'bone'), F('maos', {y: 680, alt: 'hand'}), icV('x', {x: 860, y: 950, s: 150, atraso: 0.25})]},
		{texto: 'E aquele barulho não é **osso** batendo em osso.', visual: [sat('bone'), F('raio-x', {y: 660, w: 560, h: 700, pb: true, alt: 'bone'}), icV('ban', {x: 820, y: 960, s: 140, atraso: 0.2})]},
		{texto: 'Entre os ossos dos dedos existe um **líquido** que lubrifica a junta.', visual: [des('junta', {y: 720, p: 0})]},
		{texto: 'Quando você puxa ou dobra o dedo, a junta se **abre.**', visual: [des('junta', {y: 720, p: 0.5})]},
		{texto: 'A pressão cai e se forma uma **bolha** de gás dentro do líquido.', visual: [des('junta', {y: 720, p: 1})]},
		{texto: 'O ==estalo== é o som dessa bolha se formando.', visual: [sat('volume-2'), icV('volume-2', {y: 720, s: 300}), {t: 'aneis', x: 540, y: 720, s: 760, cor: 'vermelho'}]},
		{texto: 'Cientistas filmaram isso numa **ressonância** em 2015.', visual: [sat('scan'), ic('scan', {y: 700, s: 300}), num('2015', {y: 1000, s: 100})]},
		{texto: 'Por isso não dá para estalar o mesmo dedo de ==novo== logo em seguida.', visual: [ic('hand', {x: 420, y: 720, s: 260}), icV('ban', {x: 690, y: 830, s: 160, atraso: 0.2})]},
		{texto: 'O gás leva uns **20 minutos** para se dissolver.', visual: [{t: 'anel', valor: '20', unidade: 'minutos', progresso: 0.33, x: 540, y: 720, s: 500}]},
		{texto: 'E a artrite? Um médico americano testou ==nele mesmo.==', visual: [sat('stethoscope'), ic('stethoscope', {y: 720, s: 300})]},
		{texto: 'Por **60 anos,** ele estalou só os dedos da mão **esquerda.**', visual: [des('maos', {y: 720, p: 0.4})]},
		{texto: 'A direita ficou de **controle.**', visual: [des('maos', {y: 720, p: 1})]},
		{texto: 'No fim, as duas mãos estavam ==iguais.== Nenhuma artrite.', visual: [{t: 'barras', itens: [{rotulo: 'Mão esquerda (estalada)', valor: 0.02, texto: 'sem artrite'}, {rotulo: 'Mão direita', valor: 0.02, texto: 'sem artrite'}], x: 540, y: 720}], clara: true},
		{texto: 'Ele ganhou até um prêmio de ciência **divertida** por isso.', visual: [sat('trophy'), ic('trophy', {y: 720, s: 300}), {t: 'raios', x: 540, y: 720, s: 1000}]},
		{texto: 'Só vale atenção se o estalo vier com ==dor== ou inchaço.', visual: [F('artrite', {y: 680, alt: 'triangle-alert'}), icV('triangle-alert', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		...fechamento('Você estala os dedos? **Comenta.**', 'você estala os dedos?'),
	],
};

import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-torre-pisa';

const F = fotoDe(S);

export const torrePisa: Roteiro = {
	slug: S,
	titulo: 'Por que a Torre de Pisa não cai?',
	pergunta: 'você já tirou aquela foto segurando a torre?',
	cenas: [
		{texto: 'A **Torre de Pisa** só está de pé porque a obra ==parou.==', visual: [sat('landmark'), foto(`${S}/imagens/pisa.jpg`, {y: 680, w: 560, h: 780})]},
		{texto: 'A construção começou em **1173.**', visual: [sat('hammer'), F('pisa-antiga', {y: 620, w: 520, h: 680, pb: true, alt: 'landmark'}), num('1173', {y: 1100, s: 100})]},
		{texto: 'Ela é a torre do **sino** da catedral de Pisa.', visual: [F('pisa', {y: 680, w: 560, h: 780})]},
		{texto: 'No **terceiro andar,** ela já começou a ==inclinar.==', visual: [des('torre', {y: 720, p: 0.35})]},
		{texto: 'E pesa mais de **14 mil toneladas.**', visual: [num('14.500 t', {y: 700, s: 200})]},
		{texto: 'O chão ali é **mole:** argila, areia e água.', visual: [des('solo', {y: 720, p: 0})]},
		{texto: 'Aí veio a guerra, e a obra ficou parada por quase **100 anos.**', visual: [sat('swords'), ic('swords', {y: 560, s: 240}), num('100 anos', {y: 920, s: 130, unidade: 'de obra parada'})]},
		{texto: 'Esse tempo deixou o solo ==se firmar.==', visual: [des('solo', {y: 720, p: 1})]},
		{texto: 'Se tivessem terminado direto, ela teria ==caído.==', visual: [des('torre', {y: 720, p: 1.4}), icV('triangle-alert', {x: 820, y: 960, s: 140, atraso: 0.2})]},
		{texto: 'No total, a torre levou **199 anos** para ficar pronta.', visual: [{t: 'linhaTempo', marcos: [{ano: '1173', texto: 'início'}, {ano: '199 anos', texto: 'de obra', cor: 'vermelho'}, {ano: '1372', texto: 'fim'}], x: 540, y: 720}]},
		{texto: 'Os construtores ainda tentaram **disfarçar,**', visual: [des('torre', {y: 720, p: 0.7})]},
		{texto: 'fazendo os andares de cima mais altos de um lado. Ela ficou ==curvada.==', visual: [des('torre', {y: 720, p: 0.7})]},
		{texto: 'Em **1990,** a inclinação era tão grande que ela foi ==fechada.==', visual: [foto(`${S}/imagens/pisa.jpg`, {y: 640, w: 500, h: 700}), icV('lock', {x: 820, y: 960, s: 150, atraso: 0.25})]},
		{texto: 'O topo já estava mais de ==4 metros== fora do prumo.', visual: [des('torre', {y: 720, p: 1})]},
		{texto: 'Primeiro, colocaram **chumbo** na base, do lado oposto.', visual: [card('Contrapeso de chumbo', {texto: 'mais de 600 toneladas', g: 'weight', y: 720})]},
		{texto: 'E cabos de aço seguraram a torre durante a obra.', visual: [ic('cable', {y: 720, s: 300})]},
		{texto: 'Engenheiros tiraram terra de baixo do lado **mais alto.**', visual: [des('solo', {y: 720, p: 0.5})]},
		{texto: 'E ela voltou uns **45 centímetros.**', visual: [num('45 cm', {y: 720, s: 230})]},
		{texto: 'O suficiente para ficar segura por pelo menos **200 anos.**', visual: [{t: 'anel', valor: '200', unidade: 'anos', progresso: 1, x: 540, y: 720, s: 500}]},
		{texto: 'O erro que quase derrubou a torre virou o motivo da ==fama== dela.', visual: [F('turistas', {y: 680, w: 560, h: 760, alt: 'camera'})]},
		...fechamento('Você já tirou aquela foto segurando a torre? **Comenta.**', 'já tirou a foto segurando a torre?'),
	],
};

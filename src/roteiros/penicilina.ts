import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-penicilina';

const F = fotoDe(S);

export const penicilina: Roteiro = {
	slug: S,
	titulo: 'Como a penicilina foi descoberta?',
	pergunta: 'qual foi o melhor acidente da história?',
	cenas: [
		{texto: 'O primeiro antibiótico nasceu de uma ==bagunça.==', visual: [sat('pill', 'flask-conical'), F('penicillium', {y: 680, alt: 'pill'})]},
		{texto: 'Em **1928,** o cientista Alexander Fleming saiu de **férias.**', visual: [F('placa', {y: 640, w: 600, h: 680, pb: true, alt: 'flask-conical'}), num('1928', {y: 1100, s: 90})]},
		{texto: 'E deixou placas com **bactérias** em cima da bancada.', visual: [des('petri', {y: 720, p: 0})]},
		{texto: 'Quando voltou, uma delas estava ==mofada.==', visual: [des('petri', {y: 720, p: 0.5})]},
		{texto: 'Mas em volta do mofo, as bactérias tinham ==morrido.==', visual: [des('petri', {y: 720, p: 1})]},
		{texto: 'Aquele mofo produzia uma substância que ele chamou de **penicilina.**', visual: [sat('microscope'), des('petri', {y: 720, p: 1})]},
		{texto: 'O mofo era do gênero **Penicillium.** Daí o nome.', visual: [F('penicillium', {y: 680, alt: 'microscope'})]},
		{texto: 'Só que quase **ninguém** deu atenção.', visual: [ic('file-text', {y: 720, s: 300, opacidade: 0.6})]},
		{texto: 'Era difícil produzir e o remédio ==sumia== rápido.', visual: [ic('flask-conical', {x: 420, y: 720, s: 260}), icV('x', {x: 680, y: 830, s: 160, atraso: 0.2})]},
		{texto: 'Mais de **dez anos** depois, cientistas de **Oxford** retomaram a pesquisa.', visual: [sat('flask-conical'), {t: 'linhaTempo', marcos: [{ano: '1928', texto: 'descoberta'}, {ano: '10 anos', texto: 'esquecida', cor: 'vermelho'}, {ano: '1940', texto: 'Oxford'}], x: 540, y: 720}]},
		{texto: 'Eles testaram primeiro em ratos ==infectados.== Os tratados sobreviveram.', visual: [sat('rat'), ic('rat', {y: 700, s: 300}), ic('check', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'O primeiro paciente melhorou, mas o remédio ==acabou== e ele morreu.', visual: [ic('pill', {y: 700, s: 300}), icV('x', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Chegavam a recuperar penicilina da **urina** dos pacientes para usar de novo.', visual: [ic('flask-conical', {y: 720, s: 300})]},
		{texto: 'Aí veio a **Segunda Guerra,** e soldados morriam de infecção.', visual: [F('producao', {y: 680, pb: true, alt: 'syringe'})]},
		{texto: 'O melhor mofo foi achado num **melão** podre, num mercado americano.', visual: [sat('apple'), F('melao', {y: 680, alt: 'citrus'})]},
		{texto: 'Para o Dia D, em **1944,** já havia **milhões** de doses.', visual: [F('cartaz', {y: 600, w: 520, h: 680, alt: 'syringe'}), num('2,3 milhões', {y: 1080, s: 90, unidade: 'de doses'})]},
		{texto: 'Em **1945,** Fleming ganhou o **Nobel** de Medicina.', visual: [sat('award'), ic('award', {y: 720, s: 300}), {t: 'raios', x: 540, y: 720, s: 1000}]},
		{texto: 'Os antibióticos já salvaram ==centenas de milhões== de vidas.', visual: [{t: 'grade', total: 60, vermelhos: 0, cols: 10, x: 540, y: 720, s: 48}]},
		{texto: 'Hoje, o uso errado de antibióticos cria bactérias ==resistentes.==', visual: [ic('bug', {y: 700, s: 300}), icV('shield', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Tudo porque alguém ==não lavou== a louça antes de viajar.', visual: [des('petri', {y: 720, p: 1})]},
		...fechamento('Qual foi o melhor acidente da história? **Comenta.**', 'qual foi o melhor acidente da história?'),
	],
};

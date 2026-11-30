import type {Roteiro} from '../tipos';
import {card, des, fechamento, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-sem-dormir';

const F = fotoDe(S);

export const semDormir: Roteiro = {
	slug: S,
	titulo: 'O que acontece se você ficar sem dormir?',
	pergunta: 'quantas horas você dorme?',
	cenas: [
		{texto: 'Ficar **24 horas** sem dormir é como dirigir ==bêbado.==', visual: [sat('moon', 'car'), F('estrada', {y: 680, alt: 'car'}), icV('wine', {x: 860, y: 950, s: 150, atraso: 0.25})]},
		{texto: 'Com **17 horas** acordado, seus reflexos já pioram.', visual: [sat('clock'), {t: 'anel', valor: '17h', progresso: 17 / 24, x: 540, y: 720, s: 520, rotulo: 'acordado'}]},
		{texto: 'Com **24,** ficam parecidos com os de quem passou do ==limite do álcool.==', visual: [{t: 'anel', valor: '24h', progresso: 1, cor: 'vermelho', x: 540, y: 660, s: 480}, icV('wine', {x: 540, y: 1060, s: 140, atraso: 0.3})]},
		{texto: 'O cérebro começa a tirar **microcochilos:**', visual: [sat('brain', 'moon'), F('cerebro', {y: 680, pb: true, alt: 'brain'})]},
		{texto: 'apagões de poucos segundos que você ==nem percebe.==', visual: [des('apagoes', {y: 720})]},
		{texto: 'A memória falha: é dormindo que o cérebro **grava** o que aprendeu.', visual: [sat('book-open'), F('cerebro', {y: 680, pb: true, alt: 'brain'}), ic('save', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Durante o sono, o cérebro também faz uma **faxina.**', visual: [sat('sparkles'), F('cerebro', {y: 680, alt: 'brain'}), ic('sparkles', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Ele lava os resíduos que se acumulam enquanto você está acordado.', visual: [ic('brain', {y: 640, s: 280}), ic('droplets', {y: 980, s: 160, atraso: 0.2})]},
		{texto: 'O corpo produz mais **cortisol,** o hormônio do ==estresse.==', visual: [sat('activity'), card('Cortisol', {texto: 'hormônio do estresse', g: 'trending-up', cor: 'vermelho', y: 720})]},
		{texto: 'E mais **grelina,** o hormônio da **fome.**', visual: [card('Cortisol', {texto: 'hormônio do estresse', g: 'trending-up', cor: 'vermelho', y: 600}), card('Grelina', {texto: 'hormônio da fome', g: 'utensils', y: 860, atraso: 0.15})]},
		{texto: 'Por isso, quem dorme mal sente mais vontade de **comer.**', visual: [sat('cookie', 'pizza'), F('bocejo', {y: 680, alt: 'pizza'}), ic('pizza', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'A imunidade também ==cai:== quem dorme menos de 6 horas pega mais resfriado.', visual: [sat('thermometer'), num('4×', {y: 660, s: 230, cor: 'vermelho', unidade: 'mais chance de resfriado'})]},
		{texto: 'Depois de dois ou três dias, podem aparecer ==alucinações.==', visual: [sat('eye'), ic('eye', {y: 720, s: 300, blur: 2}), ic('eye', {x: 330, y: 560, s: 120, blur: 8, opacidade: 0.5}), ic('eye', {x: 770, y: 900, s: 120, blur: 8, opacidade: 0.5})]},
		{texto: 'A pessoa fica irritada, confusa e esquece até o que estava falando.', visual: [ic('brain', {y: 700, s: 300}), icV('circle-help', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Em **1964,** um estudante de 17 anos ficou **11 dias** acordado.', visual: [sat('calendar'), {t: 'linhaTempo', marcos: [{ano: 'Dia 1', texto: ''}, {ano: '…', texto: ''}, {ano: 'Dia 11', texto: '264 horas', cor: 'vermelho'}], x: 540, y: 720, w: 900}]},
		{texto: 'No fim, ele mal conseguia fazer contas ==simples.==', visual: [num('100 − 7 = ?', {y: 720, s: 150}), icV('circle-help', {x: 540, y: 960, s: 140, atraso: 0.3})]},
		{texto: 'Depois, ele dormiu quase **15 horas** seguidas.', visual: [sat('bed'), {t: 'anel', valor: '14h40', unidade: 'de sono', progresso: 1, x: 540, y: 720, s: 520}]},
		{texto: 'Um adulto precisa de **7 a 9 horas** de sono por noite.', visual: [sat('moon'), num('7 a 9 h', {y: 660, s: 200, unidade: 'por noite'}), ic('bed', {y: 1010, s: 150, atraso: 0.2})]},
		{texto: 'Hoje, o Guinness ==não aceita mais== esse recorde, por ser perigoso.', visual: [sat('trophy'), ic('trophy', {y: 700, s: 300}), icV('ban', {x: 720, y: 860, s: 160, atraso: 0.25})]},
		{texto: 'O sono não é tempo perdido. É **manutenção.**', visual: [sat('wrench', 'moon'), F('insonia', {y: 680, alt: 'bed'}), ic('wrench', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		...fechamento('Quantas horas você dorme por noite? **Comenta.**', 'quantas horas você dorme?'),
	],
};

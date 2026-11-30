import type {Roteiro} from '../tipos';
import {card, des, fechamento, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-tomada';

const F = fotoDe(S);

export const tomada: Roteiro = {
	slug: S,
	titulo: 'Por que a tomada brasileira é diferente?',
	pergunta: 'você ainda usa adaptador?',
	cenas: [
		{texto: 'A tomada de **três pinos** não foi inventada para te ==irritar.==', visual: [sat('plug', 'zap'), F('tomada', {y: 680, alt: 'tomada-br'})]},
		{texto: 'Antes dela, o Brasil tinha mais de **dez** tipos de tomada.', visual: [{t: 'grade', total: 12, vermelhos: 12, g: 'plug', cols: 4, x: 540, y: 720, s: 90}]},
		{texto: 'Tinha pino chato, pino redondo, três pinos em linha.', visual: [ic('plug', {x: 300, y: 720, s: 200}), ic('plug-zap', {x: 540, y: 720, s: 200}), ic('cable', {x: 780, y: 720, s: 200})]},
		{texto: 'Nada encaixava em ==nada.==', visual: [ic('plug', {x: 400, y: 720, s: 260}), icV('x', {x: 680, y: 820, s: 170, atraso: 0.2})]},
		{texto: 'Muita gente usava **adaptador** em cima de adaptador.', visual: [F('adaptadores', {y: 680, alt: 'plug'}), icV('flame', {x: 860, y: 950, s: 150, atraso: 0.25})]},
		{texto: 'Em **2011,** o padrão novo virou obrigatório nos aparelhos.', visual: [F('plugue', {y: 600, alt: 'plug'}), num('2011', {y: 1060, s: 110})]},
		{texto: 'A norma se chama **NBR 14136.**', visual: [num('NBR 14136', {y: 720, s: 150})]},
		{texto: 'E foi criada em **2002,** depois de anos de discussão.', visual: [{t: 'linhaTempo', marcos: [{ano: '2002', texto: 'norma criada'}, {ano: '2011', texto: 'obrigatória', cor: 'vermelho'}], x: 540, y: 720, w: 700}]},
		{texto: 'Ele tem três ideias de **segurança.**', visual: [sat('shield'), ic('shield-check', {y: 720, s: 300})]},
		{texto: 'Primeira: a tomada é **funda.**', visual: [des('tomadaCorte', {y: 720, p: 0.3})]},
		{texto: 'O pino entra antes de você conseguir ==encostar== no metal.', visual: [des('tomadaCorte', {y: 720, p: 1})]},
		{texto: 'Segunda: o pino do meio é o **terra.**', visual: [ic('tomada-br', {y: 720, s: 320}), {t: 'aneis', x: 540, y: 650, s: 300}]},
		{texto: 'Ele leva para o chão a energia que vazaria para o seu ==corpo.==', visual: [ic('person-standing', {x: 380, y: 720, s: 240}), icV('zap', {x: 660, y: 720, s: 200, atraso: 0.2})]},
		{texto: 'Mas só funciona se a casa tiver o fio terra ==ligado.==', visual: [ic('cable', {y: 720, s: 300}), icV('triangle-alert', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Muita casa antiga tem o buraco do terra, mas ==nenhum fio== atrás.', visual: [F('tomada', {y: 680, alt: 'tomada-br'}), icV('x', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		{texto: 'Terceira: tem **dois tamanhos** de pino.', visual: [des('pinos', {y: 720})]},
		{texto: 'O mais grosso é para aparelhos que puxam ==mais energia.==', visual: [card('Pino 4 mm', {texto: 'até 10 ampères', g: 'plug', y: 600}), card('Pino 4,8 mm', {texto: 'até 20 ampères', g: 'flame', cor: 'vermelho', y: 860})]},
		{texto: 'O modelo segue uma norma internacional que ==quase ninguém== adotou.', visual: [sat('globe'), ic('globe', {y: 720, s: 300})]},
		{texto: 'Só o Brasil e a **África do Sul** usam algo parecido.', visual: [ic('globe', {y: 720, s: 300})]},
		{texto: 'Por isso, a nossa tomada parece **única** no mundo.', visual: [ic('tomada-br', {y: 720, s: 320}), {t: 'raios', x: 540, y: 720, s: 1000}]},
		...fechamento('Você ainda usa adaptador? **Comenta.**', 'você ainda usa adaptador?'),
	],
};

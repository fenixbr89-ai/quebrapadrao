import type {Roteiro} from '../tipos';
import {card, des, fechamento, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-cocegas';

const F = fotoDe(S);

export const cocegas: Roteiro = {
	slug: S,
	titulo: 'Por que você não consegue fazer cócegas em si mesmo?',
	pergunta: 'onde você sente mais cócegas?',
	cenas: [
		{texto: 'Você não sente cócegas em si mesmo porque o cérebro ==sabe o futuro.==', visual: [sat('brain', 'hand'), F('cocegas', {y: 680, alt: 'brain'})]},
		{texto: 'Faz o teste agora: tenta fazer cócegas no seu **pé.**', visual: [sat('footprints'), ic('footprints', {y: 720, s: 300})]},
		{texto: 'Não funciona, ==né?==', visual: [icV('x', {y: 720, s: 300})]},
		{texto: 'Toda vez que você se mexe, o cérebro faz uma **previsão.**', visual: [{t: 'circular', txt: ' PREVISÃO • PREVISÃO • PREVISÃO • PREVISÃO •', g: 'brain', x: 540, y: 720, s: 640}]},
		{texto: 'Ele calcula exatamente o que você vai **sentir.**', visual: [des('previsao', {y: 720, p: 0.5})]},
		{texto: 'Quem faz isso é o **cerebelo,** na parte de trás da cabeça.', visual: [F('cerebelo', {y: 560, w: 640, h: 440, pb: true, alt: 'brain'}), des('cerebelo', {y: 1000, w: 460, h: 460})]},
		{texto: 'Quando o toque é igual ao previsto, o cérebro ==abaixa o volume.==', visual: [sat('volume-x'), ic('volume-1', {x: 420, y: 720, s: 260}), icV('arrow-down', {x: 690, y: 820, s: 170, atraso: 0.2})]},
		{texto: 'Por isso você não sente a própria roupa o dia todo.', visual: [sat('shirt'), ic('shirt', {y: 720, s: 300})]},
		{texto: 'A cócega precisa de **surpresa.**', visual: [F('pena', {y: 680, alt: 'zap'}), icV('zap', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		{texto: 'Quando outra pessoa encosta, o cérebro ==não consegue prever.==', visual: [F('cocegas', {y: 680, alt: 'hand'}), ic('circle-help', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Cientistas de Londres testaram isso com um **robô.**', visual: [sat('bot'), ic('bot', {y: 720, s: 300})]},
		{texto: 'A pessoa mexia uma alavanca, e o robô fazia cócegas nela mesma.', visual: [des('robo', {y: 720, p: 0.3})]},
		{texto: 'Sem atraso: **nada.**', visual: [{t: 'barras', itens: [{rotulo: 'Sem atraso', valor: 5, texto: 'nada'}, {rotulo: 'Atraso de 0,2 s', valor: 90, texto: 'cócegas', cor: 'vermelho'}], x: 540, y: 720}]},
		{texto: 'Com um atraso de só **0,2 segundo,** a cócega ==voltava.==', visual: [num('0,2 s', {y: 700, s: 230, cor: 'vermelho', unidade: 'de atraso'})]},
		{texto: 'O cérebro já não conseguia **acertar** a previsão.', visual: [des('previsao', {y: 720, p: 1})]},
		{texto: 'Os **pés** e as **axilas** estão entre as partes mais sensíveis.', visual: [ic('footprints', {x: 400, y: 720, s: 240}), ic('hand', {x: 690, y: 720, s: 240, atraso: 0.2})]},
		{texto: 'E rir de cócegas não quer dizer que a pessoa está ==gostando.==', visual: [F('cocegas', {y: 680, alt: 'laugh'})]},
		{texto: 'Muitas vezes, é só um **reflexo** de defesa.', visual: [icV('shield', {y: 720, s: 300})]},
		{texto: 'Até **ratos** riem com cócegas, num som que a gente não escuta.', visual: [sat('rat'), ic('rat', {y: 700, s: 300}), ic('ear-off', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Não é que você não sente. É que seu cérebro ==chega antes.==', visual: [card('Cérebro', {texto: 'previu e cancelou', g: 'brain', y: 600}), card('Toque', {texto: 'chegou atrasado', g: 'hand', cor: 'vermelho', y: 860, atraso: 0.15})]},
		...fechamento('Onde você sente mais cócegas? **Comenta.**', 'onde você sente mais cócegas?'),
	],
};

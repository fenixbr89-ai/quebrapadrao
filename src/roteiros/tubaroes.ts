import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-tubaroes';

const F = fotoDe(S);

export const tubaroes: Roteiro = {
	slug: S,
	titulo: 'Por que os tubarões não param de nadar?',
	pergunta: 'você sabia disso?',
	cenas: [
		{texto: 'Alguns tubarões ==morrem== se pararem de nadar.', visual: [sat('fish', 'waves'), foto(`${S}/imagens/tubarao-branco.jpg`, {y: 680}), icV('triangle-alert', {x: 860, y: 950, s: 150, atraso: 0.3})]},
		{texto: 'Existem mais de **500** espécies de tubarão no mundo.', visual: [sat('fish'), num('500+', {y: 660, s: 230, unidade: 'espécies de tubarão'})]},
		{texto: 'E não é por cansaço. É por falta de **ar.**', visual: [sat('wind'), ic('battery-low', {x: 340, y: 720, s: 220, opacidade: 0.35}), icV('wind', {x: 720, y: 720, s: 300})]},
		{texto: 'Como todo peixe, o tubarão respira o oxigênio da **água.**', visual: [sat('droplet', 'fish'), F('tubarao-nadando', {y: 680, alt: 'droplet'})]},
		{texto: 'A água entra pela boca e passa pelas **brânquias.**', visual: [des('tubaraoAgua', {y: 720, w: 960, h: 560})]},
		{texto: 'Muitos peixes bombeiam essa água mexendo a **boca.**', visual: [sat('fish'), F('cardume', {y: 680, alt: 'fish'})]},
		{texto: 'Mas o **tubarão-branco** não consegue fazer isso ==direito.==', visual: [foto(`${S}/imagens/tubarao-branco.jpg`, {y: 660, w: 720, h: 480}), icV('x', {x: 840, y: 930, s: 150, atraso: 0.25})]},
		{texto: 'Ele precisa nadar de boca aberta para a água **entrar.**', visual: [des('tubaraoAgua', {y: 720, w: 960, h: 560, p: 1})]},
		{texto: 'Ele passa a vida inteira em ==movimento.==', visual: [F('tubarao-nadando', {y: 680, alt: 'infinity'}), ic('infinity', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Se ele para, a água para. E o **oxigênio** ==também.==', visual: [des('tubaraoParado', {y: 720, w: 960, h: 560})]},
		{texto: 'E tem mais: o tubarão ==não tem== bexiga natatória,', visual: [sat('fish'), F('tubarao-branco', {y: 680}), icV('ban', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		{texto: 'a bolsa de **ar** que faz outros peixes boiarem.', visual: [des('bexiga', {y: 720})]},
		{texto: 'Parado, ele tende a ==afundar.==', visual: [sat('anchor'), des('afundando', {y: 720})]},
		{texto: 'Para compensar, ele tem um **fígado** enorme, cheio de óleo.', visual: [sat('droplet'), card('Fígado cheio de óleo', {texto: 'funciona como boia', g: 'droplet', y: 720})]},
		{texto: 'O fígado pode ser **um quarto** do peso do tubarão.', visual: [{t: 'anel', valor: '25%', unidade: 'do peso', progresso: 0.25, x: 540, y: 720, s: 520}]},
		{texto: 'E as nadadeiras funcionam como **asas** de avião.', visual: [ic('tubarao', {x: 400, y: 720, s: 240}), ic('plane', {x: 690, y: 720, s: 240, atraso: 0.2})]},
		{texto: 'Mas nem **todos** são assim.', visual: [sat('fish', 'shell'), ic('tubarao', {x: 300, y: 720, s: 220}), ic('tubarao', {x: 540, y: 720, s: 220}), icV('tubarao', {x: 780, y: 720, s: 220})]},
		{texto: 'O **tubarão-lixa** consegue descansar parado no fundo.', visual: [foto(`${S}/imagens/tubarao-lixa.jpg`, {y: 680}), ic('bed', {x: 860, y: 950, s: 140, atraso: 0.3})]},
		{texto: 'Ele bombeia a água com a boca, sem precisar nadar.', visual: [F('branquias', {y: 560, w: 700, h: 440, alt: 'fish'}), card('Tubarão-lixa', {texto: 'respira parado', g: 'check', y: 960, atraso: 0.2})]},
		{texto: 'E alguns descansam em **cavernas** com correnteza,', visual: [sat('waves'), des('caverna', {y: 720})]},
		{texto: 'onde a própria água entra pela **boca.**', visual: [des('caverna', {y: 720, p: 1})]},
		{texto: 'Ou seja: tubarão parado nem sempre é tubarão ==morto.== Depende da espécie.', visual: [F('tubarao-lixa', {y: 680}), ic('check', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		...fechamento('Você sabia que eles não podiam parar? **Comenta.**', 'você sabia disso?'),
	],
};

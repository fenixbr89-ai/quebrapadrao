import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-buraco-negro';

const F = fotoDe(S);

export const buracoNegro: Roteiro = {
	slug: S,
	titulo: 'O que existe dentro de um buraco negro?',
	pergunta: 'você entraria num buraco negro?',
	cenas: [
		{texto: 'Um **buraco negro** não é um ==buraco.==', visual: [sat('orbit', 'star', 'telescope'), des('buracoNegro', {y: 700, w: 860, h: 860})]},
		{texto: 'É muita matéria espremida num espaço **minúsculo.**', visual: [sat('atom', 'star'), F('galaxia-m87', {y: 640, alt: 'orbit'}), des('compressao', {y: 1060, w: 420, h: 420})]},
		{
			texto: 'Se a Terra virasse um, caberia numa bolinha de **9 milímetros.**',
			visual: [F('terra', {y: 560, w: 460, h: 460, alt: 'earth'}), txt('↓', {y: 860, s: 90, cor: 'cinza'}), num('9 mm', {y: 1040, s: 130})],
		},
		{texto: 'A gravidade ali é tão forte que nem a **luz** consegue sair.', visual: [sat('sun', 'zap'), des('luzPresa', {y: 720})]},
		{texto: 'Para escapar da Terra, um foguete precisa de **11 quilômetros** por segundo.', visual: [sat('rocket'), ic('rocket', {y: 560, s: 240}), num('11 km/s', {y: 920, s: 150, unidade: 'para escapar da Terra'})]},
		{texto: 'Num buraco negro, nem a luz, a **300 mil** por segundo, ==consegue.==', visual: [num('300.000 km/s', {y: 640, s: 120, unidade: 'velocidade da luz'}), icV('ban', {y: 960, s: 160, atraso: 0.2})]},
		{texto: 'A fronteira sem volta se chama **horizonte de eventos.**', visual: [des('horizonte', {y: 720})]},
		{texto: 'Lá dentro, as teorias preveem uma **singularidade:**', visual: [{t: 'aneis', x: 540, y: 720, s: 760}, des('singularidade', {y: 720, w: 500, h: 500})]},
		{texto: 'um ponto onde a física que a gente conhece ==para de funcionar.==', visual: [sat('atom', 'sigma'), ic('atom', {y: 680, s: 300}), icV('triangle-alert', {x: 720, y: 860, s: 150, atraso: 0.25})]},
		{texto: 'Perto dele, o tempo passa mais **devagar.**', visual: [sat('timer', 'hourglass'), {t: 'circular', txt: ' O TEMPO PASSA MAIS DEVAGAR • O TEMPO PASSA MAIS DEVAGAR •', g: 'hourglass', x: 540, y: 720, s: 640}]},
		{texto: 'Uma hora perto dele pode valer **anos** aqui na Terra.', visual: [card('Perto do buraco negro', {texto: '1 hora', g: 'hourglass', y: 600}), card('Aqui na Terra', {texto: 'anos', g: 'earth', cor: 'vermelho', y: 860, atraso: 0.2})]},
		{texto: 'E quem cai é esticado como um **espaguete.**', visual: [F('espaguete', {y: 680, w: 820, h: 560, alt: 'orbit'})]},
		{
			texto: 'A primeira foto de um buraco negro só saiu em **2019.**',
			visual: [sat('camera', 'telescope'), F('alma', {y: 520, w: 700, h: 420, alt: 'telescope'}), F('m87', {y: 980, w: 380, h: 380, atraso: 0.2}), {t: 'texto', txt: '2019', x: 840, y: 1180, s: 70}],
		},
		{texto: 'Ele fica a **55 milhões** de anos-luz daqui.', visual: [foto(`${S}/imagens/m87.jpg`, {w: 300, h: 300, x: 540, y: 470}), num('55 milhões', {y: 860, s: 150, unidade: 'de anos-luz'})]},
		{texto: 'E tem **6,5 bilhões** de vezes a massa do Sol.', visual: [ic('sun', {x: 540, y: 520, s: 200}), num('6,5 bi', {y: 860, s: 190, unidade: 'massas do Sol'})]},
		{texto: 'No centro da nossa galáxia também existe um: o **Sagitário A estrela.**', visual: [sat('star'), F('sgr-a', {y: 680, w: 620, h: 620, alt: 'orbit'})]},
		{texto: 'Ele tem uns **4 milhões** de vezes a massa do Sol.', visual: [F('sgr-a', {y: 500, w: 340, h: 340, alt: 'orbit'}), num('4 milhões', {y: 900, s: 140, unidade: 'massas do Sol'})]},
		{texto: 'Mas fica a **26 mil** anos-luz. Não tem ==perigo== pra gente.', visual: [num('26 mil', {y: 640, s: 180, unidade: 'anos-luz de distância'}), ic('shield-check', {y: 1000, s: 150, atraso: 0.2})]},
		{texto: 'Mesmo assim, ninguém nunca viu o lado de ==dentro.==', visual: [sat('eye-off'), F('sgr-a', {y: 680, w: 620, h: 620, alt: 'eye-off'}), icV('eye-off', {x: 840, y: 960, s: 140, atraso: 0.25})]},
		{texto: 'Porque nenhuma ==informação== consegue sair de lá.', visual: [des('buracoNegro', {y: 660, w: 600, h: 600}), icV('lock', {x: 540, y: 1040, s: 150, atraso: 0.2})]},
		{
			texto: 'Então a resposta honesta é: **ninguém sabe.**',
			visual: [
				des('buracoNegro', {y: 720, w: 520, h: 520}),
				ic('atom', {x: 220, y: 420, s: 140}),
				ic('hourglass', {x: 860, y: 420, s: 140}),
				ic('sun', {x: 180, y: 1000, s: 140}),
				icV('lock', {x: 900, y: 1000, s: 140}),
				ic('undo-2', {x: 540, y: 330, s: 120}),
			],
			progressoStoryboard: 1,
		},
		...fechamento('Você entraria num buraco negro? **Comenta.**', 'você entraria num buraco negro?'),
	],
};

import type {Roteiro} from '../tipos';
import {des, fechamento, foto, ic, icV, num, sat, txt, fotoDe} from './_ajuda';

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
		{texto: 'A fronteira sem volta se chama **horizonte de eventos.**', visual: [des('horizonte', {y: 720})]},
		{texto: 'Passou dali, não existe caminho de ==volta.==', visual: [sat('orbit'), ic('undo-2', {y: 640, s: 260}), icV('ban', {x: 700, y: 800, s: 150, atraso: 0.2})]},
		{texto: 'Lá dentro, as teorias preveem uma **singularidade:**', visual: [{t: 'aneis', x: 540, y: 720, s: 760}, des('singularidade', {y: 720, w: 500, h: 500})]},
		{texto: 'um ponto onde a física que a gente conhece ==para de funcionar.==', visual: [sat('atom', 'sigma'), ic('atom', {y: 680, s: 300}), icV('triangle-alert', {x: 720, y: 860, s: 150, atraso: 0.25})]},
		{texto: 'Perto dele, o tempo passa mais **devagar.**', visual: [sat('timer', 'hourglass'), {t: 'circular', txt: ' O TEMPO PASSA MAIS DEVAGAR • O TEMPO PASSA MAIS DEVAGAR •', g: 'hourglass', x: 540, y: 720, s: 640}]},
		{texto: 'E quem cai é esticado como um **espaguete.**', visual: [des('espaguete', {y: 720})]},
		{
			texto: 'A primeira foto de um buraco negro só saiu em **2019.**',
			visual: [sat('camera', 'telescope'), F('alma', {y: 520, w: 700, h: 420, alt: 'telescope'}), F('m87', {y: 980, w: 380, h: 380, atraso: 0.2}), {t: 'texto', txt: '2019', x: 840, y: 1180, s: 70}],
		},
		{texto: 'Ele fica a **55 milhões** de anos-luz daqui.', visual: [foto(`${S}/imagens/m87.jpg`, {w: 300, h: 300, x: 540, y: 470}), num('55 milhões', {y: 860, s: 150, unidade: 'de anos-luz'})]},
		{texto: 'E tem **6,5 bilhões** de vezes a massa do Sol.', visual: [ic('sun', {x: 540, y: 520, s: 200}), num('6,5 bi', {y: 860, s: 190, unidade: 'massas do Sol'})]},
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

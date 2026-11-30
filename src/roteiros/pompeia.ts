import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-pompeia';

const F = fotoDe(S);

export const pompeia: Roteiro = {
	slug: S,
	titulo: 'O que matou as pessoas de Pompeia?',
	pergunta: 'você visitaria Pompeia?',
	cenas: [
		{texto: 'Em Pompeia, quase ninguém morreu por causa da ==lava.==', visual: [sat('mountain', 'flame'), foto(`${S}/imagens/vesuvio.jpg`, {y: 680}), icV('x', {x: 860, y: 960, s: 140, atraso: 0.3})]},
		{texto: 'Era o ano **79,** no Império Romano.', visual: [sat('landmark'), F('ruinas', {y: 620, alt: 'landmark'}), num('79 d.C.', {y: 1060, s: 110})]},
		{texto: 'Pompeia era uma cidade rica, com uns **11 mil** habitantes.', visual: [F('ruinas', {y: 620, alt: 'landmark'}), num('11 mil', {y: 1060, s: 110, unidade: 'habitantes'})]},
		{texto: 'Pompeia ficava ao pé do **Vesúvio.** Ninguém sabia que era um **vulcão.**', visual: [F('vesuvio', {y: 560, w: 700, h: 440, alt: 'mountain'}), des('vulcao', {y: 1010, w: 500, h: 500, p: 0})]},
		{texto: 'Quando ele acordou, primeiro choveram **pedras** e cinzas.', visual: [des('vulcao', {y: 720, p: 0.5})]},
		{texto: 'A nuvem da erupção subiu mais de **30 quilômetros.**', visual: [num('30 km', {y: 660, s: 230, unidade: 'de altura'}), ic('cloud', {y: 1010, s: 150, atraso: 0.2})]},
		{texto: 'Muita gente fugiu nessa hora. E se ==salvou.==', visual: [sat('footprints'), ic('footprints', {y: 720, s: 300})]},
		{texto: 'Mas quem ficou enfrentou algo pior:', visual: [{t: 'alertas', n: 5, raio: 330, x: 540, y: 720, s: 120}]},
		{texto: 'uma ==nuvem== de gás e cinzas a centenas de graus,', visual: [des('vulcao', {y: 720, p: 1})]},
		{texto: 'descendo a montanha mais rápido que um ==carro.==', visual: [{t: 'medidor', progresso: 0.95, x: 540, y: 720, s: 560, rotulo: '+100 km/h'}]},
		{texto: 'As pessoas morreram em **minutos,** pelo calor e pelo ar ==irrespirável.==', visual: [icV('thermometer', {x: 400, y: 720, s: 260}), icV('wind', {x: 690, y: 820, s: 180, atraso: 0.2})]},
		{texto: 'A cidade ficou enterrada sob uns **6 metros** de cinzas.', visual: [des('camadasCinza', {y: 720})]},
		{texto: 'A cidade vizinha, **Herculano,** também foi destruída.', visual: [ic('landmark', {y: 720, s: 300}), icV('x', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'E foi esquecida por mais de **1.600 anos.**', visual: [F('escavacao', {y: 520, w: 640, h: 420, pb: true, alt: 'shovel'}), {t: 'linhaTempo', marcos: [{ano: '79', texto: 'erupção'}, {ano: '1.600 anos', texto: 'esquecida', cor: 'vermelho'}, {ano: '1748', texto: 'redescoberta'}], x: 540, y: 1000, w: 860}]},
		{texto: 'Com o tempo, os corpos sumiram e deixaram ==buracos== nas cinzas.', visual: [F('escavacao', {y: 680, pb: true, alt: 'shovel'})]},
		{texto: 'Os arqueólogos encheram esses buracos com **gesso.**', visual: [F('moldes', {y: 680, pb: true, alt: 'hand'})]},
		{texto: 'E reapareceram as **posições exatas** dos últimos segundos.', visual: [foto(`${S}/imagens/moldes.jpg`, {y: 680, pb: true})]},
		{texto: 'Até **pães** carbonizados foram achados dentro dos fornos.', visual: [ic('croissant', {y: 720, s: 300})]},
		{texto: 'Hoje, Pompeia recebe **milhões** de visitantes por ano.', visual: [F('ruinas', {y: 680, alt: 'users'})]},
		{texto: 'E o Vesúvio continua ==ativo.==', visual: [F('vesuvio', {y: 680, alt: 'mountain'}), icV('triangle-alert', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		{texto: 'Pompeia não foi coberta por lava. Foi ==congelada== no tempo.', visual: [foto(`${S}/imagens/moldes.jpg`, {y: 700, w: 500, h: 340, pb: true}), ic('hourglass', {x: 260, y: 440, s: 130}), icV('flame', {x: 820, y: 440, s: 130}), ic('mountain', {x: 260, y: 1000, s: 130}), icV('wind', {x: 820, y: 1000, s: 130})]},
		...fechamento('Você visitaria Pompeia? **Comenta.**', 'você visitaria Pompeia?'),
	],
};

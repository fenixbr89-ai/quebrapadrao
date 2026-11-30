import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-aviao-altitude';

const F = fotoDe(S);

export const aviaoAltitude: Roteiro = {
	slug: S,
	titulo: 'Por que o avião voa a 10 mil metros?',
	pergunta: 'janela ou corredor?',
	cenas: [
		{texto: 'O avião voa lá no alto para ==gastar menos.==', visual: [sat('plane', 'cloud'), foto(`${S}/imagens/aviao.jpg`, {y: 680})]},
		{texto: 'Um voo comercial costuma subir a uns **10 a 12 quilômetros.**', visual: [des('altitude', {y: 720, p: 1})]},
		{texto: 'São uns **35 mil pés,** a medida que os pilotos usam.', visual: [num('35.000 pés', {y: 700, s: 160})]},
		{texto: 'É mais alto que o **Monte Everest.**', visual: [F('everest', {y: 560, w: 700, h: 440, alt: 'mountain'}), {t: 'barras', itens: [{rotulo: 'Avião', valor: 11, texto: '~11 km'}, {rotulo: 'Everest', valor: 8.85, texto: '8,8 km', cor: 'vermelho'}], x: 540, y: 1030, w: 760}]},
		{texto: 'Lá em cima, o ar é **três vezes** mais ralo.', visual: [{t: 'barras', itens: [{rotulo: 'Ar no chão', valor: 3, texto: '100%'}, {rotulo: 'Ar a 11 km', valor: 1, texto: '~30%', cor: 'vermelho'}], x: 540, y: 720}]},
		{texto: 'Menos resistência, menos ==combustível.==', visual: [sat('fuel'), {t: 'medidor', progresso: 0.35, x: 540, y: 720, s: 560, rotulo: 'consumo'}]},
		{texto: 'E os motores a jato rendem ==mais== no ar frio.', visual: [ic('fan', {y: 720, s: 300})]},
		{texto: 'Também é acima da maioria das **nuvens** e tempestades.', visual: [des('altitude', {y: 720, p: 0.6})]},
		{texto: 'Menos turbulência, voo mais **tranquilo.**', visual: [sat('cloud-lightning'), F('janela', {y: 680, alt: 'plane'})]},
		{texto: 'Lá fora, a temperatura fica perto de ==menos 50 graus.==', visual: [icV('thermometer-snowflake', {x: 380, y: 720, s: 240}), num('−50 °C', {x: 720, y: 720, s: 140, cor: 'vermelho'})]},
		{texto: 'O ar da cabine chega a ficar mais **seco** que um deserto.', visual: [ic('sun', {y: 720, s: 300})]},
		{texto: 'E não daria para respirar.', visual: [icV('wind', {y: 720, s: 300}), icV('ban', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Por isso a cabine é **pressurizada,**', visual: [F('cabine', {y: 580, w: 700, h: 460, alt: 'plane'}), card('Cabine pressurizada', {texto: 'ar como a 2 mil metros', g: 'plane', y: 1010, atraso: 0.2})]},
		{texto: 'como se você estivesse numa montanha de uns **2 mil metros.**', visual: [num('~2.000 m', {y: 720, s: 190, unidade: 'é a "altitude" da cabine'})]},
		{texto: 'É por isso que o seu **ouvido** entope na subida e na descida.', visual: [ic('ear', {y: 720, s: 300})]},
		{texto: 'E o pacote de salgadinho ==incha== no avião.', visual: [ic('package', {y: 720, s: 300}), icV('arrow-up', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Mas também não dá para subir ==demais.==', visual: [ic('arrow-up', {y: 720, s: 300}), icV('triangle-alert', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Se o ar fica ralo demais, as asas e os motores ==perdem força.==', visual: [ic('plane', {y: 720, s: 300}), {t: 'alertas', n: 3, raio: 330, x: 540, y: 720, s: 110}]},
		{texto: 'O **Concorde** voava a **18 quilômetros,** mas gastava muito mais.', visual: [{t: 'barras', itens: [{rotulo: 'Concorde', valor: 18, texto: '18 km', cor: 'vermelho'}, {rotulo: 'Avião comum', valor: 11, texto: '11 km'}], x: 540, y: 720}]},
		{texto: 'Já aviões pequenos voam mais **baixo,** porque os motores não aguentam ar tão ralo.', visual: [F('aviao', {y: 680, alt: 'plane'})]},
		{texto: 'Dez mil metros é o **ponto certo** entre economia e segurança.', visual: [des('altitude', {y: 720, p: 1})]},
		...fechamento('Janela ou corredor? **Comenta.**', 'janela ou corredor?'),
	],
};

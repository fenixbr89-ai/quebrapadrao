import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-apollo-13';

const F = fotoDe(S);

export const apollo13: Roteiro = {
	slug: S,
	titulo: 'Como a Apollo 13 voltou para a Terra?',
	pergunta: 'você teria coragem de ir?',
	cenas: [
		{texto: 'A **Apollo 13** voltou para casa graças a ==fita adesiva.==', visual: [sat('rocket', 'moon'), F('filtro', {y: 680, pb: true, alt: 'rocket'})]},
		{texto: 'Em **1970,** três astronautas iam para a **Lua.**', visual: [sat('moon'), F('apollo13', {y: 640, w: 560, h: 720, alt: 'rocket'}), num('1970', {x: 860, y: 1060, s: 80})]},
		{texto: 'Seria a **terceira** viagem de pessoas até a Lua.', visual: [F('lua', {y: 680, w: 560, h: 560, alt: 'moon'}), num('3ª', {x: 860, y: 1000, s: 100})]},
		{texto: 'No terceiro dia, um tanque de oxigênio ==explodiu.==', visual: [foto(`${S}/imagens/modulo-danificado.jpg`, {y: 660, pb: true}), {t: 'alertas', n: 4, raio: 470, x: 540, y: 660}]},
		{texto: 'Um fio danificado dentro do tanque soltou uma ==faísca.==', visual: [icV('zap', {y: 720, s: 300})]},
		{texto: '"**Houston,** tivemos um ==problema.=="', visual: [F('controle', {y: 560, w: 700, h: 440, pb: true, alt: 'radio'}), card('Houston', {texto: 'tivemos um problema.', g: 'radio', cor: 'vermelho', y: 1000, atraso: 0.2})]},
		{texto: 'Eles estavam a mais de **300 mil** quilômetros da Terra.', visual: [sat('earth'), ic('earth', {y: 560, s: 260}), num('320 mil km', {y: 920, s: 130, unidade: 'da Terra'})]},
		{texto: 'Não dava para dar meia-volta. Eles tinham que contornar a **Lua.**', visual: [des('voltaLua', {y: 720})]},
		{texto: 'A nave principal começou a perder **energia** e **ar.**', visual: [sat('battery-low'), {t: 'medidor', progresso: 0.08, x: 540, y: 720, s: 560, rotulo: 'energia'}]},
		{texto: 'Então eles se mudaram para o **módulo lunar,**', visual: [F('tripulacao', {y: 560, w: 700, h: 440, alt: 'users'}), des('moduloBote', {y: 1010, w: 600, h: 600})]},
		{texto: 'feito para **duas** pessoas por ==dois dias.==', visual: [{t: 'grade', total: 3, vermelhos: 1, cols: 3, x: 540, y: 720, s: 140}]},
		{texto: 'Eles ficaram **quatro** dias. Em **três.**', visual: [{t: 'barras', itens: [{rotulo: 'Projetado para', valor: 2, texto: '2 dias'}, {rotulo: 'Usado por', valor: 4, texto: '4 dias', cor: 'vermelho'}], x: 540, y: 720}]},
		{texto: 'O pior problema foi o **gás carbônico** que eles mesmos respiravam.', visual: [sat('wind'), icV('wind', {y: 720, s: 300})]},
		{texto: 'O nível de gás carbônico subia a cada ==hora.==', visual: [{t: 'medidor', progresso: 0.9, x: 540, y: 720, s: 560, rotulo: 'CO₂'}]},
		{texto: 'Os filtros da nave eram **quadrados.** Os do módulo, ==redondos.==', visual: [des('quadradoRedondo', {y: 720})]},
		{texto: 'Engenheiros criaram uma gambiarra com **saco,** papelão e **fita.**', visual: [foto(`${S}/imagens/filtro.jpg`, {y: 680, pb: true}), ic('scissors', {x: 860, y: 960, s: 130, atraso: 0.25})]},
		{texto: 'E ensinaram os astronautas a fazer igual, ==pelo rádio.==', visual: [sat('radio'), F('controle', {y: 680, pb: true, alt: 'radio'}), ic('radio', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Com frio perto de **3 graus,** eles deram a volta na Lua.', visual: [F('lua', {y: 560, w: 520, h: 520, alt: 'moon'}), num('3 °C', {y: 1020, s: 130, unidade: 'dentro da nave'})]},
		{texto: 'E caíram no mar, **vivos,** seis dias depois da partida.', visual: [foto(`${S}/imagens/resgate.jpg`, {y: 680, pb: true}), ic('check', {x: 860, y: 960, s: 140, atraso: 0.25})]},
		{texto: 'O mundo inteiro acompanhou o resgate pela **TV.**', visual: [F('resgate', {y: 680, pb: true, alt: 'tv'})]},
		{texto: 'E eles bateram o recorde de humanos ==mais longe== da Terra.', visual: [num('400.171 km', {y: 700, s: 140, unidade: 'recorde até hoje'})]},
		{texto: 'A NASA chamou isso de **fracasso bem-sucedido.**', visual: [F('tripulacao', {y: 680, alt: 'trophy'}), ic('trophy', {x: 860, y: 950, s: 150, atraso: 0.2})]},
		...fechamento('Você teria coragem de ir? **Comenta.**', 'você teria coragem de ir?'),
	],
};

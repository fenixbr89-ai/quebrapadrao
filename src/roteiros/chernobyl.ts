import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-chernobyl';

const F = fotoDe(S);

export const chernobyl: Roteiro = {
	slug: S,
	titulo: 'Por que Chernobyl explodiu?',
	pergunta: 'qual erro foi o pior?',
	cenas: [
		{texto: 'Chernobyl explodiu durante um ==teste de segurança.==', visual: [sat('radiation', 'flask-conical'), foto(`${S}/imagens/chernobyl.jpg`, {y: 680, pb: true}), icV('radiation', {x: 860, y: 960, s: 140, atraso: 0.3})]},
		{texto: 'Era **26 de abril de 1986,** uma da manhã.', visual: [sat('moon'), num('1986', {y: 640, s: 230}), num('01:23', {y: 920, s: 100, unidade: '26 de abril'})]},
		{texto: 'Queriam saber se o reator aguentava uma **falta de energia.**', visual: [sat('zap'), F('sala-controle', {y: 680, pb: true, alt: 'zap-off'}), ic('zap-off', {x: 860, y: 950, s: 140, atraso: 0.25})]},
		{texto: 'Para o teste, ==desligaram== sistemas de proteção.', visual: [ic('shield', {x: 420, y: 720, s: 280}), icV('power-off', {x: 690, y: 840, s: 170, atraso: 0.2})]},
		{texto: 'E deixaram o reator numa potência ==baixa demais.==', visual: [{t: 'medidor', progresso: 0.1, x: 540, y: 720, s: 560, rotulo: 'potência'}]},
		{texto: 'Esse modelo tinha um defeito que quase **ninguém** conhecia.', visual: [sat('file-warning'), card('Reator RBMK', {texto: 'defeito escondido no projeto', g: 'triangle-alert', cor: 'vermelho', y: 720})]},
		{texto: 'E a equipe da madrugada ==nem tinha treinado== para aquele teste.', visual: [sat('users'), F('sala-controle', {y: 680, pb: true, alt: 'users'}), icV('triangle-alert', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Quando apertaram o botão de **desligar** tudo,', visual: [sat('hand'), ic('power', {y: 720, s: 320}), {t: 'aneis', x: 540, y: 720, s: 700}]},
		{texto: 'as barras de controle entraram com a ponta de ==grafite.==', visual: [des('barras', {y: 720})]},
		{texto: 'E, por alguns segundos, a potência ==subiu== em vez de cair.', visual: [{t: 'medidor', progresso: 1, x: 540, y: 720, s: 560, rotulo: 'potência'}]},
		{texto: 'Duas ==explosões== destruíram o reator **4.**', visual: [foto(`${S}/imagens/chernobyl.jpg`, {y: 660, pb: true}), {t: 'alertas', n: 4, raio: 470, x: 540, y: 660}]},
		{texto: 'A tampa do reator, de mais de **mil toneladas,** foi arremessada.', visual: [num('+1.000 t', {y: 660, s: 200, unidade: 'tampa do reator'}), icV('arrow-up', {y: 1000, s: 150, atraso: 0.2})]},
		{texto: 'Bombeiros foram apagar o fogo ==sem saber== da radiação.', visual: [sat('flame'), icV('flame', {x: 420, y: 720, s: 260}), icV('radiation', {x: 690, y: 830, s: 170, atraso: 0.2})]},
		{texto: 'A cidade vizinha só foi evacuada **36 horas** depois.', visual: [sat('bus'), F('pripyat', {y: 620, alt: 'bus'}), {t: 'anel', valor: '36h', progresso: 1, cor: 'vermelho', x: 540, y: 1080, s: 260}]},
		{texto: 'Quase **50 mil** pessoas deixaram tudo para trás.', visual: [{t: 'grade', total: 50, vermelhos: 50, cols: 10, x: 540, y: 720, s: 50}]},
		{texto: 'O mundo só soube quando a **Suécia** detectou radiação.', visual: [sat('globe'), ic('radar', {y: 700, s: 300}), icV('radiation', {x: 760, y: 900, s: 150, atraso: 0.25})]},
		{texto: 'No começo, o governo soviético tentou ==esconder== o acidente.', visual: [ic('eye-off', {y: 720, s: 300}), {t: 'alertas', n: 3, raio: 330, x: 540, y: 720, s: 110}]},
		{texto: 'Ainda hoje, **30 quilômetros** em volta são ==zona de exclusão.==', visual: [F('sarcofago', {y: 560, w: 700, h: 440, alt: 'radiation'}), des('zona', {y: 1020, w: 420, h: 420})]},
		{texto: 'Mas a natureza voltou: lobos, cavalos e ursos vivem lá hoje.', visual: [F('pripyat', {y: 680, alt: 'trees'}), ic('trees', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Sem gente por perto, a zona virou uma reserva ==acidental.==', visual: [sat('trees'), ic('trees', {y: 720, s: 320})]},
		{texto: '**Não foi só** um defeito.', visual: [foto(`${S}/imagens/chernobyl.jpg`, {y: 720, w: 460, h: 320, pb: true}), icV('triangle-alert', {x: 760, y: 900, s: 130})]},
		{
			texto: 'Foi um defeito, um teste ==arriscado== e regras ignoradas.',
			visual: [
				foto(`${S}/imagens/chernobyl.jpg`, {y: 720, w: 440, h: 300, pb: true}),
				icV('power-off', {x: 240, y: 460, s: 130}),
				ic('gauge', {x: 840, y: 460, s: 130}),
				icV('triangle-alert', {x: 220, y: 1000, s: 130}),
				ic('file-warning', {x: 860, y: 1000, s: 130}),
			],
		},
		...fechamento('Qual erro foi o pior? **Comenta.**', 'qual erro foi o pior?'),
	],
};

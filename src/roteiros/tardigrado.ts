import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-tardigrado';

const F = fotoDe(S);

export const tardigrado: Roteiro = {
	slug: S,
	titulo: 'Qual é o animal mais resistente do mundo?',
	pergunta: 'você conhecia esse bicho?',
	cenas: [
		{texto: 'O animal mais resistente do mundo mede ==meio milímetro.==', visual: [sat('microscope', 'bug'), foto(`${S}/imagens/tardigrado.jpg`, {y: 660, w: 760, h: 560, pb: true})]},
		{texto: 'É o **tardígrado,** também chamado de **urso-d’água.**', visual: [foto(`${S}/imagens/tardigrado.jpg`, {y: 640, w: 640, h: 480, pb: true}), ic('droplet', {x: 860, y: 950, s: 140, atraso: 0.25})]},
		{texto: 'Tem **oito** patas e vive até no musgo do seu quintal.', visual: [sat('leaf'), F('musgo', {y: 660, alt: 'leaf'}), num('8 patas', {y: 1080, s: 90})]},
		{texto: 'Existem mais de **1.300** espécies de tardígrado.', visual: [num('1.300+', {y: 660, s: 220, unidade: 'espécies'})]},
		{texto: 'Ele foi descoberto em **1773,** por um pastor alemão com um microscópio.', visual: [sat('microscope'), ic('microscope', {y: 600, s: 280}), num('1773', {y: 1000, s: 110})]},
		{texto: 'Ele aguenta ==menos 272 graus,== quase o zero absoluto.', visual: [sat('snowflake'), {t: 'escala', itens: [{rotulo: 'ele aguenta', valor: '150 °C', cor: 'vermelho'}, {rotulo: 'água ferve', valor: '100 °C'}, {rotulo: 'água congela', valor: '0 °C'}, {rotulo: 'ele aguenta', valor: '−272 °C', cor: 'vermelho'}], x: 540, y: 720, h: 760, marcador: 3}]},
		{texto: 'E também mais de **150 graus.**', visual: [{t: 'escala', itens: [{rotulo: 'ele aguenta', valor: '150 °C', cor: 'vermelho'}, {rotulo: 'água ferve', valor: '100 °C'}, {rotulo: 'água congela', valor: '0 °C'}, {rotulo: 'ele aguenta', valor: '−272 °C', cor: 'vermelho'}], x: 540, y: 720, h: 760, marcador: 0}]},
		{texto: 'Aguenta uma pressão **seis vezes** maior que a do fundo do oceano.', visual: [sat('waves', 'anchor'), {t: 'barras', itens: [{rotulo: 'Fundo do oceano', valor: 1, texto: '1×'}, {rotulo: 'Tardígrado aguenta', valor: 6, texto: '6×', cor: 'vermelho'}], x: 540, y: 720}]},
		{texto: 'E uma radiação ==mil vezes== maior que a que mataria um humano.', visual: [sat('radiation'), icV('radiation', {y: 680, s: 300}), num('1.000×', {y: 1020, s: 130})]},
		{texto: 'E aguenta até o **vácuo** do espaço, onde não existe ar.', visual: [sat('orbit'), ic('orbit', {y: 720, s: 300}), {t: 'aneis', x: 540, y: 720, s: 760}]},
		{texto: 'Em **2007,** foram levados para o **espaço** sem proteção nenhuma.', visual: [sat('rocket', 'star'), F('foguete', {y: 640, w: 560, h: 720, alt: 'rocket'}), num('2007', {x: 860, y: 1060, s: 80})]},
		{texto: 'E muitos voltaram ==vivos.==', visual: [ic('rocket', {x: 380, y: 720, s: 220, opacidade: 0.5}), ic('heart-pulse', {x: 680, y: 720, s: 300, atraso: 0.15})]},
		{texto: 'O segredo: quando o ambiente fica ruim, ele **seca.**', visual: [sat('sun'), ic('droplet', {x: 400, y: 720, s: 250}), icV('arrow-down', {x: 680, y: 720, s: 200, atraso: 0.2})]},
		{texto: 'Perde quase toda a água do corpo e vira uma bolinha chamada **tun.**', visual: [des('tun', {y: 720})]},
		{texto: 'Ele troca a água por uma espécie de **vidro** feito de açúcar e proteína.', visual: [card('Vidro de açúcar', {texto: 'no lugar da água', g: 'candy', y: 720})]},
		{texto: 'Esse vidro protege as células como uma ==armadura.==', visual: [icV('shield', {y: 720, s: 320}), {t: 'aneis', x: 540, y: 720, s: 760, cor: 'vermelho'}]},
		{texto: 'Cientistas já reviveram tardígrados que ficaram **30 anos** congelados.', visual: [sat('snowflake', 'calendar'), {t: 'linhaTempo', marcos: [{ano: '1983', texto: 'congelados'}, {ano: '30 anos', texto: 'no gelo', cor: 'vermelho'}, {ano: '2014', texto: 'acordaram'}], x: 540, y: 720}]},
		{texto: 'Em **2019,** uma sonda caiu na **Lua** levando tardígrados a bordo.', visual: [sat('moon'), ic('moon', {y: 640, s: 280}), num('2019', {y: 1000, s: 110})]},
		{texto: 'Com uma gota d’água, ele **acorda** e volta a andar.', visual: [F('tardigrado', {y: 680, w: 760, h: 560, pb: true}), ic('droplet', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Mas ele não é imortal: ativo, vive só alguns ==meses.==', visual: [sat('hourglass'), ic('hourglass', {y: 700, s: 300}), icV('calendar', {x: 760, y: 900, s: 150, atraso: 0.2})]},
		...fechamento('Você conhecia esse bicho? **Comenta.**', 'você conhecia esse bicho?'),
	],
};

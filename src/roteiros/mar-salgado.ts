import type {Roteiro} from '../tipos';
import {card, des, fechamento, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-mar-salgado';

const F = fotoDe(S);

export const marSalgado: Roteiro = {
	slug: S,
	titulo: 'Por que o mar é salgado?',
	pergunta: 'você já tinha pensado nisso?',
	cenas: [
		{texto: 'O sal do mar vem das ==pedras.==', visual: [sat('waves', 'mountain'), F('rocha', {y: 680, alt: 'mountain'})]},
		{texto: 'Tudo começa com a **chuva.**', visual: [sat('cloud-rain'), F('mar', {y: 680, alt: 'cloud-rain'}), ic('cloud-rain', {x: 860, y: 950, s: 140, atraso: 0.2})]},
		{texto: 'Ela cai levemente **ácida,** por causa do gás carbônico do ar.', visual: [ic('cloud-rain', {x: 400, y: 720, s: 260}), icV('flask-conical', {x: 700, y: 820, s: 170, atraso: 0.2})]},
		{texto: 'E, aos poucos, vai **desgastando** as rochas.', visual: [des('ciclo', {y: 720, p: 0.3})]},
		{texto: 'Os rios carregam esses minerais até o **mar.**', visual: [des('ciclo', {y: 720, p: 0.7})]},
		{texto: 'O principal sal que chega lá é o mesmo da sua cozinha: **cloreto de sódio.**', visual: [card('Cloreto de sódio', {texto: 'o sal de cozinha', g: 'cooking-pot', y: 720})]},
		{texto: 'Lá, a água ==evapora,== mas o sal fica.', visual: [des('ciclo', {y: 720, p: 1})]},
		{texto: 'Isso acontece há **bilhões** de anos.', visual: [sat('hourglass'), num('bilhões', {y: 700, s: 200, unidade: 'de anos acumulando sal'})]},
		{texto: 'Então por que os rios não são salgados?', visual: [ic('circle-help', {y: 720, s: 300})]},
		{texto: 'Porque a água deles está sempre **correndo** e se renovando.', visual: [sat('waves'), F('rio', {y: 680, alt: 'waves'})]},
		{texto: 'O mar não tem saída. Ele só ==acumula.==', visual: [ic('waves', {x: 420, y: 720, s: 260}), icV('lock', {x: 680, y: 830, s: 170, atraso: 0.2})]},
		{texto: 'Também entra sal pelas **fontes quentes** no fundo do oceano.', visual: [sat('flame'), F('fumarola', {y: 680, alt: 'flame'})]},
		{texto: 'Hoje, cada litro de água do mar tem uns **35 gramas** de sal.', visual: [F('salinas', {y: 600, w: 700, h: 460, alt: 'glass-water'}), num('35 g', {y: 1040, s: 140, unidade: 'de sal por litro'})]},
		{texto: 'O **Mar Morto,** que na verdade é um lago, é quase **10 vezes** mais salgado.', visual: [{t: 'barras', itens: [{rotulo: 'Oceano', valor: 3.5, texto: '3,5%'}, {rotulo: 'Mar Morto', valor: 34, texto: '34%', cor: 'vermelho'}], x: 540, y: 720}]},
		{texto: 'Ali, dá para **boiar** sem nenhum esforço.', visual: [ic('waves', {y: 720, s: 300})]},
		{texto: 'E beber água do mar faz ==mal:== o corpo gasta mais água para tirar o sal.', visual: [ic('glass-water', {y: 720, s: 300}), icV('x', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Se tirassem todo o sal do mar e espalhassem pelos continentes,', visual: [sat('globe'), ic('earth', {y: 720, s: 300})]},
		{texto: 'formaria uma camada de mais de ==150 metros== de altura.', visual: [{t: 'barras', itens: [{rotulo: 'Camada de sal', valor: 152, texto: '152 m', cor: 'vermelho'}, {rotulo: 'Prédio de 50 andares', valor: 150, texto: '150 m'}], x: 540, y: 720}]},
		{texto: 'O mar é salgado porque é o **fim da linha** da água do planeta.', visual: [des('ciclo', {y: 720, p: 1})]},
		...fechamento('Você já tinha pensado nisso? **Comenta.**', 'você já tinha pensado nisso?'),
	],
};

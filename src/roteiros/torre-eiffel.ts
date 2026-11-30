import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-torre-eiffel';

const F = fotoDe(S);

export const torreEiffel: Roteiro = {
	slug: S,
	titulo: 'Por que a Torre Eiffel quase foi demolida?',
	pergunta: 'qual monumento você salvaria?',
	cenas: [
		{texto: 'A **Torre Eiffel** foi feita para ser ==desmontada.==', visual: [sat('landmark', 'wrench'), foto(`${S}/imagens/torre-1889.jpg`, {y: 680, w: 600, h: 760, pb: true})]},
		{texto: 'Ela foi construída para a feira mundial de **1889,** em Paris.', visual: [F('construcao', {y: 620, pb: true, alt: 'landmark'}), num('1889', {y: 1060, s: 110})]},
		{texto: 'A obra levou só **dois anos** e usou **18 mil** peças de ferro.', visual: [sat('hammer'), F('construcao', {y: 560, w: 680, h: 460, pb: true, alt: 'hammer'}), num('18.038', {y: 1000, s: 130, unidade: 'peças de ferro'})]},
		{texto: 'Trabalharam uns **300 operários,** e só **um** morreu na obra.', visual: [{t: 'grade', total: 30, vermelhos: 1, cols: 6, x: 540, y: 720, s: 70}]},
		{texto: 'Ela é pintada a cada **7 anos,** com **60 toneladas** de tinta.', visual: [ic('paint-roller', {y: 640, s: 280}), num('60 t', {y: 1000, s: 120, unidade: 'de tinta'})]},
		{texto: 'Com **300 metros,** virou a construção mais alta do mundo.', visual: [{t: 'barras', itens: [{rotulo: 'Torre Eiffel (1889)', valor: 300, texto: '300 m'}, {rotulo: 'Pirâmide de Quéops', valor: 139, texto: '139 m'}, {rotulo: 'Cristo Redentor', valor: 38, texto: '38 m'}], x: 540, y: 720}]},
		{texto: 'E foi a mais alta do mundo por **41 anos.**', visual: [{t: 'linhaTempo', marcos: [{ano: '1889', texto: 'inauguração'}, {ano: '41 anos', texto: 'a mais alta', cor: 'vermelho'}, {ano: '1930', texto: 'perdeu o posto'}], x: 540, y: 720}]},
		{texto: 'Mas muita gente ==odiava== a torre.', visual: [sat('thumbs-down'), icV('thumbs-down', {y: 720, s: 300})]},
		{texto: 'Artistas famosos assinaram um ==protesto== contra ela.', visual: [card('Protesto dos artistas', {texto: '"inútil e monstruosa"', g: 'scroll-text', cor: 'vermelho', y: 720})]},
		{texto: 'E a licença dela valia só **20 anos.**', visual: [{t: 'anel', valor: '20', unidade: 'anos', progresso: 1, x: 540, y: 720, s: 500}]},
		{texto: 'Em **1909,** ela deveria ser ==demolida.==', visual: [foto(`${S}/imagens/torre-1889.jpg`, {y: 640, w: 480, h: 620, pb: true}), {t: 'alertas', n: 4, raio: 400, x: 540, y: 640}]},
		{texto: 'Então o Eiffel teve uma ideia: transformar a torre em **ciência.**', visual: [sat('lightbulb'), F('gustave', {y: 660, w: 560, h: 700, pb: true, alt: 'lightbulb'})]},
		{texto: 'Ele pagou uma **antena** de rádio no topo.', visual: [sat('radio-tower'), F('antena', {y: 660, w: 560, h: 720, alt: 'radio-tower'}), ic('radio-tower', {x: 860, y: 980, s: 140, atraso: 0.2})]},
		{texto: 'E a torre virou uma **antena militar** valiosa para a França.', visual: [ic('radio', {y: 720, s: 300})]},
		{texto: 'O Exército não podia ==perder== aquilo.', visual: [ic('shield', {x: 420, y: 720, s: 280}), ic('radio-tower', {x: 690, y: 820, s: 180, atraso: 0.2})]},
		{texto: 'A licença foi renovada por mais **70 anos.**', visual: [num('+70', {y: 700, s: 260, unidade: 'anos de licença'})]},
		{texto: 'Na Primeira Guerra, a antena dela interceptou mensagens dos ==inimigos.==', visual: [F('antena', {y: 660, w: 560, h: 720, alt: 'radio-tower'}), icV('radio', {x: 860, y: 980, s: 140, atraso: 0.2})]},
		{texto: 'E no calor, o ferro dilata: ela fica até **15 centímetros** mais alta.', visual: [ic('thermometer-sun', {y: 640, s: 260}), num('+15 cm', {y: 1000, s: 130})]},
		{texto: 'Hoje, ela recebe cerca de **6 milhões** de visitantes por ano.', visual: [sat('users'), F('torre-hoje', {y: 600, w: 520, h: 640, alt: 'users'}), num('6 milhões', {y: 1070, s: 100, unidade: 'de visitantes por ano'})]},
		{texto: 'O monumento mais famoso de Paris foi salvo por uma ==antena.==', visual: [foto(`${S}/imagens/torre-1889.jpg`, {y: 680, w: 460, h: 600, pb: true}), icV('radio-tower', {x: 790, y: 900, s: 150})]},
		...fechamento('Qual monumento você salvaria? **Comenta.**', 'qual monumento você salvaria?'),
	],
};

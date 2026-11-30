import type {Roteiro} from '../tipos';
import {card, des, fechamento, foto, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-mona-lisa';

const F = fotoDe(S);

export const monaLisa: Roteiro = {
	slug: S,
	titulo: 'Por que a Mona Lisa é tão famosa?',
	pergunta: 'vale a fila pra ver a Mona Lisa?',
	cenas: [
		{texto: 'A **Mona Lisa** ficou famosa porque foi ==roubada.==', visual: [sat('frame', 'search'), foto(`${S}/imagens/mona-lisa.jpg`, {y: 680, w: 560, h: 800})]},
		{texto: 'Até 1911, ela era só mais um quadro bonito do **Louvre.**', visual: [foto(`${S}/imagens/mona-lisa.jpg`, {y: 680, w: 420, h: 600, pb: true}), ic('landmark', {x: 840, y: 960, s: 130, atraso: 0.25})]},
		{texto: 'Leonardo da Vinci começou a pintar o quadro por volta de **1503.**', visual: [F('mona-lisa', {y: 640, w: 480, h: 680}), num('1503', {y: 1100, s: 90})]},
		{texto: 'E passou anos retocando, sem nunca entregar ao **cliente.**', visual: [ic('paintbrush', {y: 720, s: 300})]},
		{texto: 'Em **agosto de 1911,** numa segunda-feira, o museu estava fechado.', visual: [sat('calendar'), num('1911', {y: 700, s: 230, unidade: 'agosto'})]},
		{texto: 'Um ex-funcionário passou a noite escondido num **armário.**', visual: [sat('door-closed'), ic('door-closed', {y: 720, s: 300})]},
		{texto: 'De manhã, tirou o quadro da parede e saiu com ele debaixo do ==casaco.==', visual: [foto(`${S}/imagens/peruggia.jpg`, {y: 660, w: 560, h: 700, pb: true}), icV('shirt', {x: 840, y: 960, s: 140, atraso: 0.25})]},
		{texto: 'Ninguém notou por mais de **um dia.**', visual: [{t: 'anel', valor: '24h', unidade: 'sem ninguém notar', progresso: 1, x: 540, y: 720, s: 560}]},
		{texto: 'Quando notaram, virou ==escândalo== mundial.', visual: [sat('newspaper'), F('jornal', {y: 680, pb: true, alt: 'newspaper'}), {t: 'alertas', n: 4, raio: 420, x: 540, y: 680, s: 110}]},
		{texto: 'O rosto dela apareceu em jornais do mundo **inteiro.**', visual: [{t: 'grade', total: 20, vermelhos: 0, g: 'newspaper', cols: 5, x: 540, y: 720, s: 90}]},
		{texto: 'Até o **Picasso** foi interrogado pela polícia.', visual: [card('Pablo Picasso', {texto: 'interrogado como suspeito', g: 'search', cor: 'vermelho', y: 720})]},
		{texto: 'O poeta **Apollinaire** chegou a ser ==preso== por alguns dias.', visual: [icV('lock', {y: 720, s: 300})]},
		{texto: 'E milhares de pessoas fizeram fila para ver a parede ==vazia.==', visual: [F('parede', {y: 680, pb: true, alt: 'frame'})]},
		{texto: 'O quadro ficou sumido por mais de **dois anos.**', visual: [{t: 'linhaTempo', marcos: [{ano: '1911', texto: 'roubada', cor: 'vermelho'}, {ano: '2 anos', texto: 'sumida'}, {ano: '1913', texto: 'achada'}], x: 540, y: 720}]},
		{texto: 'O ladrão foi pego quando tentou ==vender== em Florença.', visual: [ic('banknote', {x: 400, y: 720, s: 260}), icV('lock', {x: 680, y: 820, s: 180, atraso: 0.2})]},
		{texto: 'Ele disse que queria devolver o quadro à **Itália.**', visual: [F('peruggia', {y: 660, w: 560, h: 700, pb: true})]},
		{texto: 'E pegou só alguns meses de ==prisão.==', visual: [{t: 'anel', valor: '7', unidade: 'meses', progresso: 0.58, x: 540, y: 720, s: 500}]},
		{texto: 'Quando ela voltou ao Louvre, já era o quadro mais **famoso do planeta.**', visual: [foto(`${S}/imagens/mona-lisa.jpg`, {y: 660, w: 520, h: 740}), {t: 'raios', x: 540, y: 660, s: 1100}]},
		{texto: 'Hoje, milhões fazem fila por um quadro de só **77 centímetros.**', visual: [F('louvre', {y: 600, alt: 'users'}), num('77 cm', {y: 1060, s: 110, unidade: 'de altura'})]},
		{texto: 'Hoje ela fica atrás de um **vidro à prova de balas.**', visual: [F('mona-lisa', {y: 680, w: 520, h: 740}), ic('shield', {x: 840, y: 980, s: 140, atraso: 0.2})]},
		...fechamento('Vale a fila para ver a Mona Lisa? **Comenta.**', 'vale a fila pra ver a Mona Lisa?'),
	],
};

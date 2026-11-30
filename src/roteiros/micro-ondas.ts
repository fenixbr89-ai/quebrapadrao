import type {Roteiro} from '../tipos';
import {card, des, fechamento, fotoDe, ic, icV, num, sat, txt} from './_ajuda';

const S = '2026-11-30-micro-ondas';

const F = fotoDe(S);

export const microOndas: Roteiro = {
	slug: S,
	titulo: 'Como o micro-ondas esquenta a comida?',
	pergunta: 'você já explodiu algo no micro-ondas?',
	cenas: [
		{texto: 'O micro-ondas ==não== esquenta a comida de dentro para fora.', visual: [sat('microwave', 'flame'), F('microondas', {y: 680, alt: 'microwave'}), icV('x', {x: 860, y: 950, s: 150, atraso: 0.25})]},
		{texto: 'Ele foi descoberto ==por acidente,== em **1945.**', visual: [sat('lightbulb'), num('1945', {y: 720, s: 230})]},
		{texto: 'Um engenheiro trabalhava perto de um aparelho de **radar.**', visual: [sat('radar'), F('magnetron', {y: 680, alt: 'radar'})]},
		{texto: 'E percebeu que o **chocolate** no bolso dele tinha ==derretido.==', visual: [sat('candy'), ic('candy', {y: 700, s: 300}), icV('flame', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'O primeiro forno tinha quase **2 metros** e pesava **340 quilos.**', visual: [F('radarange', {x: 380, y: 680, w: 440, h: 640, pb: true, alt: 'microwave'}), des('geladeira', {x: 760, y: 700, w: 420, h: 420})]},
		{texto: 'Custava milhares de dólares e ficava só em restaurantes e navios.', visual: [ic('banknote', {x: 400, y: 720, s: 260}), ic('ship', {x: 690, y: 820, s: 180, atraso: 0.2})]},
		{texto: 'O micro-ondas de casa só ficou popular nos anos **70.**', visual: [sat('house'), num('anos 70', {y: 720, s: 200})]},
		{texto: 'Ele emite ondas que fazem a **água** da comida vibrar.', visual: [des('ondas', {y: 720})]},
		{texto: 'São **bilhões** de vibrações por segundo.', visual: [num('2,45 bi', {y: 700, s: 200, unidade: 'vibrações por segundo'})]},
		{texto: 'Essa agitação vira **calor.**', visual: [sat('flame'), icV('flame', {y: 720, s: 320}), {t: 'raios', x: 540, y: 720, s: 1000}]},
		{texto: 'A frequência é de **2,45 gigahertz,** parecida com a do Wi-Fi.', visual: [num('2,45 GHz', {y: 640, s: 170}), ic('wifi', {y: 980, s: 150, atraso: 0.2})]},
		{texto: 'E a porta tem uma ==grade de metal== que segura as ondas lá dentro.', visual: [ic('grid-3x3', {y: 720, s: 300}), icV('shield', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'Mas as ondas só entram **poucos centímetros** na comida.', visual: [des('camadas', {y: 720, p: 0.35})]},
		{texto: 'O miolo esquenta depois, pelo calor que vem de **fora.**', visual: [des('camadas', {y: 720, p: 1})]},
		{texto: 'Por isso a borda ferve e o meio fica ==gelado.==', visual: [des('camadas', {y: 720, p: 0.6}), txt('gelado', {x: 540, y: 1140, s: 60, cor: 'vermelho'})]},
		{texto: 'E o prato **gira** porque as ondas formam pontos quentes e frios.', visual: [des('pratoGira', {y: 720})]},
		{texto: 'Já o **metal** reflete as ondas e pode soltar ==faíscas.==', visual: [sat('zap'), ic('utensils', {x: 420, y: 720, s: 260}), icV('zap', {x: 680, y: 820, s: 180, atraso: 0.2})]},
		{texto: 'E aquela história de que deixa a comida ==radioativa?== É mito.', visual: [icV('radiation', {y: 700, s: 300}), icV('x', {x: 760, y: 880, s: 150, atraso: 0.2})]},
		{texto: 'As ondas não ficam na comida. **Desligou, acabou.**', visual: [ic('power', {y: 720, s: 300})]},
		{texto: 'Uma barra de chocolate virou um ==eletrodoméstico== em quase toda casa.', visual: [ic('candy', {x: 340, y: 720, s: 220}), txt('→', {x: 540, y: 720, s: 110, cor: 'cinza'}), ic('microwave', {x: 740, y: 720, s: 260, atraso: 0.15})]},
		...fechamento('Você já explodiu alguma coisa no micro-ondas? **Comenta.**', 'você já explodiu algo no micro-ondas?'),
	],
};

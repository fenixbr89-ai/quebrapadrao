import type {Roteiro} from '../tipos';
import {buracoNegro} from './buraco-negro';
import {tubaroes} from './tubaroes';
import {semDormir} from './sem-dormir';
import {tardigrado} from './tardigrado';
import {chernobyl} from './chernobyl';
import {microOndas} from './micro-ondas';
import {chiclete} from './chiclete';
import {torreEiffel} from './torre-eiffel';
import {marSalgado} from './mar-salgado';
import {estalarDedos} from './estalar-dedos';
import {apollo13} from './apollo-13';
import {torrePisa} from './torre-pisa';
import {penicilina} from './penicilina';
import {cocegas} from './cocegas';
import {pompeia} from './pompeia';
import {aviaoAltitude} from './aviao-altitude';
import {tomada} from './tomada';
import {monaLisa} from './mona-lisa';

// 4 pedidos pelo dono + 14 da semana (ordem de postagem em temas/2026-semana-49.md)
export const ROTEIROS: Roteiro[] = [
	buracoNegro, tubaroes, semDormir, tardigrado,
	chernobyl, microOndas, chiclete, torreEiffel, marSalgado, estalarDedos, apollo13,
	torrePisa, penicilina, cocegas, pompeia, aviaoAltitude, tomada, monaLisa,
];

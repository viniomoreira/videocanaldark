// Câmera do Gage: um take contínuo por cena.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'gancho', why: 'close no Gage com a barra, recua para o corte', keys: [K(R.gancho, 'mechanic', 'MCU', 0, 2, 38, {push: 1.08}), K(T('gancho', 'continuou'), ['mechanic', 'man'], 'FS', 14, 5, 40, {move: 'pullpush', lead: 0.3, dur: 0.9})]},
  {name: 'explosao', why: 'obra, push no buraco quando explode', keys: [K(R.explosao, ['mechanic', 'man', 'oldman'], 'FS', 12, 6, 42, {push: 1.04}), K(T('explosao', 'quando'), 'mechanic', 'MS', -18, 4, 36, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.08})]},
  {name: 'barra', why: 'segue a barra até o rosto', keys: [K(R.barra, ['mechanic', 'man'], 'FS', 0, 4, 40, {push: 1.04}), K(T('barra', 'entrou'), 'mechanic', 'CU', 8, 2, 34, {move: 'pullpush', lead: 0.3, dur: 0.8, push: 1.1})]},
  {name: 'vivo', why: 'sobreviveu: plano médio com os colegas', keys: [K(R.vivo, 'mechanic', 'MS', -10, 3, 38, {push: 1.06}), K(T('vivo', 'conversando'), ['mechanic', 'man', 'oldman'], 'FS', 12, 5, 40, {move: 'arc', lead: 0.3, dur: 0.9})]},
  {name: 'mudanca', why: 'os amigos notam, Gage muda', keys: [K(R.mudanca, ['mechanic', 'man', 'oldman'], 'FS', 0, 5, 40, {push: 1.04}), K(T('mudanca', 'teria'), 'arms:mechanic', 'MCU', 0, 2, 36, {move: 'pullpush', lead: 0.3, dur: 0.8, push: 1.08})]},
  {name: 'fama', why: 'médico e cérebro', keys: [K(R.fama, ['magee', 'mechanic'], 'FS', -10, 5, 40, {push: 1.05}), K(T('fama', 'papel'), 'arms:magee', 'MCU', 10, 3, 36, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'ressalva', why: 'historiadores, recua devagar', keys: [K(R.ressalva, ['teacher', 'banker'], 'MS', 0, 4, 38, {push: 1.05}), K(T('ressalva', 'Talvez'), ['teacher', 'banker'], 'FS', 6, 6, 42, {move: 'pullpush', lead: 0.3, dur: 1.2, bump: 0.3})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

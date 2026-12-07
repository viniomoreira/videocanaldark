// Phineas Gage (1848): quem está onde em cada cena. Mundo: corte de rocha de uma ferrovia, trilhos ao longo de x, câmera olha para -z.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const GAGE = 'mechanic' as const, MATE1 = 'man' as const, MATE2 = 'oldman' as const, DOC = 'magee' as const, H1 = 'teacher' as const, H2 = 'banker' as const;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'gancho':
      P.push({who: GAGE, p: [0, 0, 0], ...seq(lf, [[0, 'idle', 'surprised'], [45, 'talk', 'neutral']]), talk: lf > 45, gaze: 'cam'});
      P.push({who: MATE1, p: [2.1, 0, -1.4], act: 'idle', expr: 'shock'});
      break;
    case 'explosao': {
      const boom = Math.round((T('explosao', 'explodiu') - T('explosao', 'Em')) * 30);
      P.push({who: GAGE, p: [-0.8, 0, 0], ...seq(lf, [[0, 'push', 'neutral'], [boom - 5, 'idle', 'neutral'], [boom, 'cheer', 'shock']]), gaze: [2.6, 1, -1.6]});
      P.push({who: MATE1, p: [-2.6, 0, -0.8], ...seq(lf, [[0, 'idle', 'neutral'], [boom, 'shrug', 'shock']])});
      P.push({who: MATE2, p: [1.6, 0, 0.6], ...seq(lf, [[0, 'talk', 'neutral'], [boom, 'slump', 'shock']])});
      break; }
    case 'barra':
      P.push({who: GAGE, p: [0, 0, 0], ...seq(lf, [[0, 'idle', 'shock'], [60, 'slump', 'worried']]), gaze: 'cam'});
      P.push({who: MATE1, p: [-2.2, 0, -0.6], act: 'idle', expr: 'shock'});
      break;
    case 'vivo':
      P.push({who: GAGE, p: [0, 0, 0], act: 'talk', expr: 'neutral', talk: true, gaze: [2, 1, 0]});
      P.push({who: MATE1, p: [2.0, 0, 0.2], act: 'idle', expr: 'worried'});
      P.push({who: MATE2, p: [-1.9, 0, -0.4], ...seq(lf, [[0, 'idle', 'shock'], [60, 'talk', 'worried']])});
      break;
    case 'mudanca': {
      const bad = Math.round((T('mudanca', 'impulsivo') - T('mudanca', 'Segundo')) * 30);
      P.push({who: GAGE, p: [0, 0, 0], ...seq(lf, [[0, 'idle', 'neutral'], [40, 'proud', 'happy'], [bad, 'flex', 'rage']]), gaze: 'cam'});
      P.push({who: MATE1, p: [2.0, 0, -0.3], ...seq(lf, [[0, 'cross', 'worried'], [bad, 'shrug', 'shock']])});
      P.push({who: MATE2, p: [-2.0, 0, -0.3], ...seq(lf, [[0, 'talk', 'worried'], [bad, 'cross', 'sad']]), talk: lf < bad});
      break; }
    case 'fama':
      P.push({who: DOC, p: [-0.6, 0, 0], ...seq(lf, [[0, 'idle', 'neutral'], [40, 'think', 'neutral'], [120, 'present', 'proud']]), gaze: [1.2, 1, 0]});
      P.push({who: GAGE, p: [1.8, 0, 0.3], act: 'idle', expr: 'neutral', view: 'front'});
      break;
    case 'ressalva':
      P.push({who: H1, p: [-1.2, 0, 0], ...seq(lf, [[0, 'talk', 'neutral'], [120, 'shrug', 'smug']]), talk: lf < 120});
      P.push({who: H2, p: [1.2, 0, 0], ...seq(lf, [[0, 'cross', 'neutral'], [100, 'think', 'worried']]), gaze: [-1.2, 1, 0]});
      P.push({who: GAGE, p: [-5 + Math.min(lf, 300) * 0.012, 0, -2.6], act: 'walk', expr: 'neutral', bg: true});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: [], meters: Mt, things: {}, clock: 0, nStoryCars: 0};
}

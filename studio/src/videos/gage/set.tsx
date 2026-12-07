// Cenário: corte de rocha de uma ferrovia em Vermont, 1848 (caixas, cilindros e esferas com material toon). Props animados: barra, explosão, cérebro.
import React from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {shotAt, cl, V3 as _V, type V3} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'gage/voice.mp3', bed: null};
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 18), sph = new THREE.SphereGeometry(1, 16, 12);
const M = (c: string, g = 0) => lookToon({color: c}, g);
const mats = typeof document === 'undefined' ? null as any : {
  grass: M('#6f8f4a'), dirt: M('#a8825a'), rock: M('#8a8478'), rockD: M('#6e695f'), wood: M('#7a4a2a'), iron: M('#3a3640', 1), rail: M('#8a8a92', 1),
  barrel: M('#9a6a3a'), hoop: M('#2b2a33'), cart: M('#8a5a32'), smoke: new THREE.MeshBasicMaterial({color: '#e8e2d8', transparent: true, opacity: 0.8, depthWrite: false}),
  fire: new THREE.MeshBasicMaterial({color: '#ffb040', transparent: true, opacity: 0.9, depthWrite: false}), brain: M('#e8a0b0'), table: M('#9a6a3a'), paper: M('#efe6d0'),
};
export const useSetData = () => mats;
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const B: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry}> = ({m, p, s, r = [0, 0, 0], g = box}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const ROD_L = 1.09;   // barra real: ~1,1 m, 3 cm de diâmetro
const Rod: React.FC<{a: V3; b: V3}> = ({a, b}) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return <mesh geometry={cyl} material={mats.iron} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[0.028, d.length() / 2, 0.028]} castShadow />; };
// cabeça do Gage em (0, ~1.05, 0): a barra entra sob a bochecha esquerda e sai pelo topo
const HEAD_IN: V3 = [-0.12, 0.88, 0.08], HEAD_OUT: V3 = [0.06, 1.55, 0.08];
export const SetBefore: React.FC<P> = ({f}) => {
  const s = mats && shotAt(f);
  return (<>
    <B m={mats.grass} p={[0, -0.05, 0]} s={[80, 0.1, 40]} />
    <B m={mats.dirt} p={[0, 0.0, 2.3]} s={[80, 0.02, 2.2]} />
    {[-0.55, 0.55].map((z) => <B key={z} m={mats.rail} p={[0, 0.07, 2.3 + z]} s={[80, 0.05, 0.06]} />)}
    {Array.from({length: 60}, (_, i) => -30 + i * 1.0).map((x) => <B key={x} m={mats.wood} p={[x, 0.025, 2.3]} s={[0.22, 0.04, 1.5]} />)}
    {/* paredes do corte de rocha */}
    <B m={mats.rock} p={[0, 3, -6]} s={[40, 6, 3]} /><B m={mats.rockD} p={[-4, 4.5, -4.4]} s={[7, 4, 1.5]} /><B m={mats.rock} p={[5, 3.5, -4.6]} s={[8, 3, 1.4]} />
    <B m={mats.rockD} p={[-11, 2.5, -2]} s={[6, 5, 7]} /><B m={mats.rock} p={[11, 3, -2]} s={[6, 6, 7]} />
    {/* barris de pólvora, carroça de bois */}
    {[[3.6, -1.6], [4.2, -1.1], [-3.8, -1.4]].map(([x, z], i) => <group key={i} position={[x, 0.3, z]}><mesh geometry={cyl} material={mats.barrel} scale={[0.28, 0.3, 0.28]} castShadow />{[-0.12, 0.12].map((y) => <mesh key={y} geometry={cyl} material={mats.hoop} position={[0, y, 0]} scale={[0.29, 0.03, 0.29]} />)}</group>)}
    <group position={[-6.5, 0, 1]}><B m={mats.cart} p={[0, 0.7, 0]} s={[2.2, 0.15, 1.2]} />{[-0.8, 0.8].map((x) => <mesh key={x} geometry={cyl} material={mats.wood} position={[x, 0.45, 0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.45, 0.06, 0.45]} castShadow />)}</group>
    {/* buraco na rocha */}
    <B m={mats.hoop} p={[3.0, 1.1, -3.55]} s={[0.22, 0.22, 0.1]} />
    {s && s.name === 'gancho' && <Rod a={HEAD_IN} b={HEAD_OUT} />}
  </>);
};
export const SetAfter: React.FC<P> = ({f, st}) => {
  const s = mats && shotAt(f); if (!s) return null;
  const lf = s.lf, out: React.ReactNode[] = [];
  const gx = st.people.find((p) => p.who === 'mechanic')?.p ?? [0, 0, 0];
  if (s.name === 'explosao') { const boom = Math.round((30 * 9.5) - 30 * 0); const t = lf - boom + 90;   // a explosão cai em "explodiu" (~9,6 s dentro da cena)
    if (t > 0 && t < 70) out.push(<mesh key="fire" geometry={sph} material={mats.fire} position={[3.0, 1.1, -3.3]} scale={0.4 + t * 0.03 * (t < 10 ? 2 : 0.2)} />, ...[0, 1, 2, 3].map((i) => <mesh key={'s' + i} geometry={sph} material={mats.smoke} position={[3.0 + i * 0.25 - 0.4, 1.1 + t * 0.03 + i * 0.2, -3.2]} scale={0.3 + t * 0.02} />)); }
  if (s.name === 'barra') { const u = cl(lf / 60), e = u * u * (3 - 2 * u), hit = lf >= 60;
    const tip: V3 = hit ? HEAD_IN : [3.0 + (HEAD_IN[0] + gx[0] - 3.0) * e, 1.1 + (HEAD_IN[1] - 1.1) * e + Math.sin(Math.PI * e) * 0.5, -3.3 + (0.08 - -3.3) * e];
    const dir = new THREE.Vector3(HEAD_OUT[0] - HEAD_IN[0], HEAD_OUT[1] - HEAD_IN[1], 0).normalize();
    const a: V3 = hit ? [HEAD_IN[0] + gx[0], HEAD_IN[1], HEAD_IN[2]] : [tip[0], tip[1], tip[2]], b: V3 = [a[0] + dir.x * ROD_L * 0.7, a[1] + dir.y * ROD_L * 0.7, a[2]];
    out.push(<Rod key="rod" a={a} b={b} />); }
  if (s.name === 'vivo') out.push(<Rod key="rod" a={[HEAD_IN[0] + gx[0], HEAD_IN[1], HEAD_IN[2]]} b={[HEAD_OUT[0] + gx[0], HEAD_OUT[1], HEAD_OUT[2]]} />);
  if (s.name === 'fama') out.push(<group key="br" position={[0.6, 0.95, 0.4]}><B m={mats.table} p={[0, -0.1, 0]} s={[1.0, 0.06, 0.6]} /><mesh geometry={sph} material={mats.brain} position={[0, 0.12, 0]} scale={[0.22, 0.16, 0.2]} castShadow /><B m={mats.table} p={[0, -0.5, 0]} s={[0.08, 0.8, 0.08]} /></group>);
  if (s.name === 'ressalva') out.push(<B key="doc" m={mats.paper} p={[0, 0.95, 0.3]} s={[0.7, 0.02, 0.5]} />);
  return <>{out}</>;
};

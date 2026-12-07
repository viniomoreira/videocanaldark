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
  grass: M('#8a9a62'), dirt: M('#a8825a'), rock: M('#a89c88'), rockD: M('#7d7466'), rockL: M('#c2b49c'), rockR: M('#8f6f58'), wood: M('#7a4a2a'), iron: M('#3a3640', 1), rail: M('#8a8a92', 1),
  barrel: M('#9a6a3a'), hoop: M('#2b2a33'), cart: M('#8a5a32'), smoke: new THREE.MeshBasicMaterial({color: '#e8e2d8', transparent: true, opacity: 0.8, depthWrite: false}),
  fire: new THREE.MeshBasicMaterial({color: '#ffb040', transparent: true, opacity: 0.9, depthWrite: false}), brain: M('#e8a0b0'), table: M('#9a6a3a'), paper: M('#efe6d0'),
};
const cvT = new Map<string, THREE.Material>();
const board = (key: string, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 512, h = 256) => { let m = cvT.get(key); if (!m) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; m = new THREE.MeshBasicMaterial({map: t, side: THREE.DoubleSide, toneMapped: false}); cvT.set(key, m); } return m; };
const txt = (g: CanvasRenderingContext2D, w: number, h: number, t: string, bg: string, fg: string) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = '#241726'; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = 120; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; while (g.measureText(t).width > w * 0.86) { fs -= 4; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; } g.fillText(t, w / 2, h / 2 + 6); };
const skullBoard = () => board('skull', (g, w, h) => { g.fillStyle = '#efe6d0'; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = '#241726'; g.strokeRect(7, 7, w - 14, h - 14);
  g.beginPath(); g.ellipse(210, 130, 110, 100, 0, 0, 7); g.fillStyle = '#fbf7ee'; g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = '#e8a0b0'; g.beginPath(); g.ellipse(160, 100, 52, 44, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#241726'; g.beginPath(); g.arc(150, 150, 14, 0, 7); g.fill(); g.setLineDash([14, 10]); g.lineWidth = 10; g.strokeStyle = '#d0342a'; g.beginPath(); g.moveTo(140, 190); g.lineTo(175, 60); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#d0342a'; g.font = '900 38px "Archivo Black", Impact, sans-serif'; g.textAlign = 'left'; g.fillText('LOBO FRONTAL', 300, 90); g.fillStyle = '#241726'; g.font = '900 30px "Archivo Black", Impact, sans-serif'; g.fillText('barra: 1,1 m', 300, 150); g.fillText('6 kg', 300, 195); }, 640, 320);
export const useSetData = () => mats;
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const B: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3; g?: THREE.BufferGeometry}> = ({m, p, s, r = [0, 0, 0], g = box}) => <mesh geometry={g} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const ROD_L = 1.09;   // barra real: ~1,1 m, 3 cm de diâmetro
const Rod: React.FC<{a: V3; b: V3}> = ({a, b}) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return <mesh geometry={cyl} material={mats.iron} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q} scale={[0.028, d.length() / 2, 0.028]} castShadow />; };
// cabeça do Gage em (0, ~1.05, 0): a barra entra sob a bochecha esquerda e sai pelo topo
const HEAD_IN: V3 = [-0.24, 0.8, 0.09], HEAD_OUT: V3 = [0.16, 1.55, -0.09], HEAD_MID: V3 = [-0.04, 1.18, 0];
const RodThrough: React.FC<{dx?: number}> = ({dx = 0}) => <><Rod a={[HEAD_IN[0] + dx, HEAD_IN[1], 0.09]} b={[HEAD_MID[0] + dx, HEAD_MID[1], 0.09]} /><Rod a={[HEAD_MID[0] + dx, HEAD_MID[1], -0.09]} b={[HEAD_OUT[0] + dx, HEAD_OUT[1], -0.09]} /></>;
export const SetBefore: React.FC<P> = ({f}) => {
  const s = mats && shotAt(f);
  return (<>
    <B m={mats.grass} p={[0, -0.05, 0]} s={[80, 0.1, 40]} />
    <B m={mats.dirt} p={[0, 0.0, 2.3]} s={[80, 0.02, 2.2]} />
    {[-0.55, 0.55].map((z) => <B key={z} m={mats.rail} p={[0, 0.07, 2.3 + z]} s={[80, 0.05, 0.06]} />)}
    {Array.from({length: 60}, (_, i) => -30 + i * 1.0).map((x) => <B key={x} m={mats.wood} p={[x, 0.025, 2.3]} s={[0.22, 0.04, 1.5]} />)}
    {/* paredes do corte de rocha */}
    <B m={mats.rock} p={[0, 3, -6]} s={[40, 6, 3]} />{[0.8, 1.9, 3.1, 4.4].map((y, i) => <B key={y} m={[mats.rockL, mats.rockR, mats.rockL, mats.rockD][i]} p={[(i - 1.5) * 1.5, y, -4.45 + i * 0.03]} s={[40, 0.5, 0.2]} r={[0, 0, (i % 2 ? 1 : -1) * 0.02]} />)}<B m={mats.rockD} p={[-4, 4.5, -4.4]} s={[7, 4, 1.5]} /><B m={mats.rock} p={[5, 3.5, -4.6]} s={[8, 3, 1.4]} />
    <B m={mats.rockD} p={[-11, 2.5, -2]} s={[6, 5, 7]} /><B m={mats.rock} p={[11, 3, -2]} s={[6, 6, 7]} />
    {/* barris de pólvora, carroça de bois */}
    {[[3.6, -1.6], [4.2, -1.1], [-3.8, -1.4]].map(([x, z], i) => <group key={i} position={[x, 0.3, z]}><mesh geometry={cyl} material={mats.barrel} scale={[0.28, 0.3, 0.28]} castShadow />{[-0.12, 0.12].map((y) => <mesh key={y} geometry={cyl} material={mats.hoop} position={[0, y, 0]} scale={[0.29, 0.03, 0.29]} />)}</group>)}
    <group position={[-6.5, 0, 1]}><B m={mats.cart} p={[0, 0.7, 0]} s={[2.2, 0.15, 1.2]} />{[-0.8, 0.8].map((x) => <mesh key={x} geometry={cyl} material={mats.wood} position={[x, 0.45, 0.65]} rotation={[Math.PI / 2, 0, 0]} scale={[0.45, 0.06, 0.45]} castShadow />)}</group>
    {/* buraco na rocha */}
    <B m={mats.hoop} p={[3.0, 1.1, -3.55]} s={[0.22, 0.22, 0.1]} />
    {s && s.name === 'gancho' && <RodThrough />}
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
    out.push(hit ? <RodThrough key="rod" dx={gx[0]} /> : <Rod key="rod" a={a} b={b} />); }
  if (s.name === 'vivo') out.push(<RodThrough key="rod" dx={gx[0]} />);
  if (s.name === 'fama') out.push(<group key="br" position={[0.6, 0.95, 0.4]}><B m={mats.table} p={[0, -0.1, 0]} s={[1.0, 0.06, 0.6]} /><mesh geometry={sph} material={mats.brain} position={[0, 0.12, 0]} scale={[0.22, 0.16, 0.2]} castShadow /><B m={mats.table} p={[0, -0.5, 0]} s={[0.08, 0.8, 0.08]} /></group>, <mesh key="sk" geometry={box} material={skullBoard()} position={[1.3, 1.5, -0.6]} scale={[1.6, 0.8, 0.02]} />);
  if (s.name === 'mudanca') { const bad = lf > 30 * 5.2; out.push(<mesh key="sg" geometry={box} material={bad ? board('dep', (g, w, h) => txt(g, w, h, 'DEPOIS: IMPULSIVO', '#d0342a', '#fff')) : board('ant', (g, w, h) => txt(g, w, h, 'ANTES: EDUCADO', '#3f9a5a', '#fff'))} position={[0, 2.5, -1.3]} scale={[2.6, 0.6, 0.03]} />); }
  if (s.name === 'ressalva' && lf > 30 * 5) out.push(<mesh key="q" geometry={box} material={board('q', (g, w, h) => txt(g, w, h, 'EXAGERADO?', '#f2e3c0', '#d0342a'))} position={[0, 2.5, -1.2]} scale={[2.6, 0.6, 0.03]} />);
  if (s.name === 'ressalva') out.push(<B key="doc" m={mats.paper} p={[0, 0.95, 0.3]} s={[0.7, 0.02, 0.5]} />);
  return <>{out}</>;
};

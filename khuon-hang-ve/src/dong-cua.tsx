import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, Easing, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {Chu, FPS, KEM, Logo, f, kep, useNay} from './hang-ve';

// Cảnh kết 3D dùng chung: máy quay lượn quanh tiệm, cửa xếp kéo lại, đèn trong tiệm tắt, hiện logo.
// sap = giây cửa đóng sập, tính từ đầu cảnh.
type Kho = Record<'bien' | 'bien2' | 'ke' | 'hop1' | 'hop2' | 'hop3' | 'be' | 'banh' | 'bang', THREE.Texture>;
const cat = (im: HTMLImageElement, x: number, y: number, w: number, h: number) => { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d')!; g.imageSmoothingQuality = 'high'; g.drawImage(im, x, y, w, h, 0, 0, w * 2, h * 2); return ve(c); };
const ve = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const hinh = (e: string) => { const c = document.createElement('canvas'); c.width = c.height = 320; const g = c.getContext('2d')!; g.font = '250px "Noto Color Emoji"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e, 160, 172); return ve(c); };
const bang = () => { const c = document.createElement('canvas'); c.width = 1020; c.height = 480; const g = c.getContext('2d')!; g.fillStyle = '#fdf3df'; g.beginPath(); g.roundRect(8, 8, 1004, 464, 50); g.fill(); g.lineWidth = 16; g.strokeStyle = '#e3b75f'; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#a3141f'; g.font = '800 190px Tiem'; g.fillText('ĐÓNG CỬA', 510, 225); g.fillStyle = '#5d2e16'; g.font = '800 105px Tiem'; g.fillText('Mai 6h gặp lại!', 510, 390); return ve(c); };
const tai = (s: string) => new Promise<HTMLImageElement>((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = loi; i.src = staticFile(s); });
const useKho = () => { const [k, dat] = useState<Kho | null>(null), [h] = useState(() => delayRender('Nạp ảnh cảnh 3D'));
  useEffect(() => { (async () => { const [d, n] = await Promise.all([tai('tiem-dem.png'), tai('tiem-ngay.jpg'), document.fonts.load('800 100px Tiem')]);
    dat({bien: cat(d, 62, 153, 928, 188), bien2: cat(n, 684, 785, 396, 92), ke: cat(d, 300, 470, 484, 232), hop1: cat(d, 357, 606, 58, 30), hop2: cat(d, 356, 639, 56, 28), hop3: cat(d, 290, 671, 58, 26), be: hinh('👦'), banh: hinh('🍪'), bang: bang()}); continueRender(h); })(); }, [h]);
  return k; };

const ton = (w: number, h: number, song: number, a: number) => { const g = new THREE.PlaneGeometry(w, h, song * 10, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / w + 0.5) * song * 2 * Math.PI) * a); g.computeVertexNormals(); return g; };
const may = (t: number, sap: number) => { const k = interpolate(t, [0, sap + 0.35], [0, 1], {...kep, easing: Easing.inOut(Easing.cubic)}), g = (-54 * (1 - k) * Math.PI) / 180, r = 6.2 + 4.9 * k; return {x: Math.sin(g) * r, y: 0.75 + 1.25 * k, z: Math.cos(g) * r, nhin: 1.5 + 0.35 * k}; };
const MayQuay: React.FC<{t: number; sap: number}> = ({t, sap}) => { const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera, m = may(t, sap), d = t - sap, rung = d > 0 && d < 0.35 ? Math.sin(d * 90) * 0.035 * (1 - d / 0.35) : 0;
  cam.position.set(m.x, m.y + rung, m.z); cam.fov = 50; cam.near = 0.1; cam.far = 80; cam.lookAt(0, m.nhin + rung, 0); cam.updateProjectionMatrix(); return null; };

const RONG = 2.4, SO = 6, W = RONG / SO / Math.cos(0.17);
const Canh: React.FC<{k: number; phai?: boolean}> = ({k, phai}) => { const g = useMemo(() => ton(W, 2.16, 3, 0.018), []), rong = interpolate(k, [0, 1], [0.85, RONG]), a = Math.acos(Math.min(1, rong / (SO * W))), b = W * Math.cos(a), s = W * Math.sin(a);
  return <group scale={[phai ? -1 : 1, 1, 1]} position={[phai ? RONG : -RONG, 0, 0]}>{Array.from({length: SO}, (_, i) => <group key={i} position={[(i + 0.5) * b, 1.2, -s / 2]} rotation={[0, i % 2 ? -a : a, 0]}>
    <mesh geometry={g} castShadow receiveShadow><meshStandardMaterial color="#4f9079" metalness={0.3} roughness={0.5} side={THREE.DoubleSide} /></mesh>
    {[-0.78, 0, 0.78].map((y) => <mesh key={y} position={[0, y, 0.024]}><boxGeometry args={[W, 0.045, 0.02]} /><meshStandardMaterial color="#3b7461" metalness={0.3} roughness={0.5} /></mesh>)}</group>)}
    <mesh position={[rong, 1.2, 0.01]}><boxGeometry args={[0.05, 2.18, 0.06]} /><meshStandardMaterial color="#2f6151" metalness={0.4} roughness={0.4} /></mesh></group>; };

const Khoi: React.FC<{p: [number, number, number]; s: [number, number, number]; m: string}> = ({p, s, m}) => <mesh position={p} castShadow receiveShadow><boxGeometry args={s} /><meshStandardMaterial color={m} roughness={0.9} /></mesh>;
const Tam: React.FC<{t: THREE.Texture; p: [number, number, number]; s: [number, number]; sang?: number; trong?: boolean}> = ({t, p, s, sang = 1, trong}) => <mesh position={p}><planeGeometry args={s} /><meshBasicMaterial map={t} color={new THREE.Color(sang, sang, sang)} transparent={trong} alphaTest={trong ? 0.15 : 0} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
const Cay: React.FC<{x: number; z: number; c?: number}> = ({x, z, c = 1}) => <group position={[x, 0, z]} scale={c}>
  <mesh position={[0, 0.25, 0]} castShadow><cylinderGeometry args={[0.2, 0.17, 0.5, 20]} /><meshStandardMaterial color="#b9b1a6" /></mesh><mesh position={[0, 0.7, 0]}><cylinderGeometry args={[0.03, 0.04, 0.6, 8]} /><meshStandardMaterial color="#5a4030" /></mesh>
  {Array.from({length: 26}, (_, i) => { const u = random('u' + i) * 2 - 1, v = random('v' + i) * 6.28, r = Math.sqrt(1 - u * u) * 0.27; return <mesh key={i} castShadow position={[Math.cos(v) * r, 1.2 + u * 0.27, Math.sin(v) * r]} rotation={[i, i * 2, 0]}><icosahedronGeometry args={[0.15, 0]} /><meshStandardMaterial color={i % 3 ? '#2e6b35' : '#3f8442'} flatShading roughness={0.9} /></mesh>; })}</group>;
const Den: React.FC<{x: number; t: number}> = ({x, t}) => <group position={[x, 2.28, 0.72]} rotation={[0, 0, Math.sin(t * 2.2 + x) * 0.07]}><mesh position={[0, -0.28, 0]} scale={[1, 0.82, 1]}><sphereGeometry args={[0.19, 24, 16]} /><meshStandardMaterial color="#e02a22" emissive="#d8220f" emissiveIntensity={0.75} /></mesh>
  {[-0.13, -0.43].map((y) => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.085, 0.085, 0.04, 16]} /><meshStandardMaterial color="#f0b93a" emissive="#8a5a10" /></mesh>)}<mesh position={[0, -0.57, 0]}><cylinderGeometry args={[0.018, 0.03, 0.24, 8]} /><meshStandardMaterial color="#d4251d" /></mesh><mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.006, 0.006, 0.14, 6]} /><meshBasicMaterial color="#222" /></mesh></group>;

const Canh3D: React.FC<{t: number; sap: number; kho: Kho}> = ({t, sap, kho}) => {
  const mai = useMemo(() => ton(5.15, 1, 42, 0.022), []), mai2 = useMemo(() => ton(4.2, 1, 34, 0.022), []), cua2 = useMemo(() => ton(4, 2.16, 34, 0.02), []);
  const keo = interpolate(t, [0.5, sap * 0.62, sap * 0.74, sap], [0, 0.72, 0.72, 1], {...kep, easing: Easing.inOut(Easing.quad)}), den = interpolate(t, [sap - 0.02, sap + 0.5], [1, 0], kep);
  const roi = spring({frame: (t - sap - 0.25) * FPS, fps: FPS, config: {damping: 9, stiffness: 120}}), lac = t > sap ? Math.sin((t - sap) * 7) * 0.16 * Math.exp(-(t - sap) * 1.5) : 0, nhai = Math.sin(t * 15) * 0.02;
  return <><MayQuay t={t} sap={sap} /><ambientLight intensity={0.75} color="#9fb2ff" /><directionalLight position={[-5, 8, 9]} intensity={1.15} color="#c3d0ff" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0006} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-4} />
    <pointLight position={[0, 1.7, 1.6]} intensity={4 + 9 * den} distance={9} color="#ffbe73" /><pointLight position={[0, 4.4, 2.4]} intensity={9} distance={7} color="#fff0d8" /><pointLight position={[-4.2, 3.9, 2.2]} intensity={14} distance={9} color="#ffc680" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 10]} receiveShadow><planeGeometry args={[70, 17.2]} /><meshStandardMaterial color="#4a4d57" roughness={0.95} /></mesh>
    {[-9, -5, 3, 7].map((x) => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x + 1, -0.115, 5.4]}><planeGeometry args={[1.8, 0.11]} /><meshStandardMaterial color="#cfcaba" /></mesh>)}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, -8]}><planeGeometry args={[70, 20]} /><meshStandardMaterial color="#33532f" /></mesh><Khoi p={[0, -0.06, 0.6]} s={[40, 0.12, 2.4]} m="#a8a39a" />
    {/* nhà chính */}<Khoi p={[0, -0.03, -1.2]} s={[5, 0.1, 2.5]} m="#b5aa98" />
    <Khoi p={[-2.5, 1.25, -1.2]} s={[0.12, 2.6, 2.5]} m="#c9c5b8" /><Khoi p={[2.5, 1.25, -1.2]} s={[0.12, 2.6, 2.5]} m="#c9c5b8" /><Khoi p={[0, 2.5, -1.2]} s={[5.1, 0.12, 2.5]} m="#bdb7aa" /><Khoi p={[0, 1.2, -2.45]} s={[5, 2.5, 0.1]} m="#70786f" /><Khoi p={[0, 2.37, 0.02]} s={[5, 0.14, 0.14]} m="#2f6151" />
    <Tam t={kho.ke} p={[0, 1.15, -1.75]} s={[4.75, 2.28]} sang={0.08 + 1.0 * den} />
    {([['hop3', 0], ['hop2', 1], ['hop1', 2]] as const).map(([h, i]) => <group key={h} position={[-1.15 + (i % 2) * 0.05, 0.16 + i * 0.31, -0.95]}><Khoi p={[0, 0, 0]} s={[0.6, 0.3, 0.4]} m="#a8322a" /><Tam t={kho[h]} p={[0, 0, 0.205]} s={[0.6, 0.3]} sang={0.1 + den} /></group>)}
    {[0, 1].map((i) => <group key={i} position={[1.2, 0.16 + i * 0.31, -1]}><Khoi p={[0, 0, 0]} s={[0.6, 0.3, 0.4]} m="#2f7a3a" /><Tam t={i ? kho.hop1 : kho.hop2} p={[0, 0, 0.205]} s={[0.6, 0.3]} sang={0.1 + den} /></group>)}
    {/* cậu bé ló ra ăn nốt miếng bánh */}
    <group position={[0.02, 0, -0.55]}><mesh position={[0, 0.42, 0]}><capsuleGeometry args={[0.2, 0.42, 6, 18]} /><meshStandardMaterial color="#2f6fd0" /></mesh><Tam t={kho.be} p={[0, 1.08 + nhai, 0.05]} s={[0.92, 0.92]} trong /><Tam t={kho.banh} p={[0.17, 0.86 + nhai * 2, 0.24]} s={[0.34, 0.34]} trong /></group>
    <Canh k={keo} /><Canh k={keo} phai />
    <mesh geometry={mai} position={[0, 2.4, 0.5]} rotation={[-1.12, 0, 0]} castShadow receiveShadow><meshStandardMaterial color="#b4453f" roughness={0.6} side={THREE.DoubleSide} /></mesh>
    <Khoi p={[0, 3.12, 0]} s={[5.06, 1.1, 0.14]} m="#8d1018" /><Tam t={kho.bien} p={[0, 3.12, 0.08]} s={[5, 1.03]} sang={0.97} />
    {[-1.75, -0.6, 0.6, 1.75].map((x) => <Den key={x} x={x} t={t} />)}
    {t > sap + 0.2 && <group position={[0, 1.92, 0.1]} rotation={[0, 0, lac]} scale={[roi, roi, 1]}><Tam t={kho.bang} p={[0, -0.72, 0.03]} s={[1.75, 0.82]} trong sang={0.98} />{[-0.5, 0.5].map((x) => <mesh key={x} position={[x / 2, -0.16, 0.02]} rotation={[0, 0, x > 0 ? 0.95 : -0.95]}><cylinderGeometry args={[0.01, 0.01, 0.58, 6]} /><meshBasicMaterial color="#e9c878" /></mesh>)}</group>}
    {/* gian bên cạnh đã đóng */}
    <group position={[4.75, 0, -0.1]}><Khoi p={[0, 1.25, -1.2]} s={[4.1, 2.6, 2.2]} m="#8f8b82" /><mesh geometry={cua2} position={[0, 1.2, 0]}><meshStandardMaterial color="#447f6b" metalness={0.3} roughness={0.5} /></mesh><mesh geometry={mai2} position={[0, 2.38, 0.5]} rotation={[-1.12, 0, 0]} castShadow><meshStandardMaterial color="#a33f3a" roughness={0.6} side={THREE.DoubleSide} /></mesh><Khoi p={[0, 3.02, 0]} s={[4.1, 0.96, 0.12]} m="#3a2f2e" /><Tam t={kho.bien2} p={[0, 3.02, 0.07]} s={[4.05, 0.92]} sang={0.6} /></group>
    <Khoi p={[-6.2, 0.6, -0.7]} s={[7.2, 1.3, 0.15]} m="#8d8a80" /><Cay x={-2.95} z={0.75} /><Cay x={2.55} z={0.8} c={0.85} />
    <mesh position={[-4.2, 2, 1.3]} castShadow><cylinderGeometry args={[0.05, 0.07, 4.2, 10]} /><meshStandardMaterial color="#4b5058" /></mesh><mesh position={[-4.2, 4.1, 1.55]}><sphereGeometry args={[0.16, 16, 12]} /><meshBasicMaterial color="#ffe2a8" /></mesh>
  </>; };

export const DongCua: React.FC<{sap: number; nut?: string}> = ({sap, nut = 'Theo dõi tiệm nhé!'}) => { const fr = useCurrentFrame(), t = fr / FPS, kho = useKho(), a = f(sap + 0.75), l = useNay(a), c = useNay(a + 7), n = useNay(a + 14);
  return <AbsoluteFill style={{fontFamily: 'Tiem', fontWeight: 800, background: 'linear-gradient(#0b1440, #24357f 42%, #6a5a94 56%, #2a2a3a 60%)'}}>
    {Array.from({length: 60}, (_, i) => <div key={i} style={{position: 'absolute', left: random('x' + i) * 1080, top: random('y' + i) * 760, width: 3 + (i % 3) * 2, height: 3 + (i % 3) * 2, borderRadius: 9, background: '#fff', opacity: 0.35 + 0.35 * Math.sin(fr / 9 + i)}} />)}
    {kho && <ThreeCanvas width={1080} height={1920} shadows gl={{alpha: true, antialias: true}}><Canh3D t={t} sap={sap} kho={kho} /></ThreeCanvas>}
    <div style={{position: 'absolute', left: 340, top: 120, transform: `scale(${l})`}}><Logo rong={400} /></div>
    <div style={{position: 'absolute', top: 1320, width: 1080, transform: `scale(${c})`}}><Chu co={104}>TẠP HÓA BỈNH NỘI</Chu><Chu co={58} mau={KEM} vien="#3a060c">Thôn Nghĩa Hùng, xã Nghĩa Lâm</Chu><Chu co={58} mau={KEM} vien="#3a060c">Gọi / Zalo: 0327 670 175</Chu><Chu co={58} mau={KEM} vien="#3a060c">Mở cửa 6h đến 22h</Chu></div>
    <div style={{position: 'absolute', left: 190, top: 1700, width: 700, height: 126, borderRadius: 63, background: '#1f6fe0', border: '5px solid #fff', boxSizing: 'border-box', color: '#fff', textAlign: 'center', fontSize: Math.min(76, 1400 / nut.length), lineHeight: '130px', transform: `scale(${n})`}}>{nut}</div>
  </AbsoluteFill>; };

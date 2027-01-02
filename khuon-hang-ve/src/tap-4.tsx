import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Chu, DO, DO_NEN, FPS, KEM, Khung, Logo, Nen, Nhan, PhaoGiay, XANH, XANH_NEN, f, kep, useNay} from './hang-ve';
import gio from './tap-4.json';

// Mọi mốc thời gian lấy từ tap-4.json (do am-thanh/tron.py ghi ra), nên đổi giọng thì hình tự khớp lại.
const L = (i: number) => gio.loi.find((c) => c.id === String(i))!;
export const DAI_TAP_4 = f(gio.dai);
const VANG_NEN: [string, string] = ['#d99a2b', '#c98a20'], DEM: [string, string] = ['#1c2c63', '#14204d'];

const Hinh: React.FC<{c: string; x: number; y: number; s: number; xoay?: number; style?: React.CSSProperties}> = ({c, x, y, s, xoay = 0, style}) =>
  <div style={{position: 'absolute', left: x - s, top: y - s, width: s * 2, height: s * 2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Noto Color Emoji', fontSize: s * 1.55, lineHeight: 1, transform: `rotate(${xoay}deg)`, filter: 'drop-shadow(0 12px 14px #0006)', ...style}}>{c}</div>;
const Hang: React.FC<{a: string; x: number; y: number; w: number; xoay?: number; style?: React.CSSProperties}> = ({a, x, y, w, xoay = 0, style}) =>
  <Img src={staticFile(`hang/${a}.png`)} style={{position: 'absolute', left: x - w / 2, top: y, width: w, transform: `translateY(-50%) rotate(${xoay}deg)`, filter: 'drop-shadow(0 14px 16px #0008)', ...style}} />;
const Nay: React.FC<{tre?: number; children: React.ReactNode; goc?: string}> = ({tre = 0, children, goc = '50% 50%'}) => <div style={{position: 'absolute', inset: 0, transform: `scale(${useNay(tre)})`, transformOrigin: goc}}>{children}</div>;
const Bong: React.FC<{x: number; y: number; w: number; tre?: number; co?: number; children: string[]; duoi?: number}> = ({x, y, w, tre = 0, co = 80, children, duoi = 60}) =>
  <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${useNay(tre)})`, transformOrigin: '0% 100%', background: KEM, border: '6px solid #e3b75f', borderRadius: 44, boxSizing: 'border-box', padding: '24px 10px 14px', textAlign: 'center', color: DO, fontSize: co, lineHeight: 1.18, boxShadow: '0 14px 22px #0006'}}>
    {children.map((d) => <div key={d}>{d}</div>)}<div style={{position: 'absolute', left: duoi, bottom: -40, borderLeft: '26px solid transparent', borderRight: '26px solid transparent', borderTop: `44px solid ${KEM}`}} /></div>;
const Tiem: React.FC<{z?: [number, number]; toi?: number}> = ({z = [1.25, 1.38], toi = 0.25}) => { const fr = useCurrentFrame();
  return <AbsoluteFill style={{background: '#7c7f86'}}><Img src={staticFile('tiem-ngay.jpg')} style={{position: 'absolute', width: 1080, transformOrigin: '35% 45%', transform: `scale(${interpolate(fr, [0, 120], z)})`}} /><AbsoluteFill style={{background: `rgba(20,0,5,${toi})`}} /></AbsoluteFill>; };

// Sổ nợ: số cũ bị gạch, số mới đóng dấu vào
const So: React.FC<{x?: number; y?: number; z?: number; cu?: number | null; moi: number; tre?: number; xoay?: number; do_?: boolean}> = ({x = 540, y = 820, z = 1, cu = null, moi, tre = 0, xoay = -3, do_ = true}) => {
  const fr = useCurrentFrame(), dau = interpolate(fr, [tre, tre + 5, tre + 8], [2.6, 0.92, 1], kep), hien = fr >= tre ? 1 : 0;
  const gach = interpolate(fr, [tre - 9, tre - 3], [0, 300], kep), rung = fr >= tre && fr < tre + 8 ? Math.sin(fr * 3) * 7 : 0;
  return <div style={{position: 'absolute', left: x - 380, top: y - 430, width: 760, height: 860, transform: `translate(${rung}px) scale(${z}) rotate(${xoay}deg)`, background: 'repeating-linear-gradient(#fffdf4 0 88px, #c9d6ea 88px 93px)', border: '6px solid #e3b75f', borderRadius: 24, boxSizing: 'border-box', boxShadow: '0 26px 40px #0008', overflow: 'hidden'}}>
    <div style={{height: 170, background: '#a3141f', color: '#f8e0a0', textAlign: 'center', fontSize: 112, lineHeight: '190px'}}>SỔ NỢ MẸ</div>
    {cu !== null && <><div style={{position: 'absolute', left: 50, top: 300, width: 270, textAlign: 'center', fontSize: 330, lineHeight: 1, color: '#a3141f99'}}>{cu}</div>
      <svg style={{position: 'absolute', left: 40, top: 300}} width={300} height={320}><line x1={20} y1={280} x2={20 + gach * 0.87} y2={280 - gach * 0.8} stroke="#2a1010" strokeWidth={26} strokeLinecap="round" opacity={gach > 2 ? 1 : 0} /></svg></>}
    <div style={{position: 'absolute', left: cu === null ? 0 : 320, top: cu === null ? 205 : 235, width: cu === null ? 748 : 420, textAlign: 'center', fontSize: 520, lineHeight: 1, color: do_ ? '#c01522' : XANH, opacity: hien, transform: `scale(${dau})`}}>{moi}</div>
    <div style={{position: 'absolute', bottom: 14, width: '100%', textAlign: 'center', fontSize: 96, lineHeight: 1.1, color: '#5d2e16'}}>gói</div></div>;
};

const MoDau = () => { const fr = useCurrentFrame(), q = f((L(1).den - L(1).tu) * 0.45);
  return <AbsoluteFill><Nen mau={DO_NEN} sang="#f0a24bcc" y={42} />
    <div style={{position: 'absolute', inset: 0, transform: `scale(${interpolate(fr, [0, 110], [1, 1.06])})`}}><So moi={7} tre={3} y={800} /></div>
    <Nhan co={70} tre={2} style={{top: 110}}>Trông tiệm hộ mẹ · Tập 4</Nhan>
    <Nay tre={q} goc="50% 75%"><div style={{position: 'absolute', top: 1235, width: 1080, transform: 'rotate(-4deg)'}}><Chu co={165} mau="#fff">TRẢ HẾT!</Chu></div></Nay>
    <Nay tre={q + 5} goc="20% 75%"><Hinh c="👦" x={190} y={1130} s={165} xoay={Math.sin(fr / 4) * 5} /></Nay><Nay tre={q + 9} goc="85% 72%"><Hinh c="💪" x={900} y={1110} s={140} xoay={Math.sin(fr / 3) * 12} /></Nay></AbsoluteFill>; };

const RaGia = () => { const fr = useCurrentFrame(), q = f((L(2).den - L(2).tu) * 0.5);
  return <AbsoluteFill><Nen mau={XANH_NEN} sang="#8fd8a877" />
    <Nay goc="25% 50%"><Hinh c="👩" x={300} y={930} s={285} xoay={Math.sin(fr / 6) * 3} /></Nay>
    <Nay tre={6} goc="82% 60%"><Hinh c="👦" x={850} y={1080 - Math.abs(Math.sin(fr / 5)) * 25} s={160} /></Nay>
    <Nhan co={118} tre={4} style={{top: 250}}>Trông 1 buổi</Nhan>
    <Nay tre={q} goc="50% 24%"><div style={{position: 'absolute', top: 430, width: 1080, transform: 'rotate(-3deg)'}}><Chu co={170}>TRỪ 1 GÓI</Chu></div></Nay></AbsoluteFill>; };

const Buoi: React.FC<{k: number}> = ({k}) => { const c = L(k + 2), fr = useCurrentFrame(), q = f((c.den - c.tu) * (k === 3 ? 0.3 : 0.6)), xong = k === 3 && fr > f(c.den - c.tu) * 0.55;
  return <AbsoluteFill><Tiem />
    <So moi={7 - k} cu={8 - k} tre={q} y={860} z={0.98} xoay={k % 2 ? -3 : 3} do_={false} />
    {[1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 65 + (i - 1) * 325, top: 165, width: 300, height: 190, borderRadius: 34, background: i <= k ? XANH : '#00000077', border: '6px solid #e9c878', boxSizing: 'border-box', textAlign: 'center', fontSize: 76, lineHeight: '190px', color: i <= k ? '#fff' : '#fff8', transform: `scale(${i === k ? 1 + 0.12 * Math.max(0, 1 - fr / 8) : 1})`}}>Buổi {i}</div>)}
    <Hinh c={k === 3 ? '🤩' : '👦'} x={200} y={1330 - Math.abs(Math.sin(fr / 4)) * 50} s={165} xoay={Math.sin(fr / 4) * 6} />
    <Nay tre={q} goc="82% 70%"><Hinh c={k === 1 ? '🧹' : k === 2 ? '📦' : '🎉'} x={870} y={1310} s={150} xoay={Math.sin(fr / 2.5) * 14} /></Nay>
    {xong && <PhaoGiay x={540} y={800} tre={f((c.den - c.tu) * 0.55)} />}</AbsoluteFill>; };

const CamDo = () => { const fr = useCurrentFrame(), b = f(L(7).tu - L(6).tu), het = f(L(7).den - L(6).tu), mat = f((L(6).den - L(6).tu) * 0.5);
  const z = interpolate(fr, [0, b, het + 20], [0.82, 1, 1.22], kep), nhin = Math.sin(fr / 9) * 9;
  return <AbsoluteFill><Nen mau={DEM} sang="#ffe28a99" y={40} /><AbsoluteFill style={{background: 'radial-gradient(circle at 50% 42%, transparent 30%, #050a20cc 75%)'}} />
    <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 42%'}}><Hang a="danisa" x={540} y={800} w={680} xoay={Math.sin(fr / 8) * 3} style={{filter: `drop-shadow(0 0 ${45 + 25 * Math.sin(fr / 5)}px #ffd34d)`}} />
      {fr >= mat && <Nay tre={mat} goc="50% 38%">{[440, 640].map((x) => <div key={x} style={{position: 'absolute', left: x - 82, top: 640, width: 164, height: fr % 50 < 4 ? 18 : 190, background: '#fff', borderRadius: '50%', border: '7px solid #1b1b1b', boxSizing: 'border-box', overflow: 'hidden'}}><div style={{position: 'absolute', left: 38 + nhin, top: 78, width: 76, height: 84, borderRadius: '50%', background: '#151515'}}><div style={{position: 'absolute', left: 14, top: 12, width: 24, height: 24, borderRadius: 12, background: '#fff'}} /></div></div>)}</Nay>}</div>
    {fr < b ? <Nay tre={mat} goc="50% 15%"><div style={{position: 'absolute', top: 175, width: 1080, transform: 'rotate(-3deg)'}}><Chu co={150}>“BẠN ƠI...”</Chu></div></Nay>
      : <Nay tre={b} goc="50% 15%"><div style={{position: 'absolute', top: 175, width: 1080, transform: 'rotate(2deg)'}}><Chu co={150} mau="#fff">1 CÁI THÔI!</Chu></div></Nay>}
    <Hinh c={fr < b ? '🤤' : '🤫'} x={interpolate(fr, [0, 12, b, het], [-200, 200, 200, 330], kep)} y={1340} s={185} xoay={Math.sin(fr / 5) * 6} />
    {fr > het && [0, 1, 2, 3, 4, 5, 6].map((i) => <Hinh key={i} c="🍪" x={540 + Math.sin(i * 2.3) * (fr - het) * 20} y={800 - (fr - het) * 18 + (fr - het) ** 2 * 1.3 + i * 12} s={60} xoay={fr * 14 + i * 50} />)}
    {fr > het && <div style={{position: 'absolute', left: 470, top: 1250, width: 540, transform: `rotate(5deg) scale(${1 + 0.1 * Math.sin(fr * 2)})`}}><Chu co={112}>RỘP RỘP!</Chu></div>}
  </AbsoluteFill>; };

const MeVe = () => { const fr = useCurrentFrame(), r = fr < 40 ? Math.sin(fr * 2.7) * (10 - fr / 5) : 0;
  return <AbsoluteFill style={{transform: `translateX(${r}px)`}}><Tiem z={[1.45, 1.6]} toi={0.35} />
    <div style={{position: 'absolute', top: 190, width: 1080, transform: `rotate(-4deg) scale(${useNay(f((L(8).den - L(8).tu) * 0.45))})`}}><Chu co={250}>MẸ VỀ!!!</Chu></div>
    <Hinh c="👩" x={interpolate(fr, [4, 18], [1500, 760], kep)} y={830} s={250} xoay={Math.sin(fr / 2) * 3} /><Hinh c="🛵" x={interpolate(fr, [4, 18], [1520, 800], kep)} y={1160} s={210} />
    <Hinh c="😱" x={240} y={1240} s={215} xoay={Math.sin(fr * 1.9) * 7} /></AbsoluteFill>; };

const HopRong = () => { const s = spring({frame: useCurrentFrame(), fps: FPS, config: {damping: 11, stiffness: 180}});
  return <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(600 960) scale(${0.6 + 0.4 * s})`}><circle r="385" fill="#1d2c70" /><circle r="360" fill="#c9a24a" /><circle r="328" fill="#f3dfa6" />
    {[[-150, -130], [60, -190], [205, -20], [110, 180], [-110, 165], [-215, 30], [0, 0]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={Array.from({length: 24}, (_, k) => { const a = k * Math.PI / 12, R = k % 2 ? 88 : 101; return `${k ? 'L' : 'M'}${Math.cos(a) * R} ${Math.sin(a) * R}`; }).join('') + 'Z'} fill="#fffaf0" stroke="#d9c69a" strokeWidth="4" /><circle r="62" fill="#efe2c4" /></g>)}
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={Math.sin(i * 7.1) * 260} cy={Math.cos(i * 4.3) * 260} r={5 + (i % 4) * 3} fill="#c58a3c" />)}</g></svg>; };
const TinhTien = () => { const fr = useCurrentFrame(), q = f((L(9).den - L(9).tu) * 0.5);
  return <AbsoluteFill><Nen mau={VANG_NEN} sang="#fff0b8aa" /><HopRong />
    <Nay tre={3} goc="20% 20%"><Hinh c="👩" x={225} y={400} s={215} xoay={Math.sin(fr / 2.5) * 4} /></Nay><Bong x={430} y={165} w={580} tre={5} co={96} duoi={40}>{['Hết sạch', 'rồi à?']}</Bong>
    <Hinh c="😅" x={215} y={1330} s={165} xoay={Math.sin(fr / 3) * 6} />
    <Nay tre={q} goc="60% 70%"><div style={{position: 'absolute', left: 330, top: 1235, width: 720, transform: 'rotate(-5deg)'}}><Chu co={215} mau="#fff">+4 GÓI</Chu></div></Nay></AbsoluteFill>; };

const LenTam = () => { const fr = useCurrentFrame(), b = f(L(11).tu - L(10).tu), q = f((L(10).den - L(10).tu) * 0.7), c = b + f((L(11).den - L(11).tu) * 0.4);
  return <AbsoluteFill><Nen mau={DO_NEN} sang="#f0a24b99" y={42} />
    <So cu={4} moi={8} tre={q} y={interpolate(fr, [b - 4, b + 6], [830, 900], kep)} />
    {fr < b ? <div style={{position: 'absolute', top: 155, width: 1080}}><Chu co={175} mau="#fff">4 + 4 = ?</Chu></div>
      : <Nay tre={b} goc="50% 14%"><div style={{position: 'absolute', top: 95, width: 1080, transform: 'rotate(-3deg)'}}><Chu co={120}>CÀNG TRẢ</Chu>{fr >= c ? <Chu co={150} mau="#fff">CÀNG NỢ!</Chu> : <span />}</div></Nay>}
    <Nay tre={q + 4} goc="25% 72%"><Hinh c="😭" x={220} y={1310} s={185} xoay={Math.sin(fr / 2.5) * 8} /></Nay>
    {fr >= b && <Nay tre={b + 4} goc="80% 72%"><Hinh c="🍪" x={870} y={1310} s={140} xoay={fr * 4} /></Nay>}</AbsoluteFill>; };

const DAP: [string, string][] = [['📅', 'Tuần sau'], ['🌸', 'Ra Tết'], ['🎓', 'Lớn lên'], ['♾️', 'Không hết!']];
const Hoi = () => { const fr = useCurrentFrame();
  return <AbsoluteFill><Nen mau={XANH_NEN} sang="#8fd8a866" />
    <div style={{position: 'absolute', top: 120, width: 1080, transform: `scale(${useNay(0)})`}}><Chu co={122}>BAO GIỜ MÌNH</Chu><Chu co={138} mau="#fff">HẾT NỢ?</Chu></div>
    {DAP.map(([c, t], i) => { const s = spring({frame: fr - f(1) - i * 8, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.7}}), noi = fr > 70 ? 1 + 0.05 * Math.max(0, Math.sin((fr - 70 - i * 12) / 6)) : 1;
      return <div key={t} style={{position: 'absolute', left: 65 + (i % 2) * 485, top: 490 + Math.floor(i / 2) * 510, width: 465, height: 470, borderRadius: 40, background: i % 3 ? '#fbe3a4' : KEM, border: '6px solid #e3b75f', boxSizing: 'border-box', transform: `scale(${s * noi}) rotate(${i % 2 ? 1.2 : -1.2}deg)`, boxShadow: '0 12px 22px #0006'}}>
        <Hinh c={c} x={226} y={190} s={140} /><div style={{position: 'absolute', bottom: 14, width: '100%', textAlign: 'center', color: DO, fontSize: 80, lineHeight: '100px'}}>{t}</div>
        <div style={{position: 'absolute', left: -20, top: -20, width: 100, height: 100, borderRadius: 50, background: '#a3141f', border: '5px solid #e9c878', color: '#f6d98b', fontSize: 66, lineHeight: '110px', textAlign: 'center'}}>{i + 1}</div></div>; })}</AbsoluteFill>; };

const Ket = () => { const fr = useCurrentFrame(), nay = useNay(2), b = f((L(13).den - L(13).tu) * 0.5), roi = (i: number) => interpolate(fr, [i * 4, i * 4 + 11], [-900, 0], kep);
  if (fr < b) return <AbsoluteFill><Tiem toi={0.1} />
    {([['saturn', 330, 850, 330, -12], ['danisa', 560, 800, 340, 4], ['hat-bi', 770, 850, 290, 12], ['cosy', 430, 1010, 300, -5], ['chocopie', 680, 1030, 320, 7]] as const).map(([a, x, y, w, g], i) => <Hang key={a} a={a} x={x} y={y + roi(i)} w={w} xoay={g} />)}<Hinh c="🧺" x={540} y={1190} s={370} />
    <div style={{position: 'absolute', top: 190, width: 1080, transform: `rotate(-3deg) scale(${nay})`}}><Chu co={150}>THÈM THÌ GHÉ!</Chu></div></AbsoluteFill>;
  return <Sequence from={b}><KetLogo /></Sequence>; };
const KetLogo = () => <AbsoluteFill><Nen mau={DO_NEN} sang="#e8893fbb" y={36} />
  <div style={{position: 'absolute', left: 240, top: 250, transform: `scale(${useNay(0)})`}}><Logo rong={600} /></div><PhaoGiay x={540} y={560} tre={3} />
  <div style={{position: 'absolute', top: 920, width: 1080, transform: `scale(${useNay(5)})`}}><Chu co={112}>TẠP HÓA BỈNH NỘI</Chu></div>
  <div style={{position: 'absolute', top: 1085, width: 1080, transform: `scale(${useNay(9)})`}}><Chu co={62} mau={KEM} vien="#3a060c">Thôn Nghĩa Hùng, xã Nghĩa Lâm</Chu><Chu co={62} mau={KEM} vien="#3a060c">Gọi / Zalo: 0327 670 175</Chu><Chu co={62} mau={KEM} vien="#3a060c">Mở cửa 6h đến 22h</Chu></div>
  <div style={{position: 'absolute', left: 190, top: 1375, width: 700, height: 130, borderRadius: 65, background: '#1f6fe0', border: '5px solid #fff', boxSizing: 'border-box', color: '#fff', textAlign: 'center', fontSize: 78, lineHeight: '134px', transform: `scale(${useNay(14)})`}}>Theo dõi tiệm nhé!</div></AbsoluteFill>;

// Phụ đề chạy theo lời; câu có dấu | thì tách làm hai nhịp theo độ dài
const DE = gio.loi.flatMap((c) => { const p = c.noi.split('|'), tong = p.join('').length; let a = c.tu; return p.map((x) => { const b = a + (c.den - c.tu) * x.length / tong, o = {a, b, x, me: c.ai === 'me'}; a = b; return o; }); });
const PhuDe = () => { const t = useCurrentFrame() / FPS, c = DE.find((x) => t >= x.a && t < x.b + 0.05); if (!c || t >= L(13).tu + (L(13).den - L(13).tu) * 0.5) return null;
  const s = spring({frame: (t - c.a) * FPS, fps: FPS, config: {damping: 12, stiffness: 260, mass: 0.5}});
  return <div style={{position: 'absolute', top: 1560, width: 1080, transform: `scale(${0.75 + 0.25 * s})`}}><Chu co={Math.min(92, 960 / (c.x.length * 0.52))} mau={c.me ? '#ffb3d1' : '#eaff6b'} vien={c.me ? '#4a0d2c' : '#16320c'} day={0.24}>{c.x}</Chu></div>; };

const CANH: [React.FC, number][] = [[MoDau, 0], [RaGia, L(2).tu], [() => <Buoi k={1} />, L(3).tu], [() => <Buoi k={2} />, L(4).tu], [() => <Buoi k={3} />, L(5).tu], [CamDo, L(6).tu], [MeVe, L(8).tu], [TinhTien, L(9).tu], [LenTam, L(10).tu], [Hoi, L(12).tu], [Ket, L(13).tu]];
export const Tap4: React.FC = () => <AbsoluteFill style={{fontFamily: 'Tiem', fontWeight: 800, background: '#000'}}>
  {CANH.map(([C, a], i) => { const b = CANH[i + 1]?.[1] ?? gio.dai; return <Sequence key={i} from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>; })}
  <PhuDe /><Khung /><Audio src={staticFile('tieng-tap-4.m4a')} /></AbsoluteFill>;

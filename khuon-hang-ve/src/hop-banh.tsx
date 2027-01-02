import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import {Chu, DO, DO_NEN, FPS, KEM, Khung, Logo, Nen, Nhan, PhaoGiay, VANG, XANH, XANH_NEN, f, kep, useNay} from './hang-ve';

// Chữ chạy theo lời đọc: [bắt đầu, kết thúc, câu]
const LOI: [number, number, string][] = [
  [0, 0.7, 'Khoan!'], [0.8, 2.1, 'Hộp này mở ra là bánh'], [2.16, 3.2, 'hay là kim chỉ?'],
  [3.43, 4.1, 'Ngày bé'], [4.16, 5.3, 'thấy hộp này trên nóc tủ'], [5.36, 6.85, 'là mừng rơi nước mắt'],
  [6.96, 8.2, 'Rón rén trèo lên'], [8.32, 9.45, 'mở nắp ra...'], [9.6, 11.45, 'toàn kim với chỉ của mẹ!'],
  [11.59, 12.43, 'Yên tâm'], [12.45, 14.3, 'hộp ở tiệm còn nguyên bánh!'],
  [14.53, 15.6, 'Thế hộp bánh nhà bạn'], [15.68, 16.7, 'giờ đang đựng gì?'], [16.72, 18.1, 'Bình luận cho mình biết với!'],
];
const PhuDe = () => {
  const t = useCurrentFrame() / FPS, c = LOI.find(([a, b]) => t >= a && t < b);
  if (!c) return null;
  const s = spring({frame: (t - c[0]) * FPS, fps: FPS, config: {damping: 12, stiffness: 260, mass: 0.5}});
  return <div style={{position: 'absolute', top: 1560, width: 1080, transform: `scale(${0.75 + 0.25 * s})`}}><Chu co={Math.min(96, 980 / (c[2].length * 0.52))} mau="#eaff6b" vien="#16320c" day={0.24}>{c[2]}</Chu></div>;
};

const Hop: React.FC<{x: number; y: number; r: number; xoay?: number; style?: React.CSSProperties}> = ({x, y, r, xoay = 0, style}) =>
  <Img src={staticFile('hang/danisa.png')} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, transform: `rotate(${xoay}deg)`, filter: 'drop-shadow(0 16px 20px #0008)', ...style}} />;
const Hinh: React.FC<{c: string; x: number; y: number; s: number; xoay?: number; style?: React.CSSProperties}> = ({c, x, y, s, xoay = 0, style}) =>
  <div style={{position: 'absolute', left: x - s, top: y - s, width: s * 2, height: s * 2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Noto Color Emoji', fontSize: s * 1.55, lineHeight: 1, transform: `rotate(${xoay}deg)`, ...style}}>{c}</div>;

const MoDau = () => {
  const fr = useCurrentFrame();
  const z = interpolate(fr, [0, 5, 9, 95], [1.7, 0.94, 1, 1.08], kep);
  return <AbsoluteFill><Nen mau={DO_NEN} sang="#f0a24bcc" y={45} />
    <AbsoluteFill style={{transform: `scale(${z})`}}><Hop x={540} y={830} r={445} xoay={Math.sin(fr / 3) * (fr > 24 ? 2.2 : 0.5)} /></AbsoluteFill>
    <div style={{position: 'absolute', left: -210, top: 215, width: 1080, transform: `rotate(-7deg) scale(${useNay(f(1.68))})`}}><Chu co={185}>BÁNH</Chu></div>
    <div style={{position: 'absolute', left: 150, top: 1235, width: 1080, transform: `rotate(-5deg) scale(${useNay(f(2.4))})`}}><Chu co={165} mau="#fff">KIM CHỈ?</Chu></div>
  </AbsoluteFill>;
};

const Phong: React.FC<{children?: React.ReactNode}> = ({children}) => <AbsoluteFill style={{background: '#e9c98f'}}>
  <AbsoluteFill style={{background: 'repeating-linear-gradient(90deg, #f1d6a3 0 90px, #ecce97 90px 180px)'}} />
  <div style={{position: 'absolute', top: 1500, width: 1080, height: 420, background: '#a9663c', borderTop: '18px solid #7d4527'}} />
  <div style={{position: 'absolute', left: 500, top: 640, width: 500, height: 900, background: '#8b4a26', border: '12px solid #5d2e16', borderRadius: 14, boxSizing: 'border-box', boxShadow: '0 20px 30px #0005'}}>
    {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 20 + i * 228, top: 26, width: 208, height: 810, border: '8px solid #5d2e16', borderRadius: 10, background: '#a05a30', boxSizing: 'border-box'}}><div style={{position: 'absolute', [i ? 'left' : 'right']: 12, top: 380, width: 26, height: 26, borderRadius: 13, background: '#f0c14b'}} /></div>)}</div>
  {children}</AbsoluteFill>;

const NocTu = () => {
  const fr = useCurrentFrame(), khoc = fr > f(2.2);
  return <AbsoluteFill style={{transform: `scale(${interpolate(fr, [0, 107], [1, 1.1])})`, transformOrigin: '60% 35%'}}><Phong>
    <div style={{position: 'absolute', left: 350, top: 60, width: 800, height: 800, background: 'radial-gradient(#fff3a8, transparent 65%)', opacity: 0.6 + 0.3 * Math.sin(fr / 5)}} />
    <Hop x={750} y={450} r={190} xoay={Math.sin(fr / 7) * 3} />
    <Hinh c={khoc ? '🥹' : '😍'} x={265} y={1230 - Math.abs(Math.sin(fr / 5)) * 60} s={185} />
    {khoc && [0, 1, 2, 3].map((i) => <Hinh key={i} c="💧" x={i % 2 ? 350 : 180} y={1250 + ((fr * 9 + i * 70) % 280)} s={38} style={{opacity: 0.9}} />)}
  </Phong></AbsoluteFill>;
};

const TreoLen = () => {
  const fr = useCurrentFrame(), leo = interpolate(fr, [0, 14, 18, 34], [0, 0.45, 0.45, 1], kep), mo = fr > f(1.42);
  return <AbsoluteFill style={{transform: mo ? `scale(${interpolate(fr, [f(1.42), f(2.5)], [1.25, 1.7], kep)})` : undefined, transformOrigin: '62% 24%'}}><Phong>
    <div style={{position: 'absolute', left: 95, top: 1180, width: 330, height: 40, background: '#d98232', borderRadius: 12}} />
    {[120, 370].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 1215, width: 30, height: 380, background: '#b96a24'}} />)}
    <Hop x={750} y={450} r={190} xoay={mo ? Math.sin(fr * 1.6) * 5 : 0} />
    <Hinh c={mo ? '😋' : '🤫'} x={265 + leo * 150} y={1330 - leo * 790} s={170} xoay={Math.sin(fr / 2.5) * 7} />
  </Phong></AbsoluteFill>;
};

const Cuon: React.FC<{x: number; y: number; m: string; a: number}> = ({x, y, m, a}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>
  <rect x="-52" y="-78" width="104" height="24" rx="9" fill="#e7c08a" /><rect x="-52" y="54" width="104" height="24" rx="9" fill="#e7c08a" /><rect x="-40" y="-56" width="80" height="112" rx="6" fill={m} />
  {[-40, -22, -4, 14, 32].map((k) => <line key={k} x1="-40" x2="40" y1={k} y2={k + 10} stroke="#0003" strokeWidth="5" />)}</g>;
const KimChi = () => {
  const fr = useCurrentFrame(), s = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 190}});
  return <AbsoluteFill><Nen mau={XANH_NEN} sang="#8fd8a877" y={45} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}><g transform={`translate(540 850) scale(${0.6 + 0.4 * s}) rotate(${Math.sin(fr / 6) * 2})`}>
      <circle r="440" fill="#23357f" /><circle r="412" fill="#c9a24a" /><circle r="375" fill="#efd58d" /><circle r="375" fill="none" stroke="#a67c2c" strokeWidth="10" />
      <Cuon x={-205} y={-130} m="#e23b4e" a={-18} /><Cuon x={-50} y={-215} m="#2f7de1" a={10} /><Cuon x={130} y={-170} m="#35a863" a={-8} /><Cuon x={-225} y={75} m="#f2b62d" a={14} /><Cuon x={245} y={-20} m="#8e56c9" a={22} />
      <path d="M-40 -20C60 -90 120 60 20 90S-120 190 20 230S210 190 160 110" stroke="#e23b4e" strokeWidth="9" fill="none" strokeLinecap="round" />
      {[[-60, 60, '#fff'], [55, 20, '#f58fb0'], [-110, 235, '#58b7e8'], [95, 285, '#fff'], [225, 190, '#f2b62d']].map(([x, y, m], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r="38" fill={m as string} stroke="#0004" strokeWidth="5" />{[-10, 10].map((a) => [-10, 10].map((b) => <circle key={a + '' + b} cx={a} cy={b} r="5" fill="#0008" />))}</g>)}
      {[[-10, 150, 38], [60, 180, 62], [150, 40, -30]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M-95 0L80 -6Q96 0 80 6Z" fill="#eef2f6" stroke="#77828f" strokeWidth="3" /><ellipse cx="72" rx="9" ry="2.5" fill="#77828f" /></g>)}
    </g></svg>
    <Hop x={540 + fr * 15} y={850 - fr * 62 + fr * fr * 0.5} r={445} xoay={fr * 9} style={{opacity: interpolate(fr, [14, 24], [1, 0], kep)}} />
    <div style={{position: 'absolute', top: 190, width: 1080, transform: `rotate(-3deg) scale(${useNay(12)})`}}><Chu co={150}>TRỜI ƠI!!!</Chu></div>
    <div style={{transform: `scale(${useNay(18)})`, position: 'absolute', inset: 0, transformOrigin: '80% 68%'}}><Hinh c="😭" x={850} y={1300} s={165} xoay={Math.sin(fr / 3) * 8} /></div>
  </AbsoluteFill>;
};

const OTiem = () => {
  const fr = useCurrentFrame(), vao = (t: number) => spring({frame: fr - t, fps: FPS, config: {damping: 12, stiffness: 150}}), q = 0.7 + 0.3 * Math.sin(fr / 4);
  return <AbsoluteFill style={{background: '#7c7f86'}}><Img src={staticFile('tiem-ngay.jpg')} style={{position: 'absolute', width: 1080, transformOrigin: '30% 50%', transform: `scale(${interpolate(fr, [0, 85], [1.15, 1.4])}) translateY(-120px)`}} />
    {([['lu.png', 215, 1290, 190, 6], ['cosy.png', 865, 1290, 190, 11], ['danisa.png', 540, 1210, 285, 1]] as const).map(([a, x, y, r, t]) => <Img key={a} src={staticFile('hang/' + a)} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, transform: `translateY(${(1 - vao(t)) * 1100}px)`, filter: `drop-shadow(0 14px 18px #0009) drop-shadow(0 0 ${22 * q}px #ffd34d)`}} />)}
    <div style={{position: 'absolute', top: 150, width: 1080, transform: `rotate(-3deg) scale(${useNay(f(0.95))})`}}><Chu co={150}>CÒN NGUYÊN</Chu><Chu co={190} mau="#fff">BÁNH!</Chu></div>
    <PhaoGiay x={540} y={700} tre={f(0.95)} />
  </AbsoluteFill>;
};

const THE: [string, string][] = [['🍪', 'Bánh'], ['🧵', 'Kim chỉ'], ['💊', 'Thuốc'], ['🪙', 'Tiền lẻ']];
const Hoi = () => {
  const fr = useCurrentFrame();
  return <AbsoluteFill><Nen mau={DO_NEN} />
    <div style={{position: 'absolute', top: 125, width: 1080, transform: `scale(${useNay(0)})`}}><Chu co={118}>HỘP NHÀ BẠN</Chu><Chu co={118} mau="#fff">ĐỰNG GÌ?</Chu></div>
    {THE.map(([c, t], i) => { const s = spring({frame: fr - 13 - i * 8, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.7}}); const noi = 1 + 0.05 * Math.max(0, Math.sin((fr - 50 - i * 12) / 6)) * (fr > 50 ? 1 : 0);
      return <div key={t} style={{position: 'absolute', left: 65 + (i % 2) * 485, top: 460 + Math.floor(i / 2) * 530, width: 465, height: 490, borderRadius: 40, background: i % 3 ? '#fbe3a4' : KEM, border: '6px solid #e3b75f', boxSizing: 'border-box', transform: `scale(${s * noi}) rotate(${i % 2 ? 1.2 : -1.2}deg)`, boxShadow: '0 12px 22px #0006'}}>
        <Hinh c={c} x={226} y={195} s={150} /><div style={{position: 'absolute', bottom: 14, width: '100%', textAlign: 'center', color: DO, fontSize: 84, lineHeight: '100px'}}>{t}</div>
        <div style={{position: 'absolute', left: -20, top: -20, width: 100, height: 100, borderRadius: 50, background: XANH, border: '5px solid #e9c878', color: VANG, fontSize: 66, lineHeight: '110px', textAlign: 'center'}}>{i + 1}</div></div>; })}
  </AbsoluteFill>;
};

const Ket = () => <AbsoluteFill><Nen mau={DO_NEN} sang="#e8893fbb" y={38} />
  <div style={{position: 'absolute', left: 215, top: 330, transform: `scale(${useNay(0)})`}}><Logo rong={650} /></div><PhaoGiay x={540} y={650} tre={3} />
  <div style={{position: 'absolute', top: 1060, width: 1080, transform: `scale(${useNay(6)})`}}><Chu co={108}>TẠP HÓA BỈNH NỘI</Chu></div>
  <div style={{position: 'absolute', top: 1230, width: 1080, transform: `scale(${useNay(11)})`}}><Chu co={62} mau={KEM} vien="#3a060c">Thôn Nghĩa Hùng, xã Nghĩa Lâm</Chu><Chu co={62} mau={KEM} vien="#3a060c">Gọi / Zalo: 0327 670 175</Chu></div>
  <Nhan co={78} tre={18} style={{top: 1470}}>Bình luận số của nhà bạn!</Nhan></AbsoluteFill>;

const CANH: [React.FC, number, number][] = [[MoDau, 0, 3.28], [NocTu, 3.28, 6.9], [TreoLen, 6.9, 9.5], [KimChi, 9.5, 11.52], [OTiem, 11.52, 14.42], [Hoi, 14.42, 18.2], [Ket, 18.2, 20.6]];
export const HopBanh: React.FC = () => <AbsoluteFill style={{fontFamily: 'Tiem', fontWeight: 800, background: '#000'}}>
  {CANH.map(([C, a, b], i) => <Sequence key={i} from={f(a)} durationInFrames={f(b) - f(a)}><C /></Sequence>)}
  <PhuDe /><Khung /><Audio src={staticFile('tieng-hop-banh.m4a')} /></AbsoluteFill>;

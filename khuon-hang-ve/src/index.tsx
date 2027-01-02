import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, continueRender, delayRender, interpolate, random, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import noiDung from '../noi-dung.json';

type ND = typeof noiDung;
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VANG = '#f6d98b', DO = '#7d0d18', KEM = '#fdf3df', XANH = '#0c5a40';

if (typeof document !== 'undefined') {
  const h = delayRender('font');
  Promise.all([
    ['vietnamese', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'],
    ['latin-ext', 'U+0100-0101,U+0104-010F,U+0112-0127,U+012A-0167,U+016A-019F'],
    ['latin', 'U+0000-00FF,U+2000-206F'],
  ].map(async ([n, unicodeRange]) => {
    const x = new FontFace('Tiem', `url(${staticFile(`font/baloo-2-${n}-800-normal.woff2`)})`, {unicodeRange});
    document.fonts.add(await x.load());
  })).then(() => continueRender(h));
}

const kep = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const useNay = (tre = 0, damping = 11) => {
  const fr = useCurrentFrame();
  return spring({frame: fr - tre, fps: FPS, config: {damping, stiffness: 170, mass: 0.7}});
};
// Chữ dài tự thu nhỏ để không tràn màn hình
const co = (chu: string, max: number, rong: number) => Math.min(max, rong / (Math.max(chu.length, 1) * 0.62));

const Khung = () => <AbsoluteFill style={{margin: 27, width: 1026, height: 1866, border: '3px solid #d9b765bb', borderRadius: 30, boxSizing: 'border-box'}} />;

const Nen: React.FC<{mau: [string, string]; sang?: string; y?: number}> = ({mau, sang, y = 50}) => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{background: mau[0], overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: -1000, top: `calc(${y}% - 1540px)`, width: 3080, height: 3080, transform: `rotate(${fr * 0.12}deg)`,
      background: `repeating-conic-gradient(${mau[1]} 0deg 9deg, transparent 9deg 18deg)`, opacity: 0.75}} />
    {sang && <AbsoluteFill style={{background: `radial-gradient(circle at 50% ${y}%, ${sang}, transparent 65%)`}} />}
  </AbsoluteFill>;
};
const DO_NEN: [string, string] = ['#8d101c', '#760b16'];
const XANH_NEN: [string, string] = ['#0e5e43', '#0a4c36'];

const Chu: React.FC<{children: string; co: number; vien?: string; mau?: string; day?: number; style?: React.CSSProperties}> = ({children, co: c, vien = DO, mau = VANG, day = 0.2, style}) =>
  <div style={{fontSize: c, color: mau, WebkitTextStroke: `${c * day}px ${vien}`, paintOrder: 'stroke fill', strokeLinejoin: 'round', lineHeight: 1.15, textAlign: 'center', whiteSpace: 'nowrap', filter: 'drop-shadow(0 8px 10px #0007)', ...style}}>{children}</div>;

const Nhan: React.FC<{children: string; co: number; tre: number; style?: React.CSSProperties}> = ({children, co: c, tre, style}) => {
  const s = useNay(tre);
  return <div style={{position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${s}) rotate(-1.5deg)`, ...style}}>
    <div style={{background: KEM, border: '4px solid #e3b75f', borderRadius: 20, color: DO, fontSize: c, lineHeight: 1.25, padding: '8px 42px 2px', whiteSpace: 'nowrap', boxShadow: '0 10px 20px #0006'}}>{children}</div>
  </div>;
};

const Hoa: React.FC<{x: number; y: number; r: number; i: number}> = ({x, y, r, i}) => <g transform={`translate(${x} ${y}) rotate(${i * 47}) scale(${r / 40})`}>
  {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-22 -14 -19 -38 -5 -40L0 -34L5 -40C19 -38 22 -14 0 0Z" fill={i % 3 ? '#ffc3d6' : '#ffdbe6'} stroke="#f194b3" strokeWidth="1.5" />)}
  {[0, 72, 144, 216, 288].map((a) => <line key={a} transform={`rotate(${a + 36})`} y2="-15" stroke="#d94f7c" strokeWidth="2" />)}
  <circle r="6" fill="#d94f7c" /></g>;
const CanhDao = () => {
  const fr = useCurrentFrame();
  const g = Math.sin(fr / 22) * 1.3;
  const hoa = Array.from({length: 30}, (_, i) => { const t = random('t' + i); return {x: 330 + t * 560 + random('a' + i) * 60, y: 250 - t * 190 + (random('b' + i) - 0.5) * 150, r: 30 + random('c' + i) * 22}; });
  return <svg width={1080} height={700} style={{position: 'absolute', top: -30, transform: `rotate(${g}deg)`, transformOrigin: '100% 0'}}>
    <path d="M1100 20Q900 60 760 120T400 260M820 95Q700 40 560 70M640 180Q680 260 730 300" stroke="#4a2a1f" strokeWidth="11" fill="none" strokeLinecap="round" />
    {hoa.map((h, i) => <Hoa key={i} {...h} i={i} />)}
    <g transform={`translate(130 0) rotate(${-g * 2.5})`}>
      <line y2="170" stroke="#e9b44c" strokeWidth="4" /><rect x="-26" y="164" width="52" height="14" rx="4" fill="#f0b840" />
      <ellipse cy="232" rx="68" ry="58" fill="#e2321f" /><ellipse cy="232" rx="42" ry="58" fill="none" stroke="#f79a55" strokeWidth="4" /><ellipse cy="232" rx="15" ry="58" fill="none" stroke="#f79a55" strokeWidth="4" />
      <rect x="-26" y="286" width="52" height="14" rx="4" fill="#f0b840" />{[-14, 0, 14].map((x) => <line key={x} x1={x} x2={x} y1="300" y2="362" stroke="#f0b840" strokeWidth="5" />)}
    </g>
  </svg>;
};

const Logo: React.FC<{rong: number}> = ({rong}) => <Img src={staticFile('logo.png')} style={{width: rong, height: rong, filter: 'drop-shadow(0 12px 22px #0008)'}} />;

const PhaoGiay: React.FC<{x: number; y: number; tre?: number; so?: number}> = ({x, y, tre = 0, so = 46}) => {
  const t = (useCurrentFrame() - tre) / FPS;
  if (t < 0 || t > 1.5) return null;
  return <>{Array.from({length: so}, (_, i) => {
    const a = random('pa' + i) * Math.PI * 2, v = 300 + random('pv' + i) * 620, d = v * (1 - Math.exp(-3 * t)) ;
    return <div key={i} style={{position: 'absolute', left: x + Math.cos(a) * d, top: y + Math.sin(a) * d + 260 * t * t, width: 20, height: 20, borderRadius: i % 2 ? 10 : 4, opacity: interpolate(t, [0.9, 1.5], [1, 0], kep), background: ['#ffd24d', '#ff7f96', '#7fd6ff', '#8ee6a8', '#fff'][i % 5], transform: `rotate(${t * 400 + i * 30}deg)`}} />;
  })}</>;
};

// Món hàng hiện dần từ dưới lên kèm hạt vàng, xong thì viền sáng
const Mon: React.FC<{anh: string; x: number; y: number; w: number; h: number; tre: number; nghieng?: number; sang?: boolean}> = ({anh, x, y, w, h, tre, nghieng = 0, sang = true}) => {
  const fr = useCurrentFrame() - tre;
  const p = interpolate(fr, [0, 11], [0, 1], kep);
  const nay = 1 + 0.07 * Math.sin(interpolate(fr, [10, 18], [0, Math.PI], kep));
  const q = sang ? interpolate(fr, [14, 22], [0, 1], kep) * (0.75 + 0.25 * Math.sin(fr / 4)) : 0;
  return <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${nay}) rotate(${nghieng + Math.sin(fr / 20) * 0.7}deg)`}}>
    <Img src={staticFile('hang/' + anh)} style={{width: '100%', height: '100%', objectFit: 'contain', clipPath: p < 1 ? `inset(${(1 - p) * 100}% 0 0 0)` : undefined,
      filter: `drop-shadow(0 8px 12px #0008) drop-shadow(0 0 ${6 * q}px #ffe27a) drop-shadow(0 0 ${20 * q}px #ffc93c)`}} />
    {fr >= 0 && fr < 15 && Array.from({length: 50}, (_, i) => <div key={i} style={{position: 'absolute', left: `${10 + random(anh + i) * 80}%`, top: `calc(${(1 - p) * 100}% - ${random('u' + i) * (20 + fr * 5)}px)`, width: 12, height: 12, background: i % 3 ? '#ffd451' : '#fff6cf', opacity: interpolate(fr, [9, 15], [1, 0], kep), boxShadow: '0 0 12px #ffb300'}} />)}
  </div>;
};

const MoDau: React.FC<{d: ND}> = ({d}) => {
  const fr = useCurrentFrame();
  const cho = [[215, 1230, 420, 620, -4], [880, 1130, 470, 440, 6], [300, 1510, 560, 400, 0], [840, 1470, 390, 390, 4], [540, 1250, 510, 510, 0]];
  const c = co(d.chuLon, 620, d.chuLon.length > 4 ? 980 : 1180);
  return <AbsoluteFill><Nen mau={DO_NEN} sang="#e8893fbb" y={42} />
    {d.hoaDao && <CanhDao />}
    <div style={{position: 'absolute', top: 690 - c * 0.6, width: 1080, textAlign: 'center', fontSize: c, lineHeight: 1.2, whiteSpace: 'nowrap', background: 'linear-gradient(#fff3c0 25%, #f4c84f 55%, #c98a17 82%)', WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 12px 6px #5a0610)', transform: `scale(${interpolate(fr, [0, 5, 10], [1.25, 0.97, 1], kep)})`}}>{d.chuLon}</div>
    {d.anhMoDau.slice(0, 5).map((a, i) => { const [x, y, w, h, r] = cho[i]; const s = spring({frame: fr - 8 - i * 5, fps: FPS, config: {damping: 12, stiffness: 150, mass: 0.7}});
      const q = interpolate(fr, [45, 55], [0, 1], kep) * (0.7 + 0.3 * Math.sin(fr / 4 + i));
      return <Img key={i} src={staticFile('hang/' + a)} style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, objectFit: 'contain', transform: `translateY(${(1 - s) * 1300}px) rotate(${r}deg)`, filter: `drop-shadow(0 10px 14px #0008) drop-shadow(0 0 ${18 * q}px #ffc93c)`}} />; })}
    <Nhan co={co(d.cauHoi, 84, 1000)} tre={38} style={{top: 1700}}>{d.cauHoi}</Nhan><Khung /></AbsoluteFill>;
};

const CanhLogo: React.FC<{d: ND}> = ({d}) => {
  const fr = useCurrentFrame(), s = useNay(0);
  return <AbsoluteFill><Nen mau={DO_NEN} sang="#e8893fbb" y={42} />{d.hoaDao && <CanhDao />}
    <div style={{position: 'absolute', left: 540 - fr * 32, top: 800 - fr * 32, width: fr * 64, height: fr * 64, border: '18px solid #f6d98b', borderRadius: '50%', boxSizing: 'border-box', opacity: interpolate(fr, [5, 26], [0.9, 0], kep)}} />
    <div style={{position: 'absolute', left: 170, top: 430, transform: `scale(${s})`}}><Logo rong={740} /></div>
    <PhaoGiay x={540} y={800} tre={3} />
    <div style={{position: 'absolute', top: 1260, width: 1080, transform: `scale(${useNay(7)})`}}><Chu co={co(d.tenTiem, 118, 1060)}>{d.tenTiem}</Chu></div><Khung /></AbsoluteFill>;
};

const Tiem: React.FC<{d: ND}> = ({d}) => {
  const fr = useCurrentFrame(), {durationInFrames: n} = useVideoConfig();
  const cho = [[200, 1560, 300, 430, -4], [880, 1490, 400, 330, 5], [290, 1700, 420, 300, 0], [780, 1690, 290, 290, 0], [540, 1480, 340, 340, 0]];
  return <AbsoluteFill style={{background: '#7c7f86'}}>
    <Img src={staticFile('tiem-ngay.jpg')} style={{position: 'absolute', width: 1080, height: 1920, transformOrigin: '38% 52%', transform: `scale(${interpolate(fr, [0, n], [1, 1.35], kep)})`}} />
    {d.tieuDe.map((t, i) => <div key={i} style={{position: 'absolute', top: 70 + i * 185, width: 1080, transform: `scale(${useNay(i * 4)})`}}><Chu co={co(t, 165, 1000)}>{t}</Chu></div>)}
    {d.anhMoDau.slice(0, 5).map((a, i) => <Mon key={i} anh={a} x={cho[i][0]} y={cho[i][1]} w={cho[i][2]} h={cho[i][3]} nghieng={cho[i][4]} tre={12 + i * 5} sang={false} />)}<Khung /></AbsoluteFill>;
};

const bocuc = (n: number): number[][] => n === 1 ? [[0.5, 0.48, 0.8, 0.92]] : n === 2 ? [[0.28, 0.44, 0.5, 0.72], [0.73, 0.5, 0.5, 0.72]] : n === 3 ? [[0.27, 0.29, 0.5, 0.52], [0.74, 0.29, 0.5, 0.52], [0.5, 0.69, 0.5, 0.5]] : [[0.27, 0.27, 0.51, 0.46], [0.75, 0.27, 0.48, 0.46], [0.27, 0.66, 0.5, 0.36], [0.75, 0.66, 0.44, 0.36]];

const DanhSach: React.FC<{d: ND; moc: number[]}> = ({d, moc}) => {
  const fr = useCurrentFrame(), n = d.nhom.length;
  let k = 0; moc.slice(0, n).forEach((m, i) => { if (fr >= m) k = i; });
  const mo = (i: number) => { // 0 = thu gọn, 1 = mở rộng
    const vao = i === 0 ? 1 : interpolate(fr, [moc[i] - 3, moc[i] + 5], [0, 1], kep);
    return vao * (i === n - 1 ? 1 : interpolate(fr, [moc[i + 1] - 3, moc[i + 1] + 5], [1, 0], kep)); };
  const cachO = 22, thap = 192, cao = 1650 - (n - 1) * (thap + cachO);
  const xanh = interpolate(fr, moc.slice(1, n).flatMap((m) => [m - 3, m + 5]).concat(n < 2 ? [0, 1] : []), d.nhom.slice(1).flatMap((_, i) => i % 2 ? [1, 0] : [0, 1]).concat(n < 2 ? [0, 0] : []), kep);
  const xongLuc = d.nhom.map((g, i) => moc[i] + 6 + g.anh.length * 8 + 6);
  const xong = xongLuc.filter((x) => fr >= x).length;
  let y = 228;
  return <AbsoluteFill><Nen mau={DO_NEN} /><AbsoluteFill style={{opacity: xanh}}><Nen mau={XANH_NEN} /></AbsoluteFill>
    <div style={{position: 'absolute', left: 55, top: 52, width: 970, height: 152, borderRadius: 30, background: 'linear-gradient(#2c0a0a,#170404)', border: '4px solid #d9b765', boxSizing: 'border-box', transform: `translateY(${(1 - useNay(0, 14)) * -260}px)`}}>
      <div style={{position: 'absolute', left: 44, top: 10, fontSize: co(d.tenDanhSach, 62, 640), lineHeight: '76px', color: VANG, whiteSpace: 'nowrap'}}>{d.tenDanhSach}</div>
      <div style={{position: 'absolute', right: 44, top: 10, fontSize: 62, lineHeight: '76px', color: '#fff'}}>{xong}/{n}</div>
      <div style={{position: 'absolute', left: 66, right: 66, top: 112, height: 6, background: '#6b3a2c', borderRadius: 3}}>
        <div style={{height: 6, background: '#f6c445', width: `${n > 1 ? 100 * Math.max(0, xong - 1) / (n - 1) : 100}%`}} />
        {d.nhom.map((_, i) => { const r = i < xong ? 46 * spring({frame: fr - xongLuc[i], fps: FPS, config: {damping: 9}}) : 22; return <div key={i} style={{position: 'absolute', left: `calc(${n > 1 ? 100 * i / (n - 1) : 50}% - ${r / 2}px)`, top: 3 - r / 2, width: r, height: r, borderRadius: '50%', background: i < xong ? '#f6c445' : '#8a4b38'}}>
          {i < xong && <svg viewBox="0 0 24 24" style={{width: '100%', display: 'block'}}><path d="M6 12.5l4 4 8-9" stroke="#2c0a0a" strokeWidth="3.4" fill="none" strokeLinecap="round" /></svg>}</div>; })}
      </div>
    </div>
    {d.nhom.map((g, i) => {
      const m = mo(i), h = thap + (cao - thap) * m, y0 = y; y += h + cachO; const t = moc[i];
      const s = spring({frame: fr - i * 2, fps: FPS, config: {damping: 15}});
      const ch = fr < t - 3;
      return <div key={i} style={{position: 'absolute', left: 55, top: y0, width: 970, height: h, border: '4px solid #d9b765', borderRadius: 30, background: `rgba(255,225,200,${0.05 + 0.2 * m})`, boxSizing: 'border-box', transform: `translateY(${(1 - s) * 500}px)`}}>
        {m < 1 && <div style={{position: 'absolute', left: 130, right: 20, top: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', opacity: 1 - m, filter: ch ? 'brightness(.35)' : undefined}}>
          {g.anh.map((a) => <Img key={a} src={staticFile('hang/' + a)} style={{height: 158, width: 760 / Math.max(3, g.anh.length), objectFit: 'contain'}} />)}</div>}
        {m > 0 && <div style={{position: 'absolute', inset: 0, opacity: m}}><Sequence from={t} layout="none">
          {g.anh.slice(0, 4).map((a, j) => { const [x, yy, w, hh] = bocuc(g.anh.length)[j]; return <Mon key={a} anh={a} x={x * 962} y={yy * h} w={w * 962} h={hh * h} tre={5 + j * 8} nghieng={(j % 2 ? 2 : -2)} />; })}
          <Nhan co={co(g.nhan, 84, 860)} tre={xongLuc[i] - t} style={{bottom: 14}}>{g.nhan}</Nhan></Sequence></div>}
        <div style={{position: 'absolute', left: 16, top: interpolate(m, [0, 1], [(thap - 104) / 2 - 4, 14]), width: 96, height: 96, borderRadius: '50%', background: XANH, border: '5px solid #e9c878', color: VANG, fontSize: 66, lineHeight: '106px', textAlign: 'center', boxShadow: '0 4px 10px #0006'}}>{i + 1}</div>
      </div>; })}
    <PhaoGiay x={540} y={900} tre={xongLuc[n - 1]} /><Khung /></AbsoluteFill>;
};

const Chot: React.FC<{d: ND}> = ({d}) => {
  const fr = useCurrentFrame(), n = d.nhom.length, go = Math.floor(interpolate(fr, [38, 62], [0, d.khungBinhLuan.length], kep));
  return <AbsoluteFill><Nen mau={DO_NEN} />
    <div style={{position: 'absolute', top: 170, width: 1080, transform: `scale(${useNay(0)})`}}><Chu co={co(d.cauChot, 140, 1060)}>{d.cauChot}</Chu></div>
    {d.nhom.slice(0, 4).map((g, i) => { const s = spring({frame: fr - 6 - i * 5, fps: FPS, config: {damping: 11}}); const le = n % 2 === 1 && i === n - 1;
      return <div key={i} style={{position: 'absolute', left: le ? 302 : 55 + (i % 2) * 495, top: 400 + Math.floor(i / 2) * 560, width: 475, height: 515, background: i % 3 === 1 ? '#fbe3a4' : KEM, border: '6px solid #e3b75f', borderRadius: 36, boxSizing: 'border-box', transform: `scale(${s}) rotate(${i % 2 ? 1 : -1}deg)`, boxShadow: '0 12px 22px #0006'}}>
        {g.anh.slice(0, 2).map((a, j) => <Img key={a} src={staticFile('hang/' + a)} style={{position: 'absolute', objectFit: 'contain', ...(g.anh.length === 1 ? {left: 50, top: 35, width: 363, height: 433} : {left: j ? 165 : 22, top: j ? 235 : 32, width: 275, height: 240}), filter: 'drop-shadow(0 6px 8px #0005)'}} />)}
        <div style={{position: 'absolute', left: -22, top: -22, width: 100, height: 100, borderRadius: '50%', background: XANH, border: '5px solid #e9c878', color: VANG, fontSize: 66, lineHeight: '110px', textAlign: 'center'}}>{i + 1}</div></div>; })}
    <div style={{position: 'absolute', left: 130, top: 1560, width: 820, height: 180, borderRadius: 60, background: KEM, boxShadow: '0 10px 20px #0006', color: DO, fontSize: co(d.khungBinhLuan, 88, 800), lineHeight: '194px', textAlign: 'center', transform: `scale(${useNay(30)})`}}>{d.khungBinhLuan.slice(0, go)}</div>
    {Array.from({length: 9}, (_, i) => { const t = (fr - 48 - i * 4) / FPS; return t > 0 ? <svg key={i} viewBox="0 0 24 24" style={{position: 'absolute', width: 84, left: 560 + random('h' + i) * 400 + Math.sin(t * 5 + i) * 25, top: 1560 - t * 620, opacity: interpolate(t, [0.8, 1.4], [1, 0], kep)}}><path d="M12 21C4 14 2 11 2 7.5A5 5 0 0 1 12 6a5 5 0 0 1 10 1.5C22 11 20 14 12 21Z" fill="#f0324b" /></svg> : null; })}<Khung /></AbsoluteFill>;
};

const Ket: React.FC<{d: ND}> = ({d}) => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{background: 'linear-gradient(#050b26, #16215a 62%, #1d2a6b)'}}>
    {Array.from({length: 34}, (_, i) => <div key={i} style={{position: 'absolute', left: random('sx' + i) * 1080, top: random('sy' + i) * 1080, width: 8, height: 8, borderRadius: 4, background: '#ffe9ad', opacity: 0.45 + 0.4 * Math.sin(fr / 9 + i)}} />)}
    <Img src={staticFile('tiem-dem.png')} style={{position: 'absolute', bottom: 0, width: 1080, transformOrigin: '50% 100%', transform: `scale(${interpolate(fr, [0, 100], [1, 1.04])})`}} />
    <div style={{position: 'absolute', left: 332, top: 82, transform: `scale(${useNay(0)})`}}><Logo rong={416} /></div>
    <div style={{position: 'absolute', top: 528, width: 1080, transform: `scale(${useNay(5)})`}}><Chu co={co(d.tenTiem, 108, 1040)}>{d.tenTiem}</Chu></div>
    {d.lienHe.map((t, i) => <div key={i} style={{position: 'absolute', top: 680 + i * 84, width: 1080, opacity: interpolate(fr, [14 + i * 5, 20 + i * 5], [0, 1], kep), transform: `translateY(${interpolate(fr, [14 + i * 5, 22 + i * 5], [40, 0], kep)}px)`}}><Chu co={co(t, 62, 1080)} mau={KEM} vien="#1c0d12">{t}</Chu></div>)}
    <div style={{position: 'absolute', top: 955, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${useNay(32) * (1 + 0.025 * Math.sin(fr / 5))})`}}><div style={{background: '#1f6fe0', border: '6px solid #fff', borderRadius: 70, color: '#fff', fontSize: co(d.nutCuoi, 78, 900), lineHeight: '124px', padding: '6px 60px 0', whiteSpace: 'nowrap'}}>{d.nutCuoi}</div></div><Khung /></AbsoluteFill>;
};

const moc = (d: ND) => { const g = d.giay; let t = 0; const a = d.nhom.map((_, i) => { const m = f(t); t += g.nhom[i] ?? 2.5; return m; });
  const s = [g.moDau, g.logo, g.tiem, t, g.chot, g.ket]; const b: number[] = [0]; s.forEach((x) => b.push(b[b.length - 1] + x)); return {nhom: a, b: b.map(f)}; };
const Video: React.FC<ND> = (d) => {
  const {nhom, b} = moc(d);
  return <AbsoluteFill style={{fontFamily: 'Tiem', fontWeight: 800, background: '#000'}}>
    {[<MoDau d={d} />, <CanhLogo d={d} />, <Tiem d={d} />, <DanhSach d={d} moc={nhom} />, <Chot d={d} />, <Ket d={d} />].map((c, i) => <Sequence key={i} from={b[i]} durationInFrames={b[i + 1] - b[i]}>{c}</Sequence>)}
    {d.tieng && <Audio src={staticFile(d.tieng)} />}</AbsoluteFill>;
};
registerRoot(() => <Composition id="HangVe" component={Video} defaultProps={noiDung} width={1080} height={1920} fps={FPS} durationInFrames={720} calculateMetadata={({props}) => ({durationInFrames: moc(props).b[6]})} />);

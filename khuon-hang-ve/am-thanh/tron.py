"""Ghép giọng + nhạc + hiệu ứng, học theo video "Trông tiệm hộ mẹ - Tập 2".
Nhạc 117,5 nhịp/phút, đổi tâm trạng theo cảnh, nhỏ xuống khi có lời, to lên ở khoảng nghỉ.
Dùng: python am-thanh/tron.py <thư mục giọng có 1.wav..13.wav>   (thiếu giọng thì để trống chỗ)"""
import json,os,subprocess,sys,wave
import numpy as np
G=os.path.dirname(os.path.abspath(__file__));sr=44100;NHIP=60/117.5;rng=np.random.default_rng(4)
loi=json.load(open(G+'/loi-tap-4.json'));tm=sys.argv[1] if len(sys.argv)>1 else ''
def doc(p):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
MO={'1','2','3','6','8','9','10','12','13'}  # câu mở cảnh mới, rơi đúng phách
t=.12;gi=[]
for c in loi:
    if c['id'] in MO and c['id']!='1': t=np.ceil((t-.12)/(NHIP/2)-1e-6)*NHIP/2+.12
    p=f"{tm}/{c['id']}.wav";x=doc(p) if os.path.exists(p) else None
    if x is not None:
        r=np.sqrt(np.mean(x[abs(x)>.02]**2));x=x/r*.19
        c['dai']=len(x)/sr
    gi.append((t,x));c['tu']=round(t,3);c['den']=round(t+c['dai'],3);t+=c['dai']+c['nghi']
dai=round(np.ceil(t*30)/30,4);N=int(dai*sr);T=lambda i:next(c for c in loi if c['id']==str(i))['tu'];D=lambda i:next(c for c in loi if c['id']==str(i))['den']
SAP=T(13)+(D(13)-T(13))*.5+2.8  # cửa đóng sập ở cảnh kết 3D
json.dump({'dai':dai,'sap':round(SAP,3),'loi':[{k:c[k] for k in('id','ai','noi','tu','den')} for c in loi]},open(G+'/../src/tap-4.json','w'),ensure_ascii=False,indent=1)
hz=lambda n:440*2**((n-69)/12)
def tat(x,ms=25): k=int(ms*sr/1000);x=x.copy();x[-k:]*=np.linspace(1,0,k);return x
def go(n,d=.5,s=1):   # đàn gỗ
    q=np.arange(int(d*sr))/sr;f=hz(n);return tat(s*(np.sin(2*np.pi*f*q)*np.exp(-7*q)+.35*np.sin(2*np.pi*4*f*q)*np.exp(-22*q)+.12*np.sin(2*np.pi*9.2*f*q)*np.exp(-60*q))*np.minimum(1,q/.002))
def tram(n,d=.42):
    q=np.arange(int(d*sr))/sr;f=hz(n);return tat((np.sin(2*np.pi*f*q)+.4*np.sin(4*np.pi*f*q)+.15*np.sin(6*np.pi*f*q))*np.exp(-5*q)*np.minimum(1,q/.005))
def lac(d=.05): q=np.arange(int(d*sr))/sr;return np.diff(rng.normal(size=q.size+1))*np.exp(-70*q)
def trong(): q=np.arange(int(.16*sr))/sr;return np.sin(2*np.pi*(55*q+6*(1-np.exp(-35*q))))*np.exp(-18*q)
m=np.zeros(N+2*sr);h=np.zeros(N+2*sr)
def dat(b,a,x,g=1): i=int(a*sr);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
# tâm trạng: (từ, đến, kiểu, vòng hợp âm [gốc, 3 nốt])
C=(48,[60,64,67]);Gg=(43,[59,62,67]);Am=(45,[57,60,64]);F=(41,[57,60,65]);E=(40,[56,59,64]);Dm=(38,[57,62,65]);DD=(50,[62,66,69]);EE=(40,[64,68,71])
DOAN=[(0,T(3),'vui',[C,Gg,Am,F]),(T(3),T(4),'len',[C]),(T(4),T(5),'len',[DD]),(T(5),D(5)+.4,'len',[EE]),
 (T(6),D(7)+.35,'ren',[Am,E,Am,Dm]),(D(8)+.1,T(9),'am',[Am]),(T(9),T(10),'ren',[Dm,E]),(T(10),T(12),'am',[Am,E,F,E]),(T(12),T(13),'vui',[F,Gg,Am,Gg]),(T(13),SAP-.1,'vui',[C,F,Gg,C]),(SAP+.45,dai-1.2,'ren',[C,F,C])]
for a,b,k,ha in DOAN:
    q0=int(np.ceil((a-.12)/NHIP-1e-3))
    for q in range(q0,999):
        s=.12+q*NHIP
        if s>=b-.05: break
        g,n=ha[((q-q0)//(2 if k=='vui' else 4))%len(ha)];j=q-q0
        if k in('vui','len'):
            dat(m,s,tram(g if j%2==0 else g+7),.55);dat(m,s,trong(),.5 if j%2==0 else .15)
            for z in n: dat(m,s+NHIP/2,go(z,.22),.22)
            mel=[n[2]+12,n[1]+12,n[2]+12,n[0]+24][j%4];dat(m,s,go(mel),.42)
            if j%2: dat(m,s+NHIP/2,go(n[j%3]+12),.34)
            for e in(0,.5): dat(m,s+e*NHIP,lac(),.10 if e else .05)
        elif k=='ren':
            dat(m,s,tram(g,.16),.6)
            dat(m,s+NHIP/2,go(n[j%3],.14),.38)
            if j%4==3: dat(m,s+NHIP*.75,go(n[1]+12,.14),.3)
        else:
            dat(m,s,tram(g,.5),.6);dat(m,s,go(n[2-j%3],.6),.45)
            if j%2: dat(m,s+NHIP/2,go(n[j%3]-12,.4),.3)
for i,z in enumerate([60,64,67,72,76]): dat(m,dai-1.15+i*.05,go(z,1.1),.5)
# hiệu ứng
def bup(f=620): q=np.arange(int(.1*sr))/sr;return np.sin(2*np.pi*f*q*(1+4*q))*np.exp(-42*q)
def vu(d=.3): q=np.linspace(0,1,int(d*sr));return np.convolve(rng.normal(size=q.size),np.ones(10)/10,'same')*np.sin(np.pi*q)**2
def chuong(f=1568,d=1): q=np.arange(int(d*sr))/sr;return sum(a*np.sin(2*np.pi*f*r*q)*np.exp(-e*q) for a,r,e in[(1,1,5),(.5,2.76,8),(.3,5.4,12)])/1.8
def xu(): return np.concatenate([chuong(1975,.08),chuong(2637,.5)])
def dong():  q=np.arange(int(.5*sr))/sr;return np.sin(2*np.pi*(70*q+10*(1-np.exp(-30*q))))*np.exp(-8*q)+.3*rng.normal(size=q.size)*np.exp(-40*q)
def rac(): x=np.zeros(int(.35*sr));[dat(x,a,rng.normal(size=int(.03*sr))*np.exp(-np.arange(int(.03*sr))/300)) for a in(0,.05,.085,.17,.2)];return x
def tuot(): # "oạp oạp" hụt hẫng
    x=np.zeros(int(1.3*sr))
    for i,(f,d) in enumerate([(311,.24),(294,.24),(277,.24),(262,.55)]):
        q=np.arange(int(d*sr))/sr;ph=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*6*q)*(i==3)))/sr;dat(x,i*.24,sum(np.sin(k*ph)/k for k in(1,2,3,4,5))*np.minimum(1,q/.03)*np.minimum(1,(d-q)/.05)*.5)
    return x
for i in(2,3,6,9,10,12,13): dat(h,T(i)-.18,vu(),.30)
dat(h,T(1),dong(),.5)
for i,fz in((3,0),(4,1),(5,2)): dat(h,D(i)-.28,xu(),.16);dat(h,D(i)-.3,bup(560+fz*110),.22)
for k in(0,.5,1): dat(h,T(6)+1.1+k*.5,chuong(2093+k*600,.5),.07)
dat(h,D(7)+.12,rac(),.28);dat(h,D(7)+.5,rac(),.24)
dat(h,T(8)-.12,chuong(1318,.9),.2);dat(h,T(8)-.02,chuong(1046,.9),.2);dat(h,D(8)-.35,dong(),.6)
dat(h,D(9)-.35,dong(),.5);dat(h,D(10)-.4,dong(),.6);dat(h,D(11)+.02,tuot(),.16)
for k in range(4): dat(h,T(12)+1.0+k*.27,bup(560+k*70),.2)
def cua(d):  # cửa xếp sắt kéo: lách cách từng nan, nhanh dần
    x=np.zeros(int(d*sr)+sr);q=0.
    while q<d:
        n=int(.06*sr);e=np.exp(-np.arange(n)/500);z=np.arange(n)/sr
        dat(x,q,(rng.normal(size=n)*.5+np.sin(2*np.pi*rng.uniform(900,1500)*z)+.6*np.sin(2*np.pi*rng.uniform(2300,3200)*z))*e,rng.uniform(.5,1));q+=.075-.03*q/d
    return x[:int(d*sr)+int(.1*sr)]
def sapcua(): # cửa sập: trầm + ngân kim loại
    q=np.arange(int(.9*sr))/sr;return 1.1*np.sin(2*np.pi*(58*q+8*(1-np.exp(-30*q))))*np.exp(-9*q)+.5*rng.normal(size=q.size)*np.exp(-45*q)+sum(.16*np.sin(2*np.pi*f*q)*np.exp(-e*q) for f,e in((410,7),(667,9),(1130,12),(1870,16)))
a13=SAP-2.8
dat(h,a13+.55,cua(1.15),.2);dat(h,a13+2.1,cua(.68),.24);dat(h,SAP-.03,sapcua(),.75)
dat(h,SAP+.3,bup(480),.25);dat(h,SAP+.36,rac(),.05);dat(h,SAP+.75,chuong(1568,1.2),.16);dat(h,SAP+.98,bup(600),.15);dat(h,SAP+1.22,bup(720),.15)
# nhạc nhường lời
m,h=m[:N],h[:N];m/=np.sqrt(np.mean(m[abs(m)>1e-3]**2));v=np.zeros(N)
muc=np.full(N,.135)
for c,(a,x) in zip(loi,gi):
    muc[int(max(0,a-.05)*sr):int((a+c['dai']+.05)*sr)]=.062
    if x is not None: dat(v,a,x)
muc[int((D(13)+.05)*sr):int((SAP+.3)*sr)]=.06  # nhường tiếng cửa kéo
w=int(.12*sr);muc=np.convolve(np.pad(muc,w,'edge'),np.hanning(w)/np.hanning(w).sum(),'same')[w:-w]
x=v+m*muc+h
x[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr));x=np.tanh(x*1.25)/np.tanh(1.25)*.92
ra='/tmp/tron.wav' if not tm else tm+'/tron.wav'
with wave.open(ra,'wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((x*32000).clip(-32767,32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i',ra,'-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-ac','2','-b:a','192k',G+'/../public/tieng-tap-4.m4a'],check=True)
print('dài',dai,[c['tu'] for c in loi])

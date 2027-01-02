"""Trộn tiếng video Hộp bánh hay kim chỉ, có cảnh kết 3D đóng cửa. Dùng: python am-thanh/tron-hop-banh.py"""
import numpy as np,wave,subprocess,os,tempfile
G=os.path.dirname(os.path.abspath(__file__))
KET=18.2;SAP=KET+2.8;DAI=24.6  # giây: vào cảnh kết, cửa đóng sập, hết video
sr=44100;N=int(DAI*sr);rng=np.random.default_rng(3)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',G+'/giong-hop-banh/loi.mp3','-af','loudnorm=I=-15:TP=-2','-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
def gay(f,d=1.1):
    n=int(d*sr);p=int(sr/f);b=rng.uniform(-1,1,p);o=np.zeros(n)
    for i in range(0,n,p):
        k=min(p,n-i);o[i:i+k]=b[:k];b=.994*.5*(b+np.roll(b,1))
    return o
m=np.zeros(N+2*sr);beat=60/108
ch=[[262,330,392,523],[196,294,392,494],[220,330,440,523],[175,262,349,440]]
for k in range(int((DAI-1.6)/beat)):
    if SAP-.15<k*beat<SAP+.45: continue  # lặng khi cửa sập
    c=ch[(k//4)%4]
    for j,(dt,f) in enumerate([(0,c[k%4]),(beat/2,c[(k+2)%4]*(2 if k%2 else 1))]):
        t=int((k*beat+dt)*sr);g=gay(f);m[t:t+len(g)]+=g*(.5 if j else .7)
    if k%4==0: g=gay(c[0]/2);m[int(k*beat*sr):][:len(g)]+=g
for i,z in enumerate((262,330,392,523,659)): g=gay(z,1.5);m[int((DAI-1.5+i*.05)*sr):][:len(g)]+=g*.8
m=m[:N];m/=abs(m).max()
mix=np.zeros(N);mix[:len(v)]+=v[:N]
q=np.arange(N)/sr;env=np.where(q<KET-.25,.085,np.where(q<SAP+.3,.22,.65));env=np.convolve(env,np.ones(8000)/8000,'same');mix+=m*env
def them(t,x,g): i=int(t*sr);x=x[:N-i];mix[i:i+len(x)]+=x*g
def pop(f=700): t=np.arange(int(.09*sr))/sr;return np.sin(2*np.pi*f*t*(1+4*t))*np.exp(-45*t)
def vu(): t=np.linspace(0,1,int(.28*sr));x=rng.normal(size=t.size);return np.convolve(x,np.ones(12)/12,'same')*np.sin(np.pi*t)**2
def leng(): t=np.arange(int(.9*sr))/sr;return sum(np.sin(2*np.pi*f*t)*np.exp(-5*t) for f in(1568,2093,3136))/3
for t in(3.15,6.8,9.4,11.4,14.3,18.05): them(t,vu(),.35)
for t in(0,1.68,2.4,14.9,15.15,15.4,15.65): them(t,pop(),.3)
them(12.45,leng(),.18)
def cua(d):  # cửa xếp sắt kéo lách cách, nhanh dần
    x=np.zeros(int((d+.2)*sr));t=0.
    while t<d:
        n=int(.06*sr);z=np.arange(n)/sr;x[int(t*sr):][:n]+=rng.uniform(.5,1)*np.exp(-np.arange(n)/500)*(rng.normal(size=n)*.5+np.sin(2*np.pi*rng.uniform(900,1500)*z)+.6*np.sin(2*np.pi*rng.uniform(2300,3200)*z));t+=.075-.03*t/d
    return x
def sapcua():
    z=np.arange(int(.9*sr))/sr;return 1.1*np.sin(2*np.pi*(58*z+8*(1-np.exp(-30*z))))*np.exp(-9*z)+.5*rng.normal(size=z.size)*np.exp(-45*z)+sum(.16*np.sin(2*np.pi*f*z)*np.exp(-e*z) for f,e in((410,7),(667,9),(1130,12),(1870,16)))
them(KET+.55,cua(1.15),.22);them(KET+2.1,cua(.68),.26);them(SAP-.03,sapcua(),.6)
them(SAP+.3,pop(480),.25);them(SAP+.75,leng(),.16);them(SAP+.98,pop(600),.15);them(SAP+1.22,pop(720),.15)
mix[-int(.6*sr):]*=np.linspace(1,0,int(.6*sr))
mix=np.tanh(mix*1.05)
with tempfile.TemporaryDirectory() as d:
    with wave.open(d+'/a.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32000).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg','-v','error','-y','-i',d+'/a.wav','-af','loudnorm=I=-15:TP=-1.5','-ar','44100','-ac','2','-b:a','192k',G+'/../public/tieng-hop-banh.m4a'],check=True)

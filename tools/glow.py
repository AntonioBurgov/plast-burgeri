# Огненият фон: assets/img/glow.webp (дим от плавен шум върху жар)
import numpy as np, cv2, subprocess, os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..'); R=np.random.default_rng(4); W,H=2000,1125
def fbm(o=6,b=3):
    s=np.zeros((H,W),np.float32); a=1
    for i in range(o): n=R.random((b*2**i+2,int(b*1.8*2**i)+2)).astype(np.float32); s+=a*cv2.resize(n,(W,H),interpolation=cv2.INTER_CUBIC); a*=.5
    return (s-s.min())/(s.max()-s.min())
x,y=np.meshgrid(np.linspace(0,1,W),np.linspace(0,1,H)); n=fbm(); m=fbm(5,2)
d=np.hypot((x-.70)*1.25,(y-.52)*.95)+(n-.5)*.34; t=np.clip(1-d/.62,0,1)**1.25*(.72+.5*m); t=np.clip(t,0,1)
S=[0,.18,.42,.66,.86,1]; C=np.array([[0x24,4,2],[0x4c,9,4],[0xa8,0x2a,0x10],[0xe0,0x6a,0x1e],[0xf4,0xa8,0x36],[0xff,0xd8,0x62]],float)
im=np.dstack([np.interp(t,S,C[:,i]) for i in(2,1,0)])+R.normal(0,1.6,(H,W,1)); cv2.imwrite('render/glow.png',im.clip(0,255).astype(np.uint8))
subprocess.run('cwebp -quiet -q 88 -m 6 render/glow.png -o assets/img/glow.webp',shell=True,check=True)

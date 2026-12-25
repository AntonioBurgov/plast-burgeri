# Изрязва слоевете от сивия фон: snimki/N.webp -> render/<ключ>.png и assets/img/<ключ>.webp
import numpy as np, cv2, json, subprocess, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
K={4:'gore',5:'kufte',6:'chedar',7:'domat',8:'salata',9:'kisel',10:'dolu'}
box={}
for n,k in K.items():
    im=cv2.imread(f'snimki/{n}.webp').astype(np.float32); h,w=im.shape[:2]
    bg=np.median(np.concatenate([im[:200].reshape(-1,3),im[-200:].reshape(-1,3)]),0)
    lab=cv2.cvtColor(im/255,cv2.COLOR_BGR2LAB); lb=cv2.cvtColor((bg/255)[None,None].astype(np.float32),cv2.COLOR_BGR2LAB)[0,0]
    d=np.linalg.norm(lab-lb,axis=2)
    near=(d<5.5).astype(np.uint8)
    cc,L,st,_=cv2.connectedComponentsWithStats(near,connectivity=4)
    rim=set(np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]]))-{0}; back=np.isin(L,list(rim))
    for x,y in {'kisel':[(644,574),(877,574)]}.get(k,[]):      # фонът, който се вижда между пръстените лук
        m=np.zeros((h+2,w+2),np.uint8); cv2.floodFill(lab.copy(),m,(x,y),0,(4,4,4),(9,4,4),4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8)); m=m[1:-1,1:-1]>0; print(k,'дупка',int(m.sum())); back|=m if m.sum()<4000 else False
    fg=(~back).astype(np.uint8); c2,L2,s2,_=cv2.connectedComponentsWithStats(fg); fg=np.isin(L2,[i for i in range(1,c2) if s2[i,4]>4000]).astype(np.uint8)
    # мек ръб: сигурно вътре / сигурно вън, помежду им прозрачност по цвета
    e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)); core=cv2.erode(fg,e); out=1-cv2.dilate(fg,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3)))
    # чистият цвят на предмета се разлива навън от сърцевината
    _,ix=cv2.distanceTransformWithLabels((1-core).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.where(core==1); lut=np.zeros((ix.max()+1,3),np.float32); lut[ix[ys,xs]]=im[ys,xs]; F=cv2.GaussianBlur(lut[ix],(0,0),1.2)
    df=F-bg; a=((im-bg)*df).sum(2)/np.maximum((df*df).sum(2),1); a=np.clip(a,0,1); a[core==1]=1; a[out==1]=0
    # където предметът е почти колкото фона (хляб, бял лук), решава маската, не цветът
    weak=np.linalg.norm(df,axis=2)<45; soft=cv2.GaussianBlur(fg.astype(np.float32),(0,0),.9); a=np.where((core==0)&(out==0)&weak,soft,a)
    C=np.where((core==1)[...,None],im,F); rgba=np.dstack([C,a*255]).clip(0,255).astype(np.uint8)
    y,x=np.where(a>.05); b=[int(x.min())-6,int(y.min())-6,int(x.max())+7,int(y.max())+7]; box[k]=b; r=rgba[b[1]:b[3],b[0]:b[2]]
    cv2.imwrite(f'render/{k}.png',r); subprocess.run(['cwebp','-quiet','-q','92','-m','6','-sharp_yuv','-alpha_q','100',f'render/{k}.png','-o',f'assets/img/{k}.webp'],check=True); print(k,b,r.shape[1],'x',r.shape[0],'фон',bg.round())
json.dump(box,open('render/box.json','w'))

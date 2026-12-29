import numpy as np,sys
from PIL import Image,ImageDraw,ImageFilter
S=1280/1740
src=np.asarray(Image.open('people.jpg').convert('RGB').resize((1280,717),Image.LANCZOS),np.float32)
H,W=717,1280
def gb(a,sx,sy):
    def k(s):
        r=int(3*s)+1;x=np.arange(-r,r+1);g=np.exp(-x*x/2/s/s);return g/g.sum(),r
    for ax,s in((1,sx),(0,sy)):
        if s>0:
            g,r=k(s);p=np.pad(a,[(r,r) if i==ax else (0,0) for i in range(a.ndim)],'edge')
            a=sum(g[i]*np.take(p,np.arange(i,i+a.shape[ax]),ax) for i in range(len(g)))
    return a
def poly(pts,sx=14,sy=5):
    m=Image.new('L',(W,H));ImageDraw.Draw(m).polygon([(x*S,y*S) for x,y in pts],fill=255)
    return gb(np.asarray(m,np.float32)/255,sx,sy)
# ---- background without the people
hole=np.zeros((H,W),bool)
for x0,y0,x1,y1 in[(0,375,170,900),(330,225,560,560),(310,480,640,760),(230,640,700,975),(620,320,930,930),(950,120,1450,975),(1470,370,1740,940)]:
    hole[int(y0*S):int(y1*S)+1,int(x0*S):int(x1*S)+1]=1
smooth=gb(src,8,1)
low=src.copy()
for y in range(H):
    ok=np.where(~hole[y])[0]
    if len(ok)<4: continue
    for c in range(3): low[y,:,c]=np.where(hole[y],np.interp(np.arange(W),ok,smooth[y,ok,c]),src[y,:,c])
m=gb(hole.astype(np.float32),12,4)[...,None]
low=low*(1-m)+gb(low,30,6)*m
# the wall is made of upright shapes, so its hidden parts continue what shows above them
top=src[int(20*S):int(120*S)].mean(0);up=np.repeat(gb(top[None],6,0),H,0)
for x0,y0,x1 in((0,375,170),(330,225,560),(620,320,930),(1470,370,1740)):
    c=gb(src[int((y0-60)*S):int((y0-22)*S)].mean(0)[None],6,0);a,b=int(x0*S),min(W,int(x1*S)+40)
    e=np.clip((np.arange(W)-a+30)/30,0,1)*np.clip((b-np.arange(W))/30,0,1)
    if x0==0: e=np.clip((b-np.arange(W))/30,0,1)
    if x1==1740: e=np.clip((np.arange(W)-a+30)/30,0,1)
    up=up*(1-e[None,:,None])+c*e[None,:,None]
wall=src*(1-m)+up*m
# the small bright marks at the foot of the pillar
q=(np.clip((np.arange(H)-590*S)/20,0,1)[:,None]*np.clip((330*S-np.arange(W))/40,0,1)[None])[...,None]
low=low*(1-q)+gb(low,45,2)*q
Y=np.arange(H)[:,None,None]/S
k=np.clip((Y-540)/70,0,1);k=k*k*(3-2*k)
plate=wall*(1-k)+low*k
# ---- people: torso cut from the photo, legs drawn
P=dict(
 p1=dict(poly=[(345,285),(385,250),(462,250),(492,305),(538,372),(560,520),(560,740),(400,740),(365,690),(385,560),(380,430),(400,350),(350,335)],hip=(470,690),leg=330,w=84,dir=-1,far=0),
 p2=dict(poly=[(690,350),(740,335),(840,365),(850,420),(870,520),(860,660),(850,790),(700,790),(690,640),(640,560),(650,520),(700,500),(715,430),(690,400)],hip=(780,730),leg=210,w=40,dir=-1,far=0,skirt=1),
 p3=dict(poly=[(1190,205),(1222,152),(1335,162),(1362,232),(1330,292),(1328,340),(1390,450),(1395,680),(1370,800),(1270,830),(1000,840),(960,690),(1050,640),(1060,450),(1100,330),(1165,260)],hip=(1240,740),leg=330,w=104,dir=1,far=0),
 p4=dict(poly=[(1555,420),(1597,395),(1668,395),(1688,450),(1690,480),(1720,560),(1710,700),(1690,780),(1540,780),(1520,640),(1530,500)],hip=(1615,700),leg=235,w=60,dir=1,far=1),
)
P['p5']=dict(P['p4'],dir=-1,flip=1)
GC=4 # gait cycles per loop for near people
def legs(p,ph):
    q=2;L=Image.new('L',(W//1,H));d=ImageDraw.Draw(L)
    skin=Image.new('L',(W,H));ds=ImageDraw.Draw(skin)
    hx,hy=p['hip'];ln=p['leg'];w=p['w'];D=p['dir']
    hx=W/2/S
    for k in(0,1):
        a=2*np.pi*(ph+k*.5)
        th=.42*np.sin(a)                      # thigh swing, forward positive
        kn=.12+.55*max(0,np.cos(a))**1.5      # knee bends while the leg comes forward
        x1=hx+D*np.sin(th)*ln*.5;y1=hy+np.cos(th)*ln*.5
        x2=x1+D*np.sin(th-kn)*ln*.52;y2=y1+np.cos(th-kn)*ln*.52
        def limb(dr,xa,ya,wa,xb,yb,wb,f=255):
            v=np.array([xb-xa,yb-ya]);n=np.array([-v[1],v[0]])/np.hypot(*v)
            pts=[(xa+n[0]*wa/2,ya+n[1]*wa/2),(xb+n[0]*wb/2,yb+n[1]*wb/2),(xb-n[0]*wb/2,yb-n[1]*wb/2),(xa-n[0]*wa/2,ya-n[1]*wa/2)]
            dr.polygon([(x*S,y*S) for x,y in pts],fill=f)
            for x,y,r in((xa,ya,wa/2),(xb,yb,wb/2)): dr.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],fill=f)
        t=d if not p.get('skirt') else ds
        limb(d,hx,hy-20,w*1.15,x1,y1,w*.86)
        limb(t,x1,y1,w*.86,x2,y2,w*.52)
        limb(d,x2-D*10,y2+4,w*.36,x2+D*w*.62,y2+10,w*.26)
    s1=17 if not p['far'] else 13
    return tuple(np.asarray(z.filter(ImageFilter.GaussianBlur((s1,4))),np.float32)/255 for z in(L,skin))
def shift(a,dx,dy=0):
    o=np.zeros_like(a);i=int(np.floor(dx));f=dx-i
    j=int(round(dy))
    for ii,ww in((i,1-f),(i+1,f)):
        if ww<=0 or abs(ii)>=W: continue
        x0,x1=max(0,ii),min(W,W+ii);y0,y1=max(0,j),min(H,H+j)
        o[y0:y1,x0:x1]+=ww*a[y0-j:y1-j,x0-ii:x1-ii]
    return o
for k,p in P.items():
    p['m']=poly(p['poly'],13 if not p['far'] else 11,5)
    # centre each person so shifting never cuts them off
    off=W/2-p['hip'][0]*S;p['off']=off
    p['rgb']=shift(src,off);p['m']=shift(p['m'],off)
    inside=shift(np.ones((H,W),np.float32),off);p['m']*=inside
    if p.get('flip'): p['m']=p['m'][:,::-1];p['rgb']=p['rgb'][:,::-1]
    p['pm']=p['rgb']*p['m'][...,None]
SPAN=2440*S
def walker(img,k,t,extra=0.):
    p=P[k];far=p['far'];cyc=GC if not far else 3
    ph=t*cyc+{'p5':.1,'p1':.27,'p2':.6,'p3':.22,'p4':.05}[k]+extra
    dist=SPAN*(1 if not far else .5)
    x=p['hip'][0]*S*(1 if k!='p5' else .55)+p['dir']*dist*t+extra*SPAN
    lo=W/2-SPAN/2;x=(x-lo)%SPAN+lo
    dx=x-W/2
    if abs(dx)>W/2+300*S+60: return img
    bob=-5*S*np.cos(4*np.pi*ph)*(1 if not far else .6)
    n=int(round((ph%1)*96))%96
    if n not in p.setdefault('c',{}): p['c'][n]=legs(p,n/96)
    lg,sk=p['c'][n]
    col=np.array([5,5,9],np.float32) if not far else np.array([7,8,12],np.float32)
    if p.get('skirt'):
        a=shift(sk,dx,0)[...,None]*.62;img=img*(1-a)+a*np.array([104,72,58],np.float32)
    a=shift(lg,dx,0)[...,None]*(.95 if not far else .85);img=img*(1-a)+a*col
    a=shift(p['m'],dx,bob)[...,None]*(1 if not far else .9);img=img*(1-a)+shift(p['pm'],dx,bob)*(1 if not far else .9)
    return img
def frame(t):
    img=plate.copy()
    for k,e in(('p4',0),('p5',0),('p4',.5),('p5',.5),('p2',0),('p1',0),('p3',0)): img=walker(img,k,t,e)
    return np.clip(img,0,255)
if __name__=='__main__':
    if sys.argv[1]=='test':
        T=[0,.06,.12,.2,.35,.5,.65,.8]
        sh=Image.new('RGB',(1280*2,717*4+717))
        g=lambda a:Image.fromarray((255*(a/255)**.6).astype(np.uint8))
        sh.paste(g(src),(0,0));sh.paste(g(plate),(1280,0))
        for i,t in enumerate(T): sh.paste(g(frame(t)),((i%2)*1280,717*(1+i//2)))
        sh.resize((1440,2016)).save('test.jpg',quality=88)
    else:
        N,a,b=map(int,sys.argv[1:4])
        for i in range(a,N,b):
            f=frame(i/N);rng=np.random.default_rng(i);f=f+rng.uniform(-.5,.5,f.shape)
            Image.fromarray(np.clip(f+.5,0,255).astype(np.uint8)).save(f'w/{i:04d}.png',compress_level=1)

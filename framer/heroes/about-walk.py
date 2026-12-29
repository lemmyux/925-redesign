import numpy as np,sys,cv2
cv2.setNumThreads(1)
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
plate=(wall*(1-k)+low*k).astype(np.float32)
# ---- people: torso cut from the photo, legs drawn on a real walking cycle
# H = body height, g = ground line, hip = true hip joint (hidden under the coat), n = strides in one loop,
# trip = share of the full width walked in one loop. One stride always equals the distance walked in that
# time, so a foot on the ground stays where it is while the body passes over it.
P=dict(
 p1=dict(poly=[(350,285),(388,256),(456,256),(482,305),(530,376),(560,520),(560,740),(400,740),(365,690),(385,560),(380,430),(400,350),(350,335)],x=480,g=1045,H=795,w=92,dir=-1,far=0,n=8,arm=(345,470,345,680,20)),
 p2=dict(poly=[(690,350),(740,342),(822,366),(830,415),(846,470),(852,560),(852,660),(845,790),(705,790),(690,640),(640,560),(650,520),(700,500),(715,430),(690,400)],x=778,g=925,H=590,w=46,dir=-1,far=0,n=10,skirt=1),
 p3=dict(poly=[(1196,205),(1226,160),(1330,168),(1354,232),(1322,290),(1312,340),(1345,440),(1362,600),(1385,640),(1372,690),(1330,800),(1270,830),(1000,840),(960,690),(1050,640),(1060,450),(1100,330),(1165,260)],x=1200,g=1125,H=975,w=112,dir=1,far=0,n=8,arm=(960,1270,320,660,24)),
 p4=dict(poly=[(1588,418),(1606,402),(1656,402),(1670,440),(1660,470),(1690,500),(1704,570),(1700,700),(1684,780),(1548,780),(1536,640),(1540,530),(1562,484),(1592,466)],x=1615,g=930,H=535,w=62,dir=1,far=1,n=8),
)
P['p5']=dict(P['p4'],dir=-1,flip=1)
for a,b in(('p1','q1'),('p2','q2'),('p3','q3')): P[b]=dict(P[a],dir=-P[a]['dir'],flip=1)   # the same people later on, walking the other way
LOOP=10.        # seconds. One stride takes 1.25 s for the men and 1 s for the woman, a natural walking pace
NEAR,FAR=4880,2440 # distance walked in one loop
CW=640         # each person is drawn on a small canvas of this width
for p in P.values(): p['trip']=FAR if p['far'] else NEAR;p['stride']=p['trip']/p['n']
HERM=lambda u,p0,v0,p1,v1:(2*u**3-3*u*u+1)*p0+(u**3-2*u*u+u)*v0+(-2*u**3+3*u*u)*p1+(u**3-u*u)*v1
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
DUTY=.6
def bob(H,ph): return .011*H*np.cos(4*np.pi*(ph-.04))   # down when both feet are on the ground, up in the middle
def foot(p,u):
    """ankle position and foot angle at moment u of the stride (0 = heel lands). x forward from the hip, y up from the ground"""
    H=p['H'];stride=p['stride'];ah,heel,ball=.045*H,.03*H,.085*H
    land=.245*stride+heel*.3                       # heel contact point, ahead of the hip
    def stance(u):
        hx=land-stride*u                            # heel contact seen from the moving hip
        up=.33*(1-sm(u,0,.09))                      # toes up on landing
        off=1.0*sm(u,.34,DUTY+.02)**1.25            # heel lifts, foot rolls over the ball
        if off<=0:
            c,s=np.cos(up),np.sin(up);return hx+heel*c-ah*s,heel*s+ah*c,up
        bx=hx+heel+ball;c,s=np.cos(off),np.sin(off)
        return bx-ball*c+ah*s,ball*s+ah*c,-off
    if u<=DUTY: return stance(u)
    e=1e-3;T=1-DUTY
    x0,y0,a0=stance(DUTY);xa,ya,aa=stance(DUTY-e);x1,y1,a1=stance(0);xb,yb,ab=stance(e)
    t=(u-DUTY)/T
    x=HERM(t,x0,(x0-xa)/e*T,x1,(xb-x1)/e*T);y=HERM(t,y0,(y0-ya)/e*T*.6,y1,(yb-y1)/e*T)
    return x,max(y,ah*.95),HERM(t,a0,(a0-aa)/e*T*.4,a1,0)
def leg(p,u,hipx,hipy):
    """hip, knee, ankle, foot angle; the knee always bends forward"""
    H=p['H'];L1,L2=.251*H,.247*H
    ax,ay,an=foot(p,u);dx,dy=ax-hipx,ay-hipy;d=np.hypot(dx,dy);m=(L1+L2)*.998
    if d>m: ay=hipy-np.sqrt(max(m*m-dx*dx,1));dy=ay-hipy;d=np.hypot(dx,dy)
    k=(L1*L1-L2*L2+d*d)/(2*d);h=np.sqrt(max(L1*L1-k*k,0))
    return (hipx,hipy),(hipx+dx/d*k-dy/d*h,hipy+dy/d*k+dx/d*h),(ax,ay),an
Q=4 # sub-pixel precision
def fill(im,pts,v): cv2.fillPoly(im,[np.round(np.array(pts)*2**Q).astype(np.int32)],v,cv2.LINE_AA,Q)
def limb(im,a,wa,b,wb,v):
    a,b=np.array(a),np.array(b);n=np.array([-(b-a)[1],(b-a)[0]])/max(np.hypot(*(b-a)),1e-6)
    fill(im,[a+n*wa/2,b+n*wb/2,b-n*wb/2,a-n*wa/2],v)
    for c,w in((a,wa),(b,wb)): cv2.circle(im,tuple(np.round(c*2**Q).astype(int).tolist()),int(w/2*2**Q),v,-1,cv2.LINE_AA,Q)
SH=np.linspace(-1,1,9);SW=np.exp(-(SH*1.4)**2);SW/=SW.sum()
def drawlegs(p,ph,cx):
    """both legs, softened by their own movement: a planted foot stays sharp, a swinging foot blurs"""
    H_=p['H'];w=p['w'];D=p['dir'];stride=p['stride'];out=[]
    for side in(1,0):                               # leg on the other side first
        cloth=np.zeros((H,CW),np.float32);skin=np.zeros((H,CW),np.float32)
        for o,ww in zip(SH*.045,SW):
            q=ph+o;u=(q+side*.5)%1;sway=.012*H_*np.cos(2*np.pi*u)   # the hip goes forward with its leg
            hip,kn,an,ang=leg(p,u,sway,.52*H_-bob(H_,q))
            X=lambda c:((cx+D*(c[0]+stride*o))*S,(p['g']-(.012*H_ if side else 0)-c[1])*S)
            a,b=np.zeros((H,CW),np.uint8),np.zeros((H,CW),np.uint8)
            t=b if p.get('skirt') else a
            limb(a,X(hip),w*1.3*S,X(kn),w*(.86 if t is a else 1.1)*S,255)
            limb(t,X(kn),w*.86*S,X((an[0],an[1]+.01*H_)),w*(.6 if t is a else .5)*S,255)
            c,s=np.cos(ang),np.sin(ang);R=lambda x,y:X((an[0]+x*c-y*s,an[1]+x*s+y*c));h=H_
            fill(a,[R(-.032*h,.012*h),R(-.034*h,-.045*h),R(.086*h,-.045*h),R(.092*h,-.03*h),R(.045*h,.012*h)],255)
            cloth+=ww*a;skin+=ww*b
        bl=(7,3) if not p['far'] else (6,3)
        out.append([cv2.GaussianBlur(z,(0,0),bl[0],sigmaY=bl[1])/255 for z in(cloth,skin)])
    return out
def shift(a,dx):
    return cv2.warpAffine(a,np.float32([[1,0,dx],[0,1,0]]),(CW,H),flags=cv2.INTER_LINEAR)
for k,p in P.items():
    m=poly(p['poly'],11 if not p['far'] else 7,4).astype(np.float32)
    off=CW/2-p['x']*S;p['off']=off                   # centre each person so moving never cuts them off
    p['m']=shift(m,off);p['pm']=shift((src*m[...,None]).astype(np.float32),off)
    if p.get('flip'): p['m']=p['m'][:,::-1].copy();p['pm']=p['pm'][:,::-1].copy()
gy,gx=np.mgrid[0:H,0:CW].astype(np.float32)
def torso(p,ph,dx):
    """the photo's upper body, moved with the legs: rises and dips, leans a little, arm and coat swing"""
    H_=p['H'];D=p['dir'];b=bob(H_,ph)*S;hy=(p['g']-.52*H_)*S
    up=np.clip((hy-gy)/(.5*H_*S),0,1);low=np.clip((gy-hy+20*S)/(.2*H_*S),0,1.2)
    d=D*S*H_*(.004*np.sin(4*np.pi*(ph-.1))*up+.007*np.sin(4*np.pi*(ph-.02))*low)
    if 'arm' in p:
        x0,x1,y0,y1,A=p['arm'];ox=(CW-1-gx if p.get('flip') else gx)-p['off'];x0,x1,y0,y1=(z*S for z in(x0,x1,y0,y1))
        wx=1-sm(ox,x1-(x1-x0)*.45,x1+20*S)
        d=d-D*A*S*np.cos(2*np.pi*(ph-.03))*wx*np.clip((gy-y0)/(y1-y0),0,1.15)**1.3
    mx,my=(gx-dx-d).astype(np.float32),(gy-b).astype(np.float32)
    return tuple(cv2.remap(z,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT) for z in(p['m'],p['pm']))
START={'p5':.37,'p1':.27,'p2':.6,'p3':.3,'p4':.05,'q1':.5,'q2':.15,'q3':.8}
AT={'p5':888}                                       # where each person is when the loop starts
AT['q3']=2040+.10*NEAR;AT['q1']=-300-.23*NEAR;AT['q2']=-300-.34*NEAR
def walker(img,k,t,extra=0.):
    p=P[k];far=p['far'];trip=p['trip'];span=NEAR if not far else 2440
    ph=t*p['n']+START[k]+extra*p['n']
    x=AT.get(k,p['x'])+p['dir']*trip*(t+extra)
    lo=870-span/2;x=(x-lo)%span+lo
    if abs(x-870)>870+420: return img
    X=x*S;ix=int(np.floor(X))-CW//2;l,r=max(0,ix),min(W,ix+CW)
    if l>=r: return img
    c0,c1=l-ix,r-ix;z=img[:,l:r]
    for i,(c,s) in enumerate(drawlegs(p,ph,(X-ix)/S)):
        c,s=c[:,c0:c1],s[:,c0:c1]
        if p.get('skirt'):
            a=s[...,None]*(.5 if i==0 else .64);z=z*(1-a)+a*np.array([104,72,58],np.float32)*(.7 if i==0 else 1)
        col=np.array([9,10,15] if i==0 else [5,5,9],np.float32)+(3 if far else 0)
        a=c[...,None]*(.95 if not far else .85);z=z*(1-a)+a*col
    m,pm=torso(p,ph,X-ix-CW/2);f=1 if not far else .9;m,pm=m[:,c0:c1],pm[:,c0:c1]
    img[:,l:r]=z*(1-m[...,None]*f)+pm*f
    return img
def frame(t):
    img=plate.copy()
    for k,e in(('p4',0),('p5',0),('p4',.5),('p5',.5),('p2',0),('q2',0),('p1',0),('q1',0),('p3',0),('q3',0)): img=walker(img,k,t,e)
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

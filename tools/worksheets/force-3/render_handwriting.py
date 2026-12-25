#!/usr/bin/env python3
"""중1 힘 3차시 손글씨 노트 — 글씨는 철필글씨 윤곽을 비틀어, 그림은 펜 획으로"""
import math, random, base64, io, segno
from pathlib import Path
import pen_font as pen
from pen_font import write as W, width, catmull
PEN='#1E293B'; BLU='#1c55c8'; RED='#d0305a'; GRY='#8a93a8'
YL='#ffe14d'; MT='#8fe0bd'; PK='#ffadc6'; SK='#a9d4ff'
SEAL='data:image/svg+xml;base64,'+base64.b64encode((Path(__file__).resolve().parent.parent/'seal-blue-j3.svg').read_bytes()).decode()
R=random.Random(7)

def P(pts,c=PEN,w=1.7,j=.8,fill='none',close=False,op=1):
    """손으로 그은 선"""
    q=list(pts)+([pts[0]] if close else [])
    d=f'M{q[0][0]:.1f} {q[0][1]:.1f}'; last=q[0]
    for (x1,y1),(x2,y2) in zip(q,q[1:]):
        ln=math.hypot(x2-x1,y2-y1); n=max(1,int(ln/45))
        for i in range(1,n+1):
            t=i/n; x=x1+(x2-x1)*t+R.uniform(-j,j); y=y1+(y2-y1)*t+R.uniform(-j,j)
            mx=(last[0]+x)/2+R.uniform(-j,j); my=(last[1]+y)/2+R.uniform(-j,j)
            d+=f' Q{mx:.1f} {my:.1f} {x:.1f} {y:.1f}'; last=(x,y)
    return f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>'
def ell(x,y,rx,ry,c=PEN,w=1.8,fill='none',j=.9,over=.35):
    a0=R.uniform(-2.4,-1.6); n=22; pts=[]
    for i in range(int(n*(1+over/6.28))+2):
        a=a0+2*math.pi*i/n
        pts.append((x+(rx+R.uniform(-j,j))*math.cos(a),y+(ry+R.uniform(-j,j))*math.sin(a)))
    d='M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in catmull(pts,3))
    return f'<path d="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
_cid=[0]
def hatch(shape,box,c,gap=5,w=1.1,op=.75):
    """shape(svg 도형) 안을 빗금으로 칠하기"""
    _cid[0]+=1; k=f'h{_cid[0]}'; x0,y0,x1,y1=box; h=y1-y0
    s=f'<clipPath id="{k}">{shape}</clipPath><g clip-path="url(#{k})" opacity="{op}">'
    x=x0-h
    while x<x1: s+=P([(x+R.uniform(-1,1),y1),(x+h+R.uniform(-1,1),y0)],c,w,.6); x+=gap
    return s+'</g>'
def rect(x,y,w,h,c=PEN,lw=1.7,fill='none'):
    s=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>' if fill!='none' else ''
    s+=P([(x-2,y),(x+w+1,y+R.uniform(-1,1))],c,lw)+P([(x+w,y-2),(x+w+R.uniform(-1,1),y+h+2)],c,lw)
    s+=P([(x+w+2,y+h),(x-1,y+h+R.uniform(-1,1))],c,lw)+P([(x,y+h+1),(x+R.uniform(-1,1),y-1)],c,lw)
    return s
def marker(x,y,w,c=YL,h=11):
    return P([(x-3,y),(x+w*.5,y+R.uniform(-1.5,1.5)),(x+w+4,y-1)],c,h,1.2,op=.6)
def arrow(x1,y1,x2,y2,c=RED,w=2.2,L=8):
    a=math.atan2(y2-y1,x2-x1)
    return P([(x1,y1),(x2,y2)],c,w,.5)+P([(x2-L*math.cos(a-.5),y2-L*math.sin(a-.5)),(x2,y2),(x2-L*math.cos(a+.5),y2-L*math.sin(a+.5))],c,w,.3)
def T(x,y,s,sz=17,c=PEN,a='start',**k): return W(x,y,s,sz,c,a=a,**k)
def B(x,y,s,sz=17,c=PEN,a='start'): return W(x,y,s,sz,c,w=sz*.11,a=a)
def seg(x,y,parts,sz=18):
    """(글, 색, 형광펜) 조각을 이어 쓰기"""
    s=''
    for t,c,m in parts:
        ww=width(t,sz)
        if m: s+=marker(x,y-3,ww,m,sz*.55)
        s+=W(x,y,t,sz,c); x+=ww
    return s
def head(x,y,num,title,col=YL,sz=23):
    ww=width(title,sz)
    return (ell(x+13,y-10,13,12.5,BLU,2.2)+B(x+13,y-2.5,num,16,BLU,'middle')+marker(x+36,y-5,ww,col,12)+B(x+36,y,title,sz))
def sticky(x,y,w,h,col,rot,inner):
    cx,cy=x+w/2,y+h/2
    pts=[(x,y),(x+w,y+1),(x+w-1,y+h-4),(x+w-14,y+h),(x+1,y+h-1)]
    d='M'+' L'.join(f'{a} {b}' for a,b in pts)+'Z'
    return (f'<g transform="rotate({rot} {cx} {cy})"><path d="{d}" transform="translate(3 4)" fill="#000" opacity=".10"/><path d="{d}" fill="{col}"/>'
            f'<path d="M{x+w-1} {y+h-4}L{x+w-14} {y+h}L{x+w-11} {y+h-11}Z" fill="#000" opacity=".12"/>'
            f'<g transform="rotate(-4 {cx} {y})"><rect x="{cx-28}" y="{y-9}" width="56" height="17" fill="#d9c9a0" opacity=".55"/></g>{inner}</g>')
def apple(x,y):
    body=[(x,y-8),(x+7,y-12),(x+13,y-5),(x+12,y+5),(x+6,y+12),(x,y+9),(x-6,y+12),(x-12,y+5),(x-13,y-5),(x-7,y-12),(x,y-8)]
    d='M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in catmull(body,4))+'Z'
    return (f'<path d="{d}" fill="#ffe3e3"/>'+hatch(f'<path d="{d}"/>',(x-14,y-13,x+14,y+13),'#e2454f',3.6,1.2,.8)
            +P(catmull(body,4),'#a92235',1.6,.35)+P([(x,y-8),(x+1,y-13),(x+4,y-16)],'#6d4c41',1.8,.2)
            +P([(x+3,y-13),(x+8,y-17),(x+13,y-13),(x+8,y-10),(x+3,y-13)],'#2f8a43',1.4,.3,'#bfe8b8')+f'<circle cx="{x}" cy="{y}" r="2.3" fill="#111"/>')
def globe(x,y,r):
    s=f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e3f1ff"/>'
    s+=hatch(f'<circle cx="{x}" cy="{y}" r="{r}"/>',(x-r,y-r,x+r,y+r),'#7db4ea',9,1,.55)
    lands=[[(-.72,-.45),(-.45,-.74),(-.02,-.78),(.08,-.62),(-.16,-.50),(-.2,-.26),(-.44,-.22),(-.5,-.02),(-.8,-.14)],
           [(.24,.10),(.55,-.04),(.84,.14),(.70,.34),(.54,.40),(.52,.68),(.34,.70),(.26,.42)],
           [(-.40,.34),(-.18,.28),(-.14,.48),(-.30,.76),(-.48,.64),(-.56,.44)]]
    for l in lands:
        q=[(x+a*r,y+b*r) for a,b in l]; q=catmull(q+[q[0]],4)
        d='M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in q)+'Z'
        s+=f'<path d="{d}" fill="#dcf2d2"/>'+hatch(f'<path d="{d}"/>',(x-r,y-r,x+r,y+r),'#58a352',5,1.1,.8)+P(q,'#3f7f3c',1.5,.4)
    return s+ell(x,y,r,r,PEN,2.1)+f'<circle cx="{x}" cy="{y}" r="4" fill="{PEN}"/>'

def page_bg(n):
    s='<rect width="794" height="1123" fill="#fffdf6"/>'
    for y in range(64,1090,28): s+=f'<line x1="0" y1="{y}" x2="794" y2="{y}" stroke="#d9e5f4" stroke-width="1"/>'
    s+='<line x1="56" y1="0" x2="56" y2="1123" stroke="#f0a3b2" stroke-width="1.5"/>'
    for y in (110,560,1010): s+=f'<circle cx="26" cy="{y}" r="11" fill="#e3ded0"/><circle cx="27" cy="{y+1}" r="9" fill="#d6d0bf"/>'
    return s
def foot(n):
    return (P([(70,1089),(764,1089)],GRY,1,.6)+f'<image href="{SEAL}" x="715" y="1097" height="11" width="{11*254.92/64:.2f}"/>'+T(417,1109,f'- {n} -',12,GRY,'middle')+T(70,1109,'JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로',12,GRY))

class Blanks:
    def __init__(s,full): s.full=full; s.n=0
    def __call__(s,x,y,ans,sz=19,minw=0):
        """빈칸 하나. (svg, 다음 x)"""
        s.n+=1
        if s.full:
            ww=width(ans,sz); return marker(x,y-4,ww,YL,sz*.6)+B(x,y,ans,sz,RED),x+ww
        ww=max(minw,width(ans,sz)+34)
        return P([(x+4,y+4),(x+ww,y+3+R.uniform(-1,1))],PEN,1.8)+T(x+4,y-7,'①②③④⑤⑥⑦⑧⑨⑩⑪⑫'[s.n-1],11,BLU),x+ww+4

def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson3.html?s=1&solo=1',error='m')
    b=io.BytesIO(); q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    n=q.symbol_size(border=0)[0]
    u=base64.b64encode(b.getvalue()).decode()
    return f'<image href="data:image/svg+xml;base64,{u}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)

def page1(full,bk):
    s=page_bg(1)
    s+=T(72,38,'중1 과학 · 힘 ③',15,GRY)+marker(70,80,width('중력',46),YL,17)+B(72,90,'중력',46)
    s+=''.join(B(182+i*30,84,'★',26,'#eaa91a') for i in range(3))
    lab='시험 전 꺼내 보는 노트' if full else '내가 채우는 정리 노트'
    lw=width(lab,17)
    s+=f'<g transform="rotate(-2 {420+lw/2} 45)"><rect x="405" y="30" width="{lw+30}" height="30" fill="#bfe8dc" opacity=".85"/>'+B(420,52,lab,17)+'</g>'
    s+=T(405,94,'이름',16)+P([(445,97),(610,96)],GRY,1.3)
    s+=qr(688,24,62)+T(719,108,'시뮬레이션',11.5,BLU,'middle')
    # ① 중력
    s+=head(72,138,'1','중력이란?')
    if full:
        g,x=bk(96,176,'지구'); s+=g+T(x,176,'가 물체를 당기는 힘',19)
    else:
        g,x=bk(96,176,'지구',19,80); s+=g+T(x,176,'가 물체를 당기는 힘',19)
    s+=T(96,210,'방향 → 지구 ',19); x=96+width('방향 → 지구 ',19)
    g,x=bk(x,210,'중심',19,80); s+=g+T(x+4,210,'쪽!',19)
    cx,cy,r=210,358,66
    s+=globe(cx,cy,r)
    for n,ang in zip('가나다라',[-122,-32,58,148]):
        t=math.radians(ang); x,y=cx+112*math.cos(t),cy+112*math.sin(t)
        s+=apple(round(x,1),round(y,1))
        if full: s+=arrow(cx+98*math.cos(t),cy+98*math.sin(t),cx+(r+4)*math.cos(t),cy+(r+4)*math.sin(t))
        lx,ly=cx+137*math.cos(t),cy+137*math.sin(t)
        s+=B(lx,ly+7,n,18,PEN,'middle')
    if full:
        s+=T(cx,cy+24,'지구 중심',14,RED,'middle')
        inner=B(428,276,'★ 주의!',20,RED)+T(428,308,'「아래」는 종이의 아래쪽이 아니라',17)+seg(428,338,[('지구 중심 쪽',RED,YL),('이다.',PEN,None)],17)
        s+=sticky(410,246,340,110,'#fff3a0',1.1,inner)
        inner=T(430,416,'지구 반대편 사람이 사과를 놓아도',17)+seg(430,447,[('우주가 아니라 ',PEN,None),('땅으로',BLU,SK),(' 떨어진다.',PEN,None)],17)
        s+=sticky(414,386,338,80,'#d8ecff',-1.2,inner)
        s+=T(212,520,'사과는 모두 지구 중심을 향해 떨어진다',15,BLU,'middle')
    else:
        inner=B(428,280,'생각해 보기',19,BLU)+T(428,312,'지구 반대편 사람에게',17)+T(428,340,'「아래」는 어느 쪽일까?',17)+P([(428,378),(730,377)],GRY,1.2)+P([(428,408),(730,407)],GRY,1.2)
        s+=sticky(410,250,340,176,'#fff3a0',1.1,inner)
        s+=T(232,520,'✎ 사과의 ●에서 중력 방향 화살표 그리기!',15,BLU,'middle')
    # ② 표
    s+=head(72,556,'2','질량 vs 무게  (시험 단골!)',PK)
    xs=[76,200,480,760]; ys=[570,606,668,702,736,792]
    s+=f'<rect x="200" y="570" width="280" height="36" fill="{YL}" opacity=".45"/><rect x="480" y="570" width="280" height="36" fill="{PK}" opacity=".45"/>'
    for y in ys: s+=P([(74,y),(763,y+R.uniform(-1.5,1.5))],PEN,1.5,.7)
    for x in xs: s+=P([(x,568),(x+R.uniform(-1.5,1.5),794)],PEN,1.5,.7)
    s+=B(340,596,'질량',20,PEN,'middle')+B(620,596,'무게',20,PEN,'middle')
    for t,y in [('뜻',644),('단위',692),('재는 도구',726)]: s+=B(138,y,t,17,PEN,'middle')
    s+=B(138,760,'장소가',17,PEN,'middle')+B(138,784,'바뀌면?',17,PEN,'middle')
    wa=width('고유한',18) if full else width('고유한',18)+38
    x=340-(width('물체의 ',18)+wa+width(' 양',18))/2
    s+=T(x,644,'물체의 ',18); g,x2=bk(x+width('물체의 ',18),644,'고유한',18); s+=g+T(x2+4,644,'양',18)
    s+=T(620,632,'물체에 작용하는',18,PEN,'middle')
    wa=width('크기',18) if full else width('크기',18)+38
    x=620-(width('중력의 ',18)+wa)/2
    s+=T(x,660,'중력의 ',18); g,_=bk(x+width('중력의 ',18),660,'크기',18); s+=g
    s+=T(340,692,'kg, g',18,PEN,'middle')+T(620,692,'N (뉴턴)',18,PEN,'middle')+T(340,726,'양팔저울',18,PEN,'middle')+T(620,726,'용수철저울',18,PEN,'middle')
    a1,a2='변하지 않는다','달라진다'
    g,_=bk(340-(width(a1,19) if full else width(a1,19)+34)/2,772,a1); s+=g
    g,_=bk(620-(width(a2,19) if full else width(a2,19)+34)/2,772,a2); s+=g
    # ③ 저울
    s+=head(72,832,'3','저울로 재면?',MT)
    s+=B(232,868,'양팔저울 → 질량',18,BLU,'middle')+B(590,868,'용수철저울 → 무게',18,BLU,'middle')
    for x,n in [(152,'지구'),(312,'달')]:
        y=912
        s+=P([(x,y),(x,y+92)],PEN,4)+P([(x-30,y+102),(x-17,y+91),(x+18,y+91),(x+31,y+102),(x-30,y+102)],PEN,2,.6,'#aab4c6')
        s+=P([(x-52,y),(x+52,y)],PEN,3.2)+ell(x,y,4.5,4.5,PEN,1.6,'#fff',.3)
        for sx in (x-50,x+50):
            s+=P([(sx-19,y+52),(sx,y),(sx+19,y+52)],GRY,1.4)
            pan=[(sx-23,y+52),(sx+23,y+52),(sx+14,y+62),(sx-14,y+62),(sx-23,y+52)]
            s+=P(pan,PEN,1.7,.5,'#e1e6ee')
        for k in range(3): s+=rect(x-69+k*13,y+38,11,13,PEN,1.4,'#e8cf9c')
        sh=f'<rect x="{x+37}" y="{y+28}" width="26" height="23"/>'
        s+=rect(x+37,y+28,26,23,PEN,1.6,'#e3e8f0')+hatch(sh,(x+37,y+28,x+63,y+51),'#5d6b85',5)
        s+=T(x,y+130,n+': 수평',16,PEN,'middle')
    s+=T(232,1070,'(분동 6 kg · 물체)',14,GRY,'middle')
    s+=P([(412,862),(415,960),(411,1070)],GRY,1.3)
    for x,n,ext,val in [(496,'지구',72,'58.8 N'),(656,'달',12,'약 9.8 N')]:
        top=890; y0=top+22; end=y0+44+ext      # 늘어난 길이 72 : 12 = 6 : 1
        s+=T(x-46,top+14,n,17,PEN,'middle')
        s+=P([(x-24,top-4),(x+24,top-4)],PEN,3)+ell(x,top+3,6,6,PEN,2,j=.3)+P([(x,top+9),(x,y0)],PEN,2,.2)
        pts=[]; turns=9
        for i in range(turns*24+1):
            t=i/(turns*24); a=2*math.pi*turns*t
            pts.append((x+10*math.sin(a),y0+(end-y0)*t+2.6*(1-math.cos(a))*(1 if i<turns*24 else 0)))
        s+=P(pts,'#48546e',1.7,.15)
        s+=P([(x,end),(x,end+8),(x+5,end+12),(x+4,end+17),(x-2,end+17),(x-4,end+13)],PEN,2,.15)
        by=end+17
        sh=f'<rect x="{x-18}" y="{by}" width="36" height="27"/>'
        s+=rect(x-18,by,36,27,PEN,1.8,'#e3e8f0')+hatch(sh,(x-18,by,x+18,by+27),'#5d6b85',5)
        s+=f'<rect x="{x-14}" y="{by+6}" width="28" height="15" fill="#e3e8f0"/>'+T(x,by+19,'6 kg',13,PEN,'middle')
        s+=P([(x+24,y0),(x+24,y0+120)],PEN,1.5,.4)
        for k in range(11): s+=P([(x+24,y0+k*12),(x+29,y0+k*12)],GRY,1.1,.2)
        s+=P([(x+11,end),(x+31,end)],RED,2.4,.2)
        s+=T(x+36,end+6,val if (full or n=='지구') else '(      ) N',15,RED)
    return s+foot(1)

def grid(x,y):
    s=''
    for k in range(7): s+=P([(x-48+k*16,y),(x-48+k*16,y+128)],'#b9c9e3',.9,.4)
    for k in range(9): s+=P([(x-48,y+k*16),(x+48,y+k*16)],'#b9c9e3',.9,.4)
    return s
def box(x,y,w,h,title=None,fill='#fffefa'):
    s=rect(x,y,w,h,PEN,1.7,fill)
    if title: s+=B(x+12,y+27,title,18,BLU)
    return s

def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','지구에서 vs 달에서',MT)
    s+=T(92,98,'지구에서 질량 1 kg의 무게 = 약 ',19); x=92+width('지구에서 질량 1 kg의 무게 = 약 ',19)
    g,x=bk(x,98,'9.8',19,60); s+=g+T(x+4,98,' N',19)
    s+=T(92,132,'달에서의 무게 = 지구에서의 약 ',19); x=92+width('달에서의 무게 = 지구에서의 약 ',19)
    g,_=bk(x,132,'1/6',19,60); s+=g
    for x,n in [(160,'지구에서'),(348,'달에서')]:
        s+=B(x,168,n,18,PEN,'middle')+grid(x,178)
        sh=f'<rect x="{x-16}" y="178" width="32" height="32"/>'
        s+=rect(x-16,178,32,32,PEN,1.8,'#e3e8f0')+hatch(sh,(x-16,178,x+16,210),'#5d6b85',5)+f'<circle cx="{x}" cy="194" r="3" fill="#111"/>'
        gy=308
        s+=P([(x-60,gy),(x+60,gy)],'#4d8f49' if n[0]=='지' else GRY,3)
        for k in range(9): s+=P([(x-56+k*14,gy+11),(x-48+k*14,gy+2)],'#4d8f49' if n[0]=='지' else GRY,1.2,.3)
    s+=arrow(160,194,160,290,BLU,2.6)+B(168,260,'58.8 N',16,BLU)
    s+=T(160,344,'질량 6 kg',17,PEN,'middle')
    if full:
        s+=arrow(348,194,348,210,RED,2.6,7)+B(356,232,'약 9.8 N',16,RED)+T(348,344,'질량 6 kg',17,RED,'middle')
        s+=T(254,372,'6칸의 1/6 = 1칸 (질량은 그대로)',15,BLU,'middle')
    else:
        s+=T(348,344,'질량 (     ) kg',17,PEN,'middle')
        s+=T(254,372,'✎ 화살표 길이 = 무게. 달에서의 화살표를 그려 보자',15,BLU,'middle')
    inner=B(486,205,'왜 달에서는 작을까?',19,BLU)+T(486,240,'달은 지구보다',17)+seg(486,270,[('질량이 훨씬 작아서',PEN,SK)],17)+T(486,300,'표면에서 물체를',17)+T(486,330,'당기는 힘이 약하다.',17)
    s+=sticky(470,176,280,172,'#d8ecff',1.3,inner)
    # ⑤ 계산
    s+=head(72,418,'5','계산은 이렇게',SK)
    s+=box(74,432,218,104,'예) 2 kg')+box(304,432,220,104,'3 kg')+box(536,432,226,104,'60 kg인 사람 → 달')
    if full: s+=T(86,492,'지구: 2 × 9.8 = 19.6 N',16)+T(86,522,'달: 19.6의 1/6 → 약 3.3 N',16)
    else: s+=T(86,492,'지구: 19.6 N',17)+T(86,522,'달: 약 3.3 N',17)
    s+=T(316,492,'지구: 3 × 9.8 = ' if full else '지구:',16)
    x=316+width('지구: 3 × 9.8 = ' if full else '지구:',16)
    g,x=bk(x,492,'29.4',17,62); s+=g+T(x+2,492,' N',16)
    s+=T(316,522,'달: 약 ',16); g,x=bk(316+width('달: 약 ',16),522,'4.9',17,62); s+=g+T(x+2,522,' N',16)
    s+=T(548,492,'질량 ',16); g,x=bk(548+width('질량 ',16),492,'60',17,62); s+=g+T(x+2,492,' kg',16)
    s+=T(548,522,'무게 약 ',16); g,x=bk(548+width('무게 약 ',16),522,'98',17,62); s+=g+T(x+2,522,' N',16)
    if full:
        s+=head(72,582,'6','자주 틀리는 것',PK)+box(74,596,688,128)
        for i,(a,b) in enumerate([('달에 가면 질량도 1/6이 된다','질량은 그대로, 무게만 1/6'),('내 몸무게는 60 kg이다','과학에서 kg은 질량, 무게의 단위는 N'),('달에는 중력이 없다','있다! 지구의 약 1/6')]):
            y=630+i*36; wa=width(a,16)
            s+=T(90,y,a,16,GRY)+P([(88,y-7),(92+wa,y-8)],PEN,1.6)+T(104+wa,y,'→',16)+T(130+wa,y,b,16,RED)
        s+=head(72,770,'7','서술형 한 방')+box(74,784,688,120)
        s+=T(90,816,'Q. 달에서 역기를 들기 더 쉬운 까닭은?',17)
        s+=seg(90,852,[('A. 달의 중력은 지구의 약 1/6이라서 역기의 ',RED,None),('무게',RED,YL),('가 약 1/6로',RED,None)],17)
        s+=T(120,884,'작아지기 때문이다. (역기의 질량은 변하지 않는다.)',17,RED)
        s+=head(72,952,'8','시험 직전 3줄 ★')+box(74,966,688,108,fill='#fff8cc')
        for i,t in enumerate(['✔ 중력 = 지구가 당기는 힘, 방향은 지구 중심','✔ 질량 kg · 안 변함  /  무게 N · 변함','✔ 달에서 무게는 지구의 약 1/6']):
            s+=T(92,998+i*31,t,18)
    else:
        s+=head(72,582,'6','O, X로 확인',PK)+box(74,596,688,128)
        for i,t in enumerate(['1) 달에 가면 질량도 줄어든다.','2) 무게의 단위는 kg이다.','3) 달에는 중력이 없다.']):
            y=630+i*36; s+=T(90,y,t,18)+B(660,y,'O',19,BLU)+B(710,y,'X',19,RED)
        s+=head(72,770,'7','서술형 한 방')+box(74,784,688,150)
        s+=T(90,816,'Q. 달에서 역기를 들기 더 쉬운 까닭은?',17)
        for y in (850,882,914): s+=P([(90,y),(746,y+R.uniform(-1,1))],GRY,1.1)
        ans=['정답 (다 풀고 보기)','빈칸 ① 지구 ② 중심 ③ 고유한 ④ 크기 ⑤ 변하지 않는다 ⑥ 달라진다','⑦ 9.8 ⑧ 1/6 ⑨ 29.4 ⑩ 4.9 ⑪ 60 ⑫ 98','사과 화살표와 「아래」는 모두 지구 중심 쪽 · 달 화살표는 1칸, 질량 6 kg','달의 용수철저울은 약 9.8 N · O, X는 모두 X (그대로 / N / 약 1/6 있다)','서술 예: 달의 중력은 지구의 약 1/6이라 역기의 무게가 작아지기 때문이다.']
        g=''.join(T(90,964+i*22,t,13,'#4a556e') for i,t in enumerate(ans))
        s+=f'<g transform="rotate(180 418 1015)">{g}</g>'+P([(74,946),(762,946)],GRY,1.2,1)
    return s+foot(2)

def render(full):
    pen.R.seed(11); R.seed(5); _cid[0]=0 if full else 500
    bk=Blanks(full); pen.BOXES.clear()
    pages=[]; report=[]
    for i,f in enumerate((page1,page2)):
        _cid[0]+=100; pen.BOXES.clear(); pages.append(f(full,bk))
        bx=list(pen.BOXES)
        for a in range(len(bx)):
            A=bx[a]
            if A[2]>766 or A[0]<58: report.append(('밖',i+1,A[4]))
            for Bx in bx[a+1:]:
                if min(A[2],Bx[2])-max(A[0],Bx[0])>3 and min(A[3],Bx[3])-max(A[1],Bx[1])>4: report.append(('겹침',i+1,A[4],Bx[4]))
    print('완성본' if full else '빈칸용','빈칸',bk.n,report)
    html=''.join(f'<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 794 1123">{p}</svg>' for p in pages)
    return '<!doctype html><meta charset="utf-8"><style>@page{size:A4;margin:0}body{margin:0}svg{display:block;break-after:page}</style>'+html

if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    OUT=Path(__file__).resolve().parent.parent/'out'; OUT.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch()
        for full,name in [(1,'완성본'),(0,'빈칸용')]:
            (OUT/f'n{full}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((OUT/f'n{full}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(OUT/f'n{full}-{i+1}.png'))
            g.pdf(path=str(OUT/f'f3-hw-{"full" if full else "blank"}.pdf'),format='A4',print_background=True)
        b.close()

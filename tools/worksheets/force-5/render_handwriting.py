"""힘 5차시 「마찰력」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson5.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def blank(bk,cx,y,ans,sz=18,mw=90):
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def title(full,bk,s):
    s+=T(72,38,'중1 과학 · 힘 ⑤',15,GRY)+marker(70,80,width('마찰력',44),YL,17)+B(72,90,'마찰력',44)
    lab='시험 전 꺼내 보는 노트' if full else '내가 채우는 정리 노트'; lw=width(lab,17)
    s+=f'<g transform="rotate(-2 {420+lw/2} 45)"><rect x="405" y="30" width="{lw+30}" height="30" fill="#bfe8dc" opacity=".85"/>'+B(420,52,lab,17)+'</g>'
    return s+T(405,94,'이름',16)+P([(445,97),(610,96)],GRY,1.3)+qr(688,24,62)+T(719,108,'시뮬레이션',11.5,BLU,'middle')
def line(bk,x,y,parts,sz=19):
    """글과 빈칸을 이어 쓰기. parts: 문자열 또는 [정답]"""
    s=''
    for p in parts:
        if isinstance(p,list):
            g,x=bk(x+3,y,p[0],sz,p[1] if len(p)>1 else 80); s+=g; x+=4
        else: s+=T(x,y,p,sz); x+=width(p,sz)
    return s
def grid(x,y,nx,ny,c=22):
    s=''
    for k in range(nx+1): s+=P([(x+k*c,y),(x+k*c,y+ny*c)],'#b9c9e3',.9,.3)
    for k in range(ny+1): s+=P([(x,y+k*c),(x+nx*c,y+k*c)],'#b9c9e3',.9,.3)
    return s
GR='#1f7a44'
def dash(x1,y1,x2,y2,c=GRY):
    n=int(max(abs(x2-x1),abs(y2-y1))//10)+1
    return ''.join(P([(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n),(x1+(x2-x1)*(i+.55)/n,y1+(y2-y1)*(i+.55)/n)],c,1.2,.2) for i in range(n))
def floor(x,y,w,rough):
    s=P([(x,y),(x+w,y)],PEN,2.2,.3)
    if rough:
        for i in range(0,w-6,9): s+=P([(x+i,y+9),(x+i+4,y+2),(x+i+8,y+9)],'#8a6a3a',1.3,.2)
    else:
        for i in range(0,w-10,16): s+=P([(x+i+8,y+2),(x+i,y+9)],GRY,1,.2)
    return s
def block(x,y,w,h): return rect(x,y,w,h,PEN,1.7,'#ffe9c4')
def dirs(full):
    s=''
    for i,(lab,d) in enumerate([('(가) 손 뗀 뒤 미끄러짐','왼쪽'),('(나) 밀어도 안 움직임','왼쪽'),('(다) 당겨도 안 움직임','오른쪽'),('(라) 비탈에 가만히','비탈면 위쪽')]):
        x=74+(i%2)*346; y=318+(i//2)*178
        s+=box(x,y,342,168)+B(x+12,y+26,lab,17,BLU)
        fy=y+118; cx=x+171
        if i<3:
            s+=floor(x+34,fy,274,False)+block(cx-32,fy-44,64,44)
            if i==0: s+=arrow(cx-20,y+56,cx+44,y+56,BLU,2.4,10)+T(cx+80,y+61,'운동 방향',15,BLU,'middle')
            if i==1: s+=arrow(cx-108,fy-24,cx-34,fy-24,GR,2.6,10)+T(cx-78,fy-34,'밀기',15,GR,'middle')
            if i==2: s+=arrow(cx-32,fy-24,cx-108,fy-24,GR,2.6,10)+T(cx-78,fy-34,'당기기',15,GR,'middle')
            if full:
                e=cx+74 if i==2 else cx-74
                s+=arrow(cx,fy,e,fy,RED,3,10)
            s+=dot(cx,fy)
        else:
            a=(x+50,fy+2); b=(x+292,fy-80)
            s+=P([a,b,(b[0],a[1]),a],PEN,1.8,.3)
            ux,uy=(b[0]-a[0]),(b[1]-a[1]); L=(ux*ux+uy*uy)**.5; ux/=L; uy/=L; nx,ny=uy,-ux
            px,py=a[0]+ux*132,a[1]+uy*132
            q=[(px+ux*k+nx*h,py+uy*k+ny*h) for k,h in ((-32,0),(32,0),(32,40),(-32,40))]
            s+=P(q+[q[0]],PEN,1.7,.3,'#ffe9c4')
            if full: s+=arrow(px,py,px+ux*74,py+uy*74,RED,3,10)
            s+=dot(px,py)
        s+=T(x+171,y+154,'마찰력의 방향 : '+(d if full else '(          )'),17,RED if full else PEN,'middle')
    return s
def page1(full,bk):
    s=title(full,bk,page_bg(1))
    s+=head(72,142,'1','마찰력이란?')
    s+=line(bk,96,184,['두 물체의 접촉면에서 물체의 운동을 ',['방해',70],' 하는 힘'])
    s+=line(bk,96,222,['방향 : 미끄러지(려)는 방향과 ',['반대',70],' 방향'])
    s+=T(96,260,'화살표는 접촉면에서 시작해서 그린다.',19)
    s+=head(72,300,'2','접촉면의 ●에서 화살표!',PK)+dirs(full)
    s+=head(72,706,'3','크게? 작게?',SK)
    for i,(k,a) in enumerate([('등산화 바닥 무늬','크게'),('눈길에 모래','크게'),('자전거 브레이크','크게'),('기계에 윤활유','작게'),('스노보드에 왁스','작게'),('물 미끄럼틀의 물','작게')]):
        x=74+(i%3)*232; y=722+(i//3)*80
        s+=box(x,y,224,72)+B(x+112,y+28,k,17,PEN,'middle')
        s+=T(x+112,y+58,f'마찰력 {a}' if full else '( 크게 · 작게 )',17,RED if full else BLU,'middle')
    if full: s+=sticky(96,906,620,92,'#fff3a0',-.8,T(122,942,'★ 필요하면 크게, 방해가 되면 작게!',19)+T(122,976,'움직이지 않는 물체에도 마찰력은 작용한다.',17,GRY))
    else:
        s+=sticky(96,906,620,112,'#fff3a0',-.8,T(122,940,'★ 마찰력이 없다면 어떤 일이 생길까?',18)+P([(122,972),(690,971)],GRY,1.1)+P([(122,1000),(690,999)],GRY,1.1))
    return s+foot(1)
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','당겨서 비교하기',MT)+T(330,58,'(움직이기 시작할 때, 값은 예시)',14,GRY)
    for i,(lab,n,rough,narrow,f) in enumerate([('(가) 1개 · 매끈한 면',1,0,0,'1.0'),('(나) 2개 · 매끈한 면',2,0,0,'2.0'),('(다) 1개 · 거친 면',1,1,0,'2.0'),('(라) 1개 · 좁은 면',1,0,1,'1.0')]):
        x=74+(i%2)*346; y=76+(i//2)*130
        s+=box(x,y,342,122)+B(x+12,y+24,lab,16,BLU)
        fy=y+102; w,h=(28,54) if narrow else (64,28)
        s+=floor(x+20,fy,300,rough)
        for k in range(n): s+=block(x+40,fy-h*(k+1),w,h)
        my=fy-h/2
        s+=P([(x+40+w,my),(x+190,my)],PEN,1.4,.3)+box(x+190,my-15,82,30,fill='#eef2f8')+T(x+231,my+6,f'{f} N',17,PEN,'middle')+arrow(x+274,my,x+318,my,GR,2.4,9)
    mk=lambda a: a if full else 'O'
    def cmp(y,a,b,sign,parts):
        g=T(96,y,f'{a}',19)
        xx=96+width(a,19)+20
        g+=ell(xx,y-7,12,12,PEN,1.4)
        if full: g+=B(xx,y-1,sign,19,RED,'middle')
        g+=T(xx+20,y,b,19)
        return g+line(bk,xx+20+width(b,19)+6,y,parts)
    s+=cmp(368,'(가)','(나)','<',['→ ',['무거울수록',120],' 마찰력이 크다.'])
    s+=cmp(408,'(가)','(다)','<',['→ 접촉면이 ',['거칠수록',110],' 크다.'])
    s+=cmp(448,'(가)','(라)','=',['→ 접촉면의 넓이와 ',['관계없다',100],' .'])
    s+=head(72,492,'5','기울여 보면',YL)+T(270,492,'(각도는 예시)',14,GRY)
    import math
    for i,(lab,rough,deg) in enumerate([('나무 면이 아래',0,20),('사포 면이 아래',1,34)]):
        x=74+i*346; y=506
        s+=box(x,y,342,180)+B(x+171,y+26,lab,17,PEN,'middle')
        t=math.radians(deg); x0,y0=x+50,y+162; ux,uy=math.cos(t),-math.sin(t); nx,ny=uy,-ux; L=200
        s+=P([(x0,y0),(x0+230,y0)],GRY,1.3,.2)+P([(x0,y0),(x0+ux*L,y0+uy*L)],'#9a6a08',4,.3)
        px,py=x0+ux*130,y0+uy*130
        q=[(px+ux*k+nx*h,py+uy*k+ny*h) for k,h in ((-26,4),(26,4),(26,30),(-26,30))]
        s+=P(q+[q[0]],PEN,1.7,.3,'#ffe9c4')
        if rough:
            for k in range(-22,22,8): s+=P([(px+ux*k+nx*4,py+uy*k+ny*4),(px+ux*(k+4)+nx*11,py+uy*(k+4)+ny*11)],'#8a6a3a',1.6,.2)
        s+=T(x0+78,y0-7,f'{deg}도',17,BLU)
    s+=line(bk,96,716,['더 크게 기울여야 미끄러지는 면 : ',['사포 면',100]])
    if full:
        s+=head(72,756,'6','서술형 한 방',PK)+box(74,770,688,108)
        s+=T(90,800,'Q. 눈 오는 날 바퀴에 체인을 감는 까닭은?',17)+T(90,832,'A. 접촉면이 거칠어져 마찰력이 커지므로',17,RED)+T(120,862,'바퀴가 덜 미끄러지기 때문이다.',17,RED)
        s+=head(72,912,'7','시험 직전 3줄 ★')+box(74,926,688,96,fill='#fff8cc')
        for i,t in enumerate(['✔ 방향 : 미끄러지(려)는 방향과 반대','✔ 크기 : 거칠수록, 무거울수록 크다 (넓이와 관계없다)','✔ 안 움직이면 마찰력 = 미는 힘']):
            s+=T(92,954+i*28,t,17)
    else:
        s+=head(72,756,'6','O, X로 확인',PK)+box(74,770,688,134)
        for i,t in enumerate(['1) 안 움직이는 상자에는 마찰력이 작용하지 않는다.','2) 좁은 면으로 놓으면 마찰력이 작아진다.','3) 5 N으로 밀어 안 움직이면 마찰력은 5 N이다.','4) 윤활유는 마찰력을 작게 한다.']):
            y=800+i*29; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        ans=['정답 (다 풀고 보기)','빈칸 ① 방해 ② 반대 ③ 무거울수록 ④ 거칠수록 ⑤ 관계없다 ⑥ 사포 면','화살표 : (가) 왼쪽 (나) 왼쪽 (다) 오른쪽 (라) 비탈면 위쪽','비교 : <, <, =   ·   O, X : X, X, O, O','크게 : 등산화, 모래, 브레이크 / 작게 : 윤활유, 왁스, 물']
        g=''.join(T(90,942+i*19,t,13,'#4a556e') for i,t in enumerate(ans))
        s+=f'<g transform="rotate(180 418 980)">{g}</g>'+P([(74,922),(762,922)],GRY,1.2,1)
    return s+foot(2)
def render(full):
    pen.R.seed(11); R.seed(5); K._cid[0]=0 if full else 500
    bk=Blanks(full); pages=[]; rep=[]
    for i,f in enumerate((page1,page2)):
        K._cid[0]+=100; pen.BOXES.clear(); pages.append(f(full,bk))
        bx=list(pen.BOXES)
        for a in range(len(bx)):
            A=bx[a]
            if A[2]>768 or A[0]<58: rep.append(('밖',i+1,A[4]))
            for Z in bx[a+1:]:
                if min(A[2],Z[2])-max(A[0],Z[0])>3 and min(A[3],Z[3])-max(A[1],Z[1])>4: rep.append(('겹침',i+1,A[4],Z[4]))
    print('완성본' if full else '빈칸용','빈칸',bk.n,rep)
    return '<!doctype html><meta charset="utf-8"><style>@page{size:A4;margin:0}body{margin:0}svg{display:block;break-after:page}</style>'+''.join(f'<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 794 1123">{p}</svg>' for p in pages)
if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    O=H.parent/'out'
    with sync_playwright() as p:
        b=p.chromium.launch()
        for full,name in [(1,'hw-full'),(0,'hw-blank')]:
            (O/f'f5-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f5-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f5-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f5-{name}.pdf'),format='A4',print_background=True)
        b.close()

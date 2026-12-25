"""힘 7차시 「힘과 운동」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson7.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def blank(bk,cx,y,ans,sz=18,mw=90):
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def title(full,bk,s):
    s+=T(72,38,'중1 과학 · 힘 ⑦',15,GRY)+marker(70,80,width('힘과 운동',44),YL,17)+B(72,90,'힘과 운동',44)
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
def mv(x1,y1,x2,y2):
    """운동 방향: 파란 점선 화살표"""
    import math
    L=math.hypot(x2-x1,y2-y1); ux,uy=(x2-x1)/L,(y2-y1)/L; bx,by=x2-ux*10,y2-uy*10
    return dash(x1,y1,bx,by,BLU)+P([(bx-uy*6,by+ux*6),(x2,y2),(bx+uy*6,by-ux*6)],BLU,2,.2)
def ball(x,y,r=18,c='#ffd0a0'): return ell(x,y,r,r,PEN,1.7,c,.3)
def forces(full):
    s=''
    data=[('(가) 놓아서 떨어지는 공','점점 빨라짐','그대로'),('(나) 곧게 올라가는 공','점점 느려짐','그대로'),('(다) 잔디에서 멈추는 공','점점 느려짐','그대로'),('(라) 일정한 빠르기의 위성','그대로','계속 바뀜')]
    for i,(lab,a,b) in enumerate(data):
        x=74+(i%2)*346; y=318+(i//2)*186; cx=x+171
        F=lambda x1,y1,x2,y2: arrow(x1,y1,x2,y2,RED,3,10) if full else ''
        s+=box(x,y,342,176)+B(x+12,y+26,lab,16,BLU)
        if i==0: s+=ball(cx,y+70)+F(cx,y+70,cx,y+132)+dot(cx,y+70)+mv(cx+56,y+52,cx+56,y+124)+T(cx+66,y+92,'운동 방향',14,BLU)
        if i==1: s+=ball(cx,y+74)+F(cx,y+74,cx,y+136)+dot(cx,y+74)+mv(cx+56,y+124,cx+56,y+50)+T(cx+66,y+92,'운동 방향',14,BLU)
        if i==2: s+=P([(x+30,y+118),(x+312,y+118)],GR,2.4,.6)+''.join(P([(q,y+118),(q+4,y+108),(q+8,y+118)],GR,1.2,.2) for q in range(x+40,x+300,22))+ball(cx+10,y+100)+F(cx+10,y+100,cx-46,y+100)+dot(cx+10,y+100)+mv(cx-30,y+62,cx+50,y+62)+T(cx+60,y+66,'운동 방향',14,BLU)
        if i==3:
            s+=ell(cx,y+102,46,46,GRY,1,'none',.5)+ball(cx,y+102,17,'#bcd6ff')+T(cx,y+107,'지구',13,PEN,'middle')+rect(cx-8,y+50,16,13,PEN,1.4,'#cfd6e0')+rect(cx-22,y+53,11,7,PEN,1.2,'#8b95a5')+rect(cx+11,y+53,11,7,PEN,1.2,'#8b95a5')+F(cx,y+56,cx,y+82)+dot(cx,y+56)+mv(cx+30,y+56,cx+96,y+56)+T(cx+62,y+78,'운동 방향',14,BLU)
        t=('속력 : '+a+'   방향 : '+b) if full else '속력 (          )   방향 (          )'
        s+=T(cx,y+166,t,16,RED if full else PEN,'middle')
    return s
def wheel(x,y,full):
    import math
    s=ell(x,y-2,30,30,PEN,1.6,'none',.3)
    for k in range(6):
        a=math.pi*k/3; px,py=x+30*math.cos(a),y-2+30*math.sin(a)
        s+=P([(x,y-2),(px,py)],GRY,1.2,.2)+rect(px-6,py-4,12,10,PEN,1.3,'#ffc9c9')
    return s+P([(x-18,y+40),(x,y-2),(x+18,y+40)],PEN,1.8,.3)
def swing(x,y,full): return P([(x-44,y+38),(x-26,y-30),(x+26,y-30),(x+44,y+38)],PEN,2,.3)+P([(x,y-30),(x+18,y+20)],PEN,1.5,.2)+rect(x+6,y+19,24,7,PEN,1.6,'#ffe9c4')
def bike(x,y,full): return ell(x-30,y+16,20,20,PEN,1.8,'none',.3)+ell(x+30,y+16,20,20,PEN,1.8,'none',.3)+P([(x-30,y+16),(x-10,y-12),(x+18,y-12),(x+2,y+16),(x-30,y+16)],PEN,1.8,.3)+P([(x+2,y+16),(x-13,y-18),(x-22,y-18)],PEN,1.8,.3)+P([(x+30,y+16),(x+16,y-20),(x+27,y-22)],PEN,1.8,.3)
def page1(full,bk):
    s=title(full,bk,page_bg(1))
    s+=head(72,142,'1','힘의 방향과 운동')
    s+=line(bk,96,186,['알짜힘이 운동 방향과 나란하면 ',['속력',80],' 만 변한다.'],18)
    s+=line(bk,96,224,['알짜힘이 운동 방향과 수직이면 ',['운동 방향',100],' 만 변한다.'],18)
    s+=line(bk,96,262,['비스듬하면 속력과 운동 방향이 ',['모두',80],' 변한다.'],18)
    s+=head(72,300,'2','●에서 알짜힘 화살표!',PK)+forces(full)
    s+=head(72,718,'3','생활 속 운동',SK)
    for i,(k,a,b) in enumerate([('빠르기가 같은 관람차','방향만 변함','힘은 중심 쪽'),('흔들리는 그네','둘 다 변함','힘이 비스듬'),('브레이크 잡은 자전거','속력만 변함','힘은 운동 반대쪽')]):
        x=74+i*232; s+=box(x,736,224,160)+B(x+112,762,k,17,PEN,'middle')+(wheel,swing,bike)[i](x+112,808,full)
        if full: s+=T(x+112,864,a,17,RED,'middle')+T(x+112,888,b,15,RED,'middle')
        else: s+=T(x+112,866,'( 속력만 · 방향만 · 둘 다 )',15,BLU,'middle')+P([(x+14,888),(x+210,888)],GRY,1.1)
    if full: s+=sticky(96,918,620,92,'#fff3a0',-.8,T(122,954,'★ 움직인다고 늘 앞쪽으로 힘이 있는 것은 아니다!',19)+T(122,988,'알짜힘은 운동이 변하는 쪽을 정한다.',17,GRY))
    else: s+=sticky(96,918,620,108,'#fff3a0',-.8,T(122,952,'★ 움직이는 물체에는 늘 앞으로 미는 힘이 있을까? 까닭은?',18)+P([(122,982),(690,981)],GRY,1.1)+P([(122,1010),(690,1009)],GRY,1.1))
    return s+foot(1)
def dots(k):
    import math
    if k==0: return [(i*45,0) for i in range(7)]
    if k==1: return [(7.5*i*i,0) for i in range(7)]
    if k==2: return [(90*i-7.5*i*i,0) for i in range(7)]
    if k==3: return [(135+34*math.cos(math.radians(200+40*i)),34*math.sin(math.radians(200+40*i))) for i in range(7)]
    return [(45*i,27-36*i+6*i*i) for i in range(7)]
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','공의 위치로 알짜힘 찾기',MT)+T(96,88,'같은 시간 간격으로 찍었다. 왼쪽 출발점부터!',14,GRY)
    for k,(lab,cy,a) in enumerate([('(가)',124,'알짜힘 0'),('(나)',164,'운동 방향과 같은 쪽'),('(다)',204,'운동 방향과 반대쪽'),('(라)',268,'수직 (원의 중심 쪽)'),('(마)',366,'비스듬 (아래쪽)')]):
        s+=T(86,cy+6,lab,16)
        pts=[(160+x,cy+y) for x,y in dots(k)]
        s+=''.join(ell(x,y,5.5,5.5,PEN,1.4,'#ffb45e',.15) for x,y in pts)
        x0,y0=pts[0]; s+=T(x0-2,y0-10,'출발',12,BLU,'middle') if k!=4 else T(x0-24,y0+5,'출발',12,BLU,'middle')
        if full: s+=T(520,cy+6,a,16,RED)
        else: s+=T(520,cy+6,'알짜힘 : (                    )',16)
    s+=head(72,432,'5','곧게 위로 던진 공',YL)+T(330,432,'(힘 화살표를 그리기, 공기 저항 무시)',14,GRY)
    for i,(lab,up) in enumerate([('올라갈 때',1),('가장 높은 곳',0),('내려올 때',-1)]):
        x=74+i*232; cx=x+90
        s+=box(x,448,224,150)+B(x+112,472,lab,17,BLU,'middle')+ball(cx,510,16)+(arrow(cx,510,cx,568,RED,3,10) if full else '')+dot(cx,510)
        if up==1: s+=mv(cx+52,552,cx+52,494)
        if up==-1: s+=mv(cx+52,494,cx+52,552)
        if not up: s+=T(cx+26,515,'순간 속력 0',14,BLU)
    s+=T(96,626,'파란 점선은 운동 방향',13,BLU)
    s+=line(bk,96,662,['세 곳 모두 힘의 방향은 ',['아래',70],' 쪽이고, 크기는 ',['같다',70],' .'],18)
    if full:
        s+=head(72,720,'6','서술형 한 방',PK)+box(74,734,688,112)
        s+=T(90,764,'Q. 위로 던진 공이 가장 높은 곳에 있을 때 힘이 있을까?',17)+T(90,798,'A. 중력이 아래로 작용한다.',17,RED)+T(120,828,'그래서 곧바로 내려오기 시작한다.',17,RED)
        s+=head(72,892,'7','시험 직전 3줄 ★')+box(74,906,688,92,fill='#fff8cc')
        for i,t in enumerate(['✔ 나란한 힘 : 속력만 변한다 (같은 쪽 빨라짐, 반대쪽 느려짐)','✔ 수직인 힘 : 운동 방향만 변한다','✔ 비스듬한 힘 : 속력과 운동 방향이 모두 변한다']):
            s+=T(92,932+i*28,t,17)
    else:
        s+=head(72,720,'6','O, X로 확인',PK)+box(74,734,688,122)
        for i,t in enumerate(['1) 알짜힘이 0이면 속력과 운동 방향이 그대로이다.','2) 위로 던진 공은 가장 높은 곳에서 힘을 받지 않는다.','3) 빠르기가 같은 관람차의 알짜힘은 0이다.','4) 힘이 운동 방향과 반대이면 점점 느려진다.']):
            y=762+i*27; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        ans=['정답 (다 풀고 보기)','빈칸 ① 속력 ② 운동 방향 ③ 모두 ④ 아래 ⑤ 같다   ·   O, X : O, X, X, O','(가) 알짜힘 0, (나) 같은 쪽, (다) 반대쪽, (라) 수직, (마) 비스듬','공 : 속력 빨라짐, 느려짐, 느려짐, 그대로 / 위성만 방향이 바뀜','생활 속 : 관람차(방향만), 그네(둘 다), 자전거(속력만)']
        g=''.join(T(90,960+i*19,t,13,'#4a556e') for i,t in enumerate(ans))
        s+=f'<g transform="rotate(180 418 998)">{g}</g>'+P([(74,940),(762,940)],GRY,1.2,1)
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
            (O/f'f7-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f7-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f7-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f7-{name}.pdf'),format='A4',print_background=True)
        b.close()

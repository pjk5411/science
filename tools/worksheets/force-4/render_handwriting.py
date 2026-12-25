"""힘 4차시 「탄성력」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson4.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def blank(bk,cx,y,ans,sz=18,mw=90):
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def title(full,bk,s):
    s+=T(72,38,'중1 과학 · 힘 ④',15,GRY)+marker(70,80,width('탄성력',44),YL,17)+B(72,90,'탄성력',44)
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
def spring(x1,y1,x2,y2,n=9,r=9,c=PEN):
    """둥근 코일 용수철 (3차시와 같은 모양)"""
    import math
    dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L; px,py=-uy,ux
    pts=[(x1,y1)]; m=L-14; k=n*24
    for i in range(k+1):
        a=2*math.pi*i/24; d=7+(m-max(r*.28,m/n*.3))*i/k+max(r*.28,m/n*.3)*(1-math.cos(a))/2*1.6; s=r*math.sin(a)
        pts.append((x1+ux*d+px*s,y1+uy*d+py*s))
    pts.append((x2,y2))
    return P(pts,c,1.6,.12)
def dash(x1,y1,x2,y2,c=GRY):
    n=int(max(abs(x2-x1),abs(y2-y1))//10)+1
    return ''.join(P([(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n),(x1+(x2-x1)*(i+.55)/n,y1+(y2-y1)*(i+.55)/n)],c,1.2,.2) for i in range(n))
def wall(x,y,h): return P([(x,y),(x,y+h)],PEN,3)+''.join(P([(x-9,y+k+9),(x,y+k)],GRY,1.1,.2) for k in range(0,h,10))
def block(x,y,w,h,fill='#ffe9c4'): return rect(x,y,w,h,PEN,1.7,fill)
def dirs(full):
    s=''
    for i,(lab,who,d) in enumerate([('(가) 당길 때','손','왼쪽'),('(나) 누를 때','손','오른쪽'),('(다) 자를 누를 때','손가락','위쪽'),('(라) 그물 위의 공','공','위쪽')]):
        x=74+(i%2)*346; y=318+(i//2)*178
        s+=box(x,y,342,168)+B(x+12,y+26,lab,17,BLU)
        cy=y+78
        if i<2:
            end=x+(214 if i==0 else 138)
            s+=wall(x+34,cy-34,68)+dash(x+(160 if i==0 else 222),cy-38,x+(160 if i==0 else 222),cy+38)+spring(x+34,cy,end,cy,11)+block(end,cy-18,24,36)
            if i==0:
                s+=arrow(end+24,cy,end+82,cy,GR,2.6,10)+T(end+66,cy-12,'당김',15,GR,'middle')
                if full: s+=arrow(end+12,cy+8,end-52,cy+8,RED,2.8,10)
                s+=dot(end+12,cy+(8 if full else 0))
            else:
                s+=arrow(x+240,cy-22,x+180,cy-22,GR,2.6,10)+T(x+222,cy-34,'누름',15,GR,'middle')
                if full: s+=arrow(end+12,cy+8,end+78,cy+8,RED,2.8,10)
                s+=dot(end+12,cy+8)
        elif i==2:
            s+=wall(x+34,cy-20,52)+dash(x+34,cy-3,x+240,cy-3)+P([(x+34,cy),(x+130,cy+1),(x+236,cy+28)],'#d98a10',6,.2)
            s+=arrow(x+246,cy-32,x+246,cy+18,GR,2.6,10)+T(x+276,cy-6,'누름',15,GR,'middle')
            if full: s+=arrow(x+222,cy+23,x+222,cy-30,RED,2.8,10)
            s+=dot(x+222,cy+23)
        else:
            a,b=x+80,x+262
            s+=P([(a,cy-4),(a,cy+40)],PEN,3)+P([(b,cy-4),(b,cy+40)],PEN,3)+dash(a,cy-4,b,cy-4)+P([(a,cy-4),(a+45,cy+20),((a+b)/2,cy+28),(b-45,cy+20),(b,cy-4)],BLU,2.4,.2)
            s+=ell((a+b)/2,cy+12,16,16,PEN,1.7,'#ffd0a0',.2)
            if full: s+=arrow((a+b)/2,cy+12,(a+b)/2,cy-40,RED,2.8,10)
            s+=dot((a+b)/2,cy+12)
        s+=T(x+171,y+154,f'{who}에 작용하는 탄성력 : '+(d if full else '(          )'),17,RED if full else PEN,'middle')
    return s
def bow(x,y,full):
    limb=[(x-20,y-28),(x-2,y-24),(x+12,y-13),(x+17,y),(x+12,y+13),(x-2,y+24),(x-20,y+28)]
    s=P(limb,'#9a6a08',4,.25)+P([(x-20,y-28),(x-40,y),(x-20,y+28)],PEN,1.3,.2)
    s+=arrow(x-40,y,x+44,y,PEN,1.8,9)+P([(x-48,y-6),(x-40,y),(x-48,y+6)],PEN,1.5,.2)+P([(x-41,y-6),(x-33,y),(x-41,y+6)],PEN,1.5,.2)
    if full: s+=arrow(x-30,y-22,x-12,y-30,RED,1.8,7)
    return s
def keys(x,y,full):
    s=rect(x-62,y+2,124,22,PEN,1.7,'#e3e8f0')
    for i,dx in enumerate((-50,-16,18)):
        down=8 if dx==-16 else 0
        s+=P([(x+dx,y+2),(x+dx+4,y-14+down),(x+dx+28,y-14+down),(x+dx+32,y+2)],PEN,1.8,.2,'#ffffff')
    s+=arrow(x,y-28,x,y-10,'#1f7a44',2.4,8)
    for k in range(9): s+=P([(x-54+k*13,y+13),(x-48+k*13,y+13)],GRY,1.4,.2)
    if full: s+=spring(x,y-4,x,y+22,4,7,RED)
    return s
def clip(x,y,full):
    wood='#ffe0ae'
    s=P([(x-52,y-21),(x-46,y-27),(x+50,y+3),(x+46,y+10),(x-52,y-21)],PEN,1.7,.2,wood)
    s+=P([(x-52,y+21),(x-46,y+27),(x+50,y-3),(x+46,y-10),(x-52,y+21)],PEN,1.7,.2,wood)
    s+=ell(x+4,y,8,8,RED if full else PEN,2.2 if full else 1.6,'#fff',.3)
    s+=P([(x+10,y-4),(x+28,y-9)],RED if full else PEN,1.6,.2)+P([(x+10,y+4),(x+28,y+9)],RED if full else PEN,1.6,.2)
    return s
def page1(full,bk):
    s=title(full,bk,page_bg(1))
    s+=head(72,142,'1','탄성과 탄성력')
    s+=line(bk,96,184,['탄성 : 변형된 물체가 ',['원래 모양',100],' 으로 되돌아가려는 성질'])
    s+=T(96,222,'탄성력 : 탄성 때문에 생기는 힘',19)
    s+=line(bk,96,260,['탄성력의 방향 : 변형시킨 방향과 ',['반대',70],' 방향'])
    s+=head(72,300,'2','●에서 시작! 탄성력 화살표',PK)+dirs(full)
    s+=head(72,706,'3','생활 속 탄성력',SK)
    for i,(k,a,b) in enumerate([('양궁의 활','휘어진 활이 펴지며','화살을 민다'),('컴퓨터 자판','눌린 용수철(고무)이','다시 올라온다'),('집게','벌어진 용수철이','오므라들며 잡는다')]):
        x=74+i*232; s+=box(x,724,224,172)+B(x+112,750,k,18,PEN,'middle')+(bow,keys,clip)[i](x+112,789,full)
        if full: s+=T(x+112,848,a,16,RED,'middle')+T(x+112,878,b,16,RED,'middle')
        else:
            s+=T(x+12,838,'✎ 무엇이 변형?',14,BLU)
            for yy in (862,886): s+=P([(x+14,yy),(x+210,yy)],GRY,1.1)
    if full: s+=sticky(96,914,620,96,'#fff3a0',-.8,T(122,950,'★ 탄성력의 방향 = 원래 모양으로 되돌아가려는 방향',19)+T(122,986,'너무 많이 늘이면 원래 모양으로 돌아오지 않는다.',17,GRY))
    else:
        s+=sticky(96,914,620,116,'#fff3a0',-.8,T(122,948,'★ 탄성력의 방향을 내 말로 써 보기',18)+P([(122,984),(690,983)],GRY,1.1)+P([(122,1012),(690,1011)],GRY,1.1))
    return s+foot(1)
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','추를 매달아 보면',MT)+T(330,58,'(cm, 값은 예시)',14,GRY)
    s+=P([(150,82),(700,81)],PEN,4)
    for i,n in enumerate([0,1,2,3]):
        x=200+i*140; end=84+(10+2*n)*9
        s+=spring(x,84,x,end,9,10)
        if n: s+=block(x-22,end,44,28,'#e3e8f0')+T(x,end+21,f'{n} N',16,PEN,'middle')
        s+=P([(x+24,84),(x+24,end)],BLU,1.3,.2)+P([(x+18,end),(x+30,end)],BLU,1.3,.2)+T(x+34,84+(end-84)/2+6,str(10+2*n),16,BLU)
    s+=dash(150,174,706,174)+T(96,180,'처음 끝',13,GRY)
    s+=T(96,292,'추가 멈춰 있으면 중력과 탄성력이 평형 → 탄성력의 크기 = 추의 무게',17)
    ys=[308,344,380]; xs=[74,330,438,546,654,762]
    for y in ys+[416]: s+=P([(74,y),(762,y)],PEN,1.3,.5)
    for x in xs: s+=P([(x,308),(x,416)],PEN,1.3,.5)
    for k,(lab,vals) in enumerate([('추의 무게 = 탄성력 (N)',['0','1','2','3']),('용수철 전체 길이 (cm)',['10','12','14','16'])]):
        s+=T(202,ys[k]+25,lab,16,PEN,'middle')+''.join(T(384+i*108,ys[k]+25,v,17,PEN,'middle') for i,v in enumerate(vals))
    s+=T(202,405,'늘어난 길이 (cm)',16,PEN,'middle')+T(384,405,'0',17,PEN,'middle')
    for i,v in enumerate(['2','4','6']): s+=blank(bk,492+i*108,406,v,17,56)
    s+=head(72,458,'5','그래프로!',YL)
    X=lambda v:150+v*52; Y=lambda v:708-v*44
    for i in range(9): s+=P([(X(i),Y(0)),(X(i),Y(4))],'#b9c9e3',.9,.2)
    for j in range(5): s+=P([(X(0),Y(j)),(X(8),Y(j))],'#b9c9e3',.9,.2)
    s+=arrow(X(0),Y(0),X(8)+26,Y(0),PEN,1.8,9)+arrow(X(0),Y(0),X(0),Y(4)-18,PEN,1.8,9)
    for i in range(0,9,2): s+=T(X(i),Y(0)+22,str(i),14,PEN,'middle')
    for j in range(1,5): s+=T(X(0)-18,Y(j)+5,str(j),14,PEN,'middle')
    s+=T(X(0)+12,Y(4)-8,'탄성력 (N)',14)+T(X(8)-20,Y(0)+44,'늘어난 길이 (cm)',14,PEN,'middle')+dot(X(0),Y(0))
    if full: s+=P([(X(0),Y(0)),(X(8),Y(4))],RED,2.4,.3)+dot(X(2),Y(1))+dot(X(4),Y(2))+dot(X(6),Y(3))
    else: s+=T(600,600,'✎ 점 3개를 찍고',15,BLU)+T(600,626,'선으로 잇기',15,BLU)
    s+=line(bk,96,790,['늘어난 길이와 탄성력의 크기는 ',['비례',70],' 한다.'])
    if full:
        s+=head(72,834,'6','서술형 한 방',PK)+box(74,848,688,100)
        s+=T(90,878,'Q. 트램펄린에서 높이 튀어 오르는 까닭은?',17)+T(90,908,'A. 늘어난 그물의 탄성력이 누른 방향과 반대인',17,RED)+T(120,936,'위쪽으로 작용해 사람을 밀어 올리기 때문이다.',17,RED)
        s+=head(72,976,'7','시험 직전 3줄 ★')+box(74,986,688,92,fill='#fff8cc')
        for i,t in enumerate(['✔ 탄성 = 되돌아가려는 성질, 탄성력 = 그 힘','✔ 방향은 변형시킨 방향과 반대','✔ 크기는 늘어난(줄어든) 길이에 비례 (전체 길이 아님!)']):
            s+=T(92,1012+i*28,t,17)
    else:
        s+=head(72,834,'6','O, X로 확인',PK)+box(74,848,688,104)
        for i,t in enumerate(['1) 탄성력은 변형시킨 방향과 같은 방향이다.','2) 탄성력의 크기는 용수철의 전체 길이로 정해진다.','3) 눌린 고무공에도 탄성력이 생긴다.']):
            y=878+i*30; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        ans=['정답 (다 풀고 보기)','빈칸 ① 원래 모양 ② 반대 ③ 2 ④ 4 ⑤ 6 ⑥ 비례','화살표 : (가) 왼쪽 (나) 오른쪽 (다) 위쪽 (라) 위쪽','O, X : X, X, O · 그래프 : 원점을 지나는 직선','생활 속 : 활 · 용수철(고무) · 집게의 용수철이 원래 모양으로 되돌아간다.']
        g=''.join(T(90,990+i*19,t,13,'#4a556e') for i,t in enumerate(ans))
        s+=f'<g transform="rotate(180 418 1028)">{g}</g>'+P([(74,970),(762,970)],GRY,1.2,1)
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
            (O/f'f4-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f4-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f4-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f4-{name}.pdf'),format='A4',print_background=True)
        b.close()

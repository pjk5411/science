"""힘 2차시 「힘의 평형」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson2.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def blank(bk,cx,y,ans,sz=18,mw=90):
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def crate(cx,cy,w=60,h=48): return rect(cx-w/2,cy-h/2,w,h,PEN,1.8,'#ffe9c4')
U=18
def pull(cx,cy,forces,label=True):
    """(N, 방향 ±1, 세로 위치, 색)"""
    s=crate(cx,cy)
    for n,d,dy,c in forces:
        x1=cx+d*30; x2=x1+d*n*U; s+=arrow(x1,cy+dy,x2,cy+dy,c,2.6,10)+dot(x1,cy+dy)
        if label: s+=T((x1+x2)/2,cy+dy-7,f'{n} N',15,c,'middle')
    return s
def title(full,bk,s):
    s+=T(72,38,'중1 과학 · 힘 ②',15,GRY)+marker(70,80,width('힘의 평형',44),YL,17)+B(72,90,'힘의 평형',44)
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
def page1(full,bk):
    s=title(full,bk,page_bg(1))
    s+=head(72,142,'1','알짜힘')+T(96,180,'한 물체에 작용하는 여러 힘과 같은 효과를 내는 하나의 힘',19)
    # 2 같은 방향
    s+=head(72,226,'2','같은 방향의 두 힘',PK)
    s+=pull(190,292,[(5,1,-10,RED),(3,1,14,BLU)])
    s+=line(bk,400,276,['두 힘을 ',['더한'],' 값'])+T(400,310,'방향은 두 힘의 방향',19)
    s+=line(bk,400,346,['알짜힘 : 오른쪽 ',['8',54],' N'])
    # 3 반대 방향
    s+=head(72,392,'3','반대 방향의 두 힘',SK)
    s+=pull(210,462,[(5,1,0,RED),(3,-1,0,BLU)])
    s+=line(bk,392,440,['두 힘의 크기를 ',['뺀',70],' 값'])+line(bk,392,476,['방향은 ',['큰 힘'],' 의 방향'])
    s+=line(bk,392,512,['알짜힘 : 오른쪽 ',['2',54],' N'])
    s+=pull(210,570,[(4,1,0,RED),(4,-1,0,BLU)])+line(bk,392,576,['이때 알짜힘은 ',['0',54],' N'])
    # 4 그리기
    s+=head(72,646,'4','알짜힘을 화살표로!',MT)+T(96,676,'●에서 시작 · 1칸 = 1 N',15,GRY)
    for k,(lab,fs,res,word) in enumerate([('(1) 오른쪽 4 N + 오른쪽 2 N',[4,2],6,'오른쪽 6 N'),('(2) 오른쪽 6 N + 왼쪽 2 N',[6,-2],4,'오른쪽 4 N')]):
        y0=712+k*172; s+=B(96,y0-6,lab,17)+grid(128,y0,20,6); px=128+22*5
        for i,(f,c) in enumerate(zip(fs,[RED,BLU])):
            y=y0+22*(1+i*2); s+=arrow(px,y,px+f*22,y,c,2.8,10)+dot(px,y)
        y=y0+22*5; s+=T(124,y+6,'알짜힘',15,GRN,'end')+dot(px,y)
        if full: s+=arrow(px,y,px+res*22,y,GRN,3.6,12)+T(px+res*22+12,y+6,word,17,RED)
    return s+foot(1)
def trio(s,full):
    for i,(k,a,w) in enumerate([('(가)','평형 O','크기·방향·직선 모두 OK'),('(나)','평형 X','한 직선 위가 아니라 돌아요'),('(다)','평형 X','크기가 달라요')]):
        cx=190+i*228; s+=box(cx-112,296,224,166)+B(cx-100,322,k,17,BLU)
        s+=crate(cx,368,56,48)
        L,Rr=[(48,48),(48,48),(26,62)][i]; yl,yr=(354,382) if i==1 else (368,368)
        s+=arrow(cx-28,yl,cx-28-L,yl,BLU,2.6,10)+arrow(cx+28,yr,cx+28+Rr,yr,RED,2.6,10)+dot(cx-28,yl)+dot(cx+28,yr)
        if full: s+=B(cx,426,a,19,RED,'middle')+T(cx,450,w,14.5,RED,'middle')
        else: s+=T(cx,438,'평형 ( O , X )',18,PEN,'middle')
    return s
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'5','힘의 평형',SK)
    s+=line(bk,96,100,['알짜힘이 ',['0',54],' 이 되어, 힘이 작용하지 않는 것과 같은 상태'])
    s+=B(96,146,'두 힘이 평형이 되려면',19,BLU)
    s+=line(bk,96,188,['① 크기가 ',['같고',70],'   ② 방향이 ',['반대',70],'   ③ ',['한 직선',90],' 위에'])
    s+=head(72,262,'6','평형일까? (두 힘)',PK)
    s=trio(s,full)
    # 7 운동
    s+=head(72,512,'7','평형인 두 힘을 받으면?',MT)
    for k,(lab,res) in enumerate([('정지해 있던 상자','계속 정지'),('오른쪽으로 가던 상자','같은 빠르기로 오른쪽')]):
        cx=246+k*344; s+=box(cx-166,532,332,172)+B(cx,560,lab,17,PEN,'middle')
        if k: s+=arrow(cx-26,578,cx+34,578,GRY,1.8,8)+T(cx-34,583,'가던 방향',13,GRY,'end')
        s+=P([(cx-140,636),(cx+140,635)],PEN,2.4)+crate(cx,612,52,44)
        s+=arrow(cx-26,612,cx-86,612,BLU,2.6,10)+arrow(cx+26,612,cx+86,612,RED,2.6,10)+dot(cx-26,612)+dot(cx+26,612)
        if full: s+=B(cx,680,res,19,RED,'middle')
        else: s+=T(cx-140,678,'✎',18,BLU)+P([(cx-116,686),(cx+140,685)],GRY,1.3)
    if full:
        s+=head(72,752,'8','서술형 한 방')+box(74,768,688,108)
        s+=T(90,798,'Q. 정지한 상자를 양쪽에서 5 N씩 당기면? 까닭은?',17)
        s+=T(90,830,'A. 계속 정지해 있다. 두 힘의 크기가 같고 방향이 반대이며',17,RED)
        s+=T(120,860,'한 직선 위에 있어 평형(알짜힘 0)이기 때문이다.',17,RED)
        s+=head(72,920,'9','시험 직전 4줄 ★')+box(74,934,688,138,fill='#fff8cc')
        for i,t in enumerate(['✔ 같은 방향은 더하고, 반대 방향은 빼서 큰 힘 쪽','✔ 평형 : 크기 같고, 방향 반대, 한 직선 위','✔ 알짜힘 0 = 정지는 계속 정지, 운동은 같은 빠르기로 계속','✔ 알짜힘 0이라고 「힘이 하나도 없다」는 뜻은 아니다']):
            s+=T(92,964+i*31,t,17)
    else:
        s+=head(72,752,'8','O, X로 확인',YL)+box(74,768,688,104)
        for i,t in enumerate(['1) 같은 방향 두 힘의 알짜힘은 각 힘보다 크다.','2) 평형을 이룬 물체는 항상 정지해 있다.','3) 크기만 같으면 두 힘은 평형이다.']):
            y=798+i*30; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        s+=head(72,910,'9','서술 : 양쪽에서 5 N씩 당기면?')+box(74,920,688,64)
        for y in (946,972): s+=P([(90,y),(746,y+R.uniform(-1,1))],GRY,1.1)
        ans=['정답 (다 풀고 보기)','빈칸 ① 더한 ② 8 ③ 뺀 ④ 큰 힘 ⑤ 2 ⑥ 0 ⑦ 0 ⑧ 같고 ⑨ 반대 ⑩ 한 직선','4 : (1) 오른쪽 6 N (2) 오른쪽 4 N · 6 : (가) O (나) X (다) X','7 : 계속 정지 / 같은 빠르기로 오른쪽 · O, X : O, X, X','서술 예 : 계속 정지. 크기가 같고 방향이 반대인 두 힘이 한 직선 위에서 평형.']
        g=''.join(T(90,1006+i*18,t,12,'#4a556e') for i,t in enumerate(ans))
        s+=f'<g transform="rotate(180 418 1042)">{g}</g>'+P([(74,994),(762,994)],GRY,1.2,1)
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
            (O/f'f2-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f2-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f2-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f2-{name}.pdf'),format='A4',print_background=True)
        b.close()

"""힘 1차시 「힘의 표현」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson1.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def ball(x,y,r,fill='#ffe9a8'): return ell(x,y,r,r,'#9a6a08',1.6,fill,.3,.2)
def blank(bk,cx,y,ans,sz=18,mw=90):
    """가운데 cx 에 빈칸"""
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def can(x,y):
    s=P([(x-15,y-18),(x-8,y-2),(x-15,y+18)],PEN,1.8)+P([(x+15,y-18),(x+7,y),(x+15,y+18)],PEN,1.8)+P([(x-15,y+18),(x+15,y+18)],PEN,1.8)
    return s+ell(x,y-18,15,4,PEN,1.6,'#e3e8f0',.2)+P([(x-6,y-6),(x+2,y),(x-4,y+9)],GRY,1.2,.3)
def page1(full,bk):
    s=page_bg(1)
    s+=T(72,38,'중1 과학 · 힘 ①',15,GRY)+marker(70,80,width('힘의 표현',44),YL,17)+B(72,90,'힘의 표현',44)
    lab='시험 전 꺼내 보는 노트' if full else '내가 채우는 정리 노트'; lw=width(lab,17)
    s+=f'<g transform="rotate(-2 {420+lw/2} 45)"><rect x="405" y="30" width="{lw+30}" height="30" fill="#bfe8dc" opacity=".85"/>'+B(420,52,lab,17)+'</g>'
    s+=T(405,94,'이름',16)+P([(445,97),(610,96)],GRY,1.3)+qr(688,24,62)+T(719,108,'시뮬레이션',11.5,BLU,'middle')
    # 1 힘이란
    s+=head(72,142,'1','과학에서 말하는 힘')
    s+=T(96,184,'힘 : 물체의',19); x=96+width('힘 : 물체의 ',19)
    g,x=bk(x,184,'모양',19,80); s+=g+T(x+4,184,'이나',19); x+=4+width('이나 ',19)
    g,x=bk(x,184,'운동 상태',19,110); s+=g
    s+=T(96,220,'를 변하게 하는 원인',19)+T(96,262,'운동 상태 = 빠르기 + 운동 방향',19)+marker(96+width('운동 상태 = ',19),259,width('빠르기 + 운동 방향',19),SK,10)
    inner=B(490,166,'★ 주의!',19,RED)+T(490,198,'「응원이 힘이 됐어」는',16)+seg(490,228,[('과학의 힘이 ',PEN,None),('아니다.',RED,YL)],16)+T(490,256,'모양·운동 상태가 안 변함',14.5,GRY)
    s+=sticky(472,140,282,132,'#fff3a0',1.2,inner)
    # 2 무엇이 변할까
    s+=head(72,320,'2','힘을 받으면 무엇이 변할까?',PK)
    xs=[76,252,590,762]; ys=[336,372,438,504,570,636]
    s+=f'<rect x="76" y="336" width="686" height="36" fill="{PK}" opacity=".35"/>'
    for y in ys: s+=P([(74,y),(763,y+R.uniform(-1.2,1.2))],PEN,1.5,.6)
    for x in xs: s+=P([(x,334),(x+R.uniform(-1.2,1.2),638)],PEN,1.5,.6)
    s+=B(164,361,'그림',17,PEN,'middle')+B(421,361,'힘을 받은 뒤',17,PEN,'middle')+B(676,361,'변한 것',17,PEN,'middle')
    s+=can(164,406)
    s+=P([(118,450),(140,488)],PEN,3)+ball(152,488,9,'#fff')+ball(186,488,9,'#fff')+ball(232,488,9,'#fff')+P([(96,500),(245,499)],'#4d8f49',2.5)
    s+=ball(100,537,9,'#fff')+ball(148,537,9,'#fff')+ball(183,537,9,'#fff')+ball(206,537,9,'#fff')
    m=K.catmull([(203,516),(216,512),(229,521),(233,537),(228,551),(215,560),(204,556),(213,549),(216,537),(212,525),(203,516)],5)
    s+=P(m,'#8a4b12',1.9,.2,'#e8b97a')+P([(219,519),(224,531),(222,546)],'#8a4b12',1.1,.3)
    s+=ball(105,582,10)+ball(135,600,10)+ell(166,619,15,9,'#9a6a08',1.7,'#ffe9a8',.3,.2)+ball(198,600,10)+ball(228,582,10)+P([(148,631),(186,631)],'#c2410c',4)
    for y,a,b in [(402,'캔을 세게 쥐니','찌그러졌다'),(468,'골프공을 치니','빨라졌다'),(534,'야구공을 받으니','느려졌다'),(600,'배구공을 받아치니','찌그러지고 방향도 바뀜')]:
        s+=T(421,y,a,17,PEN,'middle')+T(421,y+26,b,17,PEN,'middle')
    for y,a in zip([412,478,544,610],['모양','운동 상태','운동 상태','둘 다']): s+=blank(bk,676,y,a,18,110)
    # 3 점 간격
    s+=head(72,686,'3','점 사이 간격 = 빠르기',MT)+T(96,718,'(같은 시간 간격으로 찍은 공의 위치)',14,GRY)
    rows=[('힘 없음',[0,48,96,144,192],None,'그대로'),('뒤에서 밀기',[0,22,56,112,192],None,'빨라진다'),('앞에서 막기',[0,80,136,170,192],None,'느려진다'),('옆에서 치기',[0,48,96,144,186],[0,0,0,-22,-44],'방향 변화')]
    for i,(lab,px,py,res) in enumerate(rows):
        y=764+i*76
        s+=B(150,y+6,lab,17,PEN,'middle')
        for k,a in enumerate(px): s+=ball(250+a,y+(py[k]+22 if py else 0),10)
        s+=arrow(478,y,520,y,PEN,1.8,7)
        if i==0: s+=T(628,y+7,'빠르기·방향 그대로',17,PEN,'middle')
        else: s+=blank(bk,628,y+6,res,19,130)
        if i<3: s+=P([(80,y+40),(760,y+39)],'#b9c9e3',1,.5)
    return s+foot(1)

def grid(x,y,nx,ny,c=26):
    s=''
    for k in range(nx+1): s+=P([(x+k*c,y),(x+k*c,y+ny*c)],'#b9c9e3',.9,.3)
    for k in range(ny+1): s+=P([(x,y+k*c),(x+nx*c,y+k*c)],'#b9c9e3',.9,.3)
    return s
def crate(x,full,fixed):
    s=P([(x,330+292),(x+300,330+291)],PEN,3)
    for k in range(17): s+=P([(x+10+k*17,634),(x+18+k*17,624)],GRY,1.2,.3)
    s+=rect(x+115,554,86,68,PEN,1.8,'#ffe9c4')
    if fixed:
        s+=arrow(x+164,588,x+250,588,RED)+T(x+262,578,'당기는 힘',14,RED,'middle')
        s+=arrow(x+154,622,x+68,622,BLU)+T(x+70,610,'마찰력',14,BLU,'middle')
        s+=arrow(x+170,622,x+170,550,GRN)+T(x+212,544,'떠받치는 힘',14,GRN,'middle')
        s+=arrow(x+148,588,x+148,660,GOLD)+T(x+122,662,'중력',14,GOLD,'middle')
        s+=dot(x+164,588)+dot(x+148,588)+dot(x+170,622)+dot(x+154,622)
    else:
        s+=arrow(x+201,588,x+282,588,RED)+T(x+250,576,'당기는 힘',14,RED,'middle')
        s+=arrow(x+86,602,x+54,602,BLU)+T(x+60,590,'마찰력',14,BLU,'middle')
        s+=arrow(x+184,566,x+184,508,GRN)+T(x+232,520,'떠받치는 힘',14,GRN,'middle')
        s+=arrow(x+134,580,x+134,660,GOLD)+T(x+110,662,'중력',14,GOLD,'middle')
    return s
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','힘은 화살표로 그려요',SK)
    s+=ell(180,150,30,30,PEN,2,'#e3e8f0')+arrow(180,150,470,150,RED,4,13)+dot(180,150,5)
    s+=P([(180,116),(180,104),(470,104),(470,116)],GRY,1.4)+blank(bk,325,92,'힘의 크기',18,120)+T(325,126,'화살표의 길이',15,GRY,'middle')
    s+=P([(177,158),(150,196)],GRY,1.2)+blank(bk,140,222,'작용점',18,100)+T(140,246,'시작점',15,GRY,'middle')
    s+=P([(478,158),(510,190)],GRY,1.2)+blank(bk,536,218,'힘의 방향',18,110)+T(536,242,'가리키는 쪽',15,GRY,'middle')
    inner=B(612,108,'단위',18,BLU)+seg(612,140,[('N ',RED,YL),('(뉴턴)',PEN,None)],19)+T(612,170,'1칸 = 1 N 처럼',14)+T(612,192,'눈금을 정해 그림',14)
    s+=sticky(598,82,162,124,'#d8ecff',1.6,inner)
    # 5 그리기
    s+=head(72,292,'5','직접 그려 보기',MT)
    for x,lab,px,py,dx,dy in [(96,'오른쪽으로 5 N',122,410,130,0),(460,'위쪽으로 3 N',564,436,0,-78)]:
        s+=B(x+104,328,lab,17,PEN,'middle')+grid(x,332,8,5)
        px=x+26 if dx else x+104; py=332+78 if dx else 332+104
        if full: s+=arrow(px,py,px+dx,py+dy,RED,3,11)
        s+=ell(px,py,9,9,PEN,1.5,'none',.2)+dot(px,py)
    # 6 고치기
    s+=head(72,502,'6','이상한 곳을 고쳐라',PK)
    s+=crate(76,full,False)
    if full: s+=crate(442,full,True)+B(590,500,'바르게',17,RED,'middle')+T(422,700,'중심·접촉면에서 시작! 일정한 빠르기면 마주 보는 힘의 길이는 같게',16,RED,'middle')
    else:
        s+=P([(442,622),(742,621)],PEN,3)+rect(557,554,86,68,PEN,1.8,'#ffe9c4')+dot(600,588)+B(590,500,'바르게 다시 그리기',17,BLU,'middle')
        s+=T(422,700,'✎ 일정한 빠르기로 끌려가는 상자! 시작점과 길이를 살펴봐',15,BLU,'middle')
    if full:
        s+=head(72,742,'7','서술형 한 방')+box(74,756,688,112)
        s+=T(90,788,'Q. 축구공을 차면 나타나는 변화 두 가지는?',17)
        s+=seg(90,822,[('A. 공이 찌그러져 ',RED,None),('모양',RED,YL),('이 변하고, 빠르기와 방향이 바뀌어',RED,None)],17)
        s+=seg(120,852,[('운동 상태',RED,YL),('가 변한다.',RED,None)],17)
        s+=head(72,916,'8','시험 직전 4줄 ★')+box(74,930,688,140,fill='#fff8cc')
        for i,t in enumerate(['✔ 힘 = 모양이나 운동 상태를 변하게 하는 원인','✔ 화살표 : 시작점 = 작용점, 방향 = 힘의 방향, 길이 = 크기','✔ 크기가 같아도 작용점·방향이 다르면 효과가 다르다','✔ 단위는 N (뉴턴)']):
            s+=T(92,962+i*31,t,17)
    else:
        s+=head(72,742,'7','O, X로 확인',YL)+box(74,756,688,104)
        for i,t in enumerate(['1) 힘이 작용하면 모양만 변한다.','2) 방향만 바뀌어도 힘이 작용한 것이다.','3) 힘은 크기만 알면 나타낼 수 있다.']):
            y=786+i*30; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        s+=head(72,898,'8','서술 : 축구공을 차면?')+box(74,910,688,72)
        for y in (940,968): s+=P([(90,y),(746,y+R.uniform(-1,1))],GRY,1.1)
        ans=['정답 (다 풀고 보기)','빈칸 ① 모양 ② 운동 상태 · 표 ③ 모양 ④ 운동 상태 ⑤ 운동 상태 ⑥ 둘 다','⑦ 빨라진다 ⑧ 느려진다 ⑨ 방향 변화 ⑩ 힘의 크기 ⑪ 작용점 ⑫ 힘의 방향','O, X : X, O, X','서술 예 : 공이 찌그러져 모양이 변하고, 빠르기와 방향이 바뀐다.']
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
            (O/f'f1-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f1-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f1-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f1-{name}.pdf'),format='A4',print_background=True)
        b.close()

"""힘 8차시 「힘의 평형 관계」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson8.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def blank(bk,cx,y,ans,sz=18,mw=90):
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def title(full,bk,s):
    s+=T(72,38,'중1 과학 · 힘 ⑧',15,GRY)+marker(70,80,width('힘의 평형 관계',38),YL,16)+B(72,90,'힘의 평형 관계',38)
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
def coil(x,y1,y2,n=7,r=9):
    """둥근 코일 용수철 (3차시와 같은 모양)"""
    import math
    pts=[(x,y1)]; m=y2-y1-12; k=n*24
    for i in range(k+1):
        a=2*math.pi*i/24; pts.append((x+r*math.sin(a),y1+6+m*i/k+m/n*.24*(1-math.cos(a))))
    pts.append((x,y2))
    return P(pts,PEN,1.5,.1)
def forces(full):
    s=''
    for i,(lab,name) in enumerate([('(가) 책상 위에 놓인 책','떠받치는 힘'),('(나) 물에 떠 있는 오리 인형','부력'),('(다) 용수철에 매달려 멈춘 추','탄성력'),('(라) 당겨도 안 움직이는 상자','마찰력')]):
        x=74+(i%2)*346; y=306+(i//2)*190; cx=x+160
        F=lambda x1,y1,x2,y2: arrow(x1,y1,x2,y2,RED,3,10) if full else ''
        G=lambda x1,y1,x2,y2: arrow(x1,y1,x2,y2,GR,3,10)
        s+=box(x,y,342,180)+B(x+12,y+25,lab,16,BLU)
        if i==0: s+=rect(cx-90,y+94,180,8,PEN,1.6,'#e0b47a')+P([(cx-74,y+102),(cx-74,y+142)],PEN,2.4,.3)+P([(cx+74,y+102),(cx+74,y+142)],PEN,2.4,.3)+rect(cx-40,y+74,80,20,PEN,1.6,'#bcd6ff')+G(cx,y+84,cx,y+134)+F(cx,y+94,cx,y+44)+dot(cx,y+84)+dot(cx,y+94)+T(cx+10,y+134,'중력',14,GR)
        if i==1:
            s+=f'<rect x="{cx-100}" y="{y+96}" width="200" height="46" fill="#dbeafe"/>'+P([(cx-100,y+96),(cx+100,y+96)],BLU,1.6,.5)
            s+=ell(cx,y+92,42,20,PEN,1.6,'#ffe66b',.4)+ell(cx+34,y+67,13,13,PEN,1.6,'#ffe66b',.4)+P([(cx+46,y+65),(cx+60,y+69),(cx+46,y+73),(cx+46,y+65)],PEN,1.4,.2,'#ffb45e')+f'<circle cx="{cx+38}" cy="{y+64}" r="2" fill="#111"/>'
            s+=G(cx,y+90,cx,y+138)+F(cx,y+104,cx,y+56)+dot(cx,y+90)+dot(cx,y+104)+T(cx+10,y+136,'중력',14,GR)
        if i==2: s+=P([(cx-55,y+38),(cx+55,y+38)],PEN,4,.3)+coil(cx,y+38,y+88)+rect(cx-19,y+88,38,28,PEN,1.6,'#d5dbe4')+G(cx,y+102,cx,y+150)+F(cx,y+88,cx,y+40)+dot(cx,y+102)+dot(cx,y+88)+T(cx+10,y+150,'중력',14,GR)
        if i==3:
            s+=P([(x+24,y+120),(x+318,y+120)],PEN,2.2,.5)+''.join(P([(q,y+129),(q+8,y+121)],GRY,1,.2) for q in range(x+32,x+306,20))+rect(cx-34,y+74,68,46,PEN,1.6,'#ffe9c4')
            s+=G(cx,y+97,cx+78,y+97)+F(cx,y+97,cx-78,y+97)+dot(cx,y+97)+T(cx+62,y+86,'당기는 힘',14,GR,'middle')
        if full: s+=T(cx+(62 if i==3 else 14),y+{0:56,1:52,2:62,3:148}[i],name,15,RED,'start' if i!=3 else 'end') if i!=3 else T(cx-62,y+86,name,15,RED,'middle')
        s+=T(x+12,y+170,'평형이 되는 힘 : '+(name if full else '(                )'),15,RED if full else PEN)
    return s
def page1(full,bk):
    s=title(full,bk,page_bg(1))
    s+=head(72,142,'1','두 힘의 평형 조건')
    s+=line(bk,96,184,['한 물체에 작용하는 두 힘의 ',['크기',80],' 가 같고'],18)
    s+=line(bk,96,220,['방향이 ',['반대',80],' 이며, 한 ',['직선',80],' 위에 있다.'],18)
    s+=line(bk,96,256,['이때 알짜힘은 ',['0',60],' 이다.'],18)
    s+=head(72,292,'2','●에서 평형이 되는 힘을 그려 봐',PK)+forces(full)
    s+=head(72,716,'3','평형이면 운동 상태는?',SK)
    s+=line(bk,96,758,['정지해 있던 물체는 계속 ',['정지',80],' 해 있다.'],18)
    s+=line(bk,96,794,['움직이던 물체는 ',['같은 빠르기',120],' 로 곧게 움직인다.'],18)
    for k,(lab,xs) in enumerate([('정지',[0]),('운동',[0,70,140,210,280,350])]):
        y=834+k*40; s+=T(96,y+6,lab,16)+P([(160,y+10),(540,y+10)],GRY,1.2,.4)+''.join(ell(172+q,y,7,7,PEN,1.4,'#ffb45e',.15) for q in xs)+T(560,y+6,'같은 시간 간격' if k else '제자리',13,GRY)
    if full: s+=sticky(96,918,620,92,'#fff3a0',-.8,T(122,954,'★ 가만히 있다고 힘이 없는 것은 아니다!',19)+T(122,988,'힘들이 평형을 이루어 알짜힘이 0인 것이다.',17,GRY))
    else: s+=sticky(96,918,620,108,'#fff3a0',-.8,T(122,952,'★ 가만히 있는 물체에는 힘이 작용하지 않을까? 까닭은?',18)+P([(122,982),(690,981)],GRY,1.1)+P([(122,1010),(690,1009)],GRY,1.1))
    return s+foot(1)
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','헬륨 풍선 + 물을 넣은 스포이트',MT)+T(96,88,'풍선의 크기는 같고, 물의 양만 다르다.',14,GRY)
    for i,(lab,w,a,rel) in enumerate([('물이 적을 때',4,'올라간다','부력 > 중력'),('물이 알맞을 때',14,'가만히 떠 있다','부력 = 중력'),('물이 많을 때',27,'내려온다','부력 < 중력')]):
        x=74+i*232; cx=x+112
        s+=box(x,100,224,200)+B(cx,124,lab,16,BLU,'middle')+ell(cx,166,27,31,PEN,1.6,'#ffc9c9',.4)+P([(cx,197),(cx,216)],PEN,1.2,.2)
        s+=f'<rect x="{cx-7}" y="{248-w}" width="14" height="{w}" fill="#8ec5ff"/>'+rect(cx-8,216,16,34,PEN,1.4)
        if full: s+=T(cx,272,a,16,RED,'middle')+T(cx,293,rel,15,RED,'middle')
        else: s+=T(cx,272,'(               )',15,PEN,'middle')+T(cx,293,'부력 (      ) 중력',15,PEN,'middle')
    s+=head(72,338,'5','힘 단원 한눈에',YL)
    s+=line(bk,96,380,['중력은 ',['지구 중심',100],' 쪽으로 작용한다.'],18)
    s+=line(bk,96,418,['탄성력은 늘어난 길이에 ',['비례',80],' 한다. (탄성 한계 안)'],18)
    s+=line(bk,96,456,['마찰력은 운동하려는 방향과 ',['반대',80],' 로 작용한다.'],18)
    s+=line(bk,96,494,['부력은 ',['위',60],' 쪽으로 작용한다.'],18)
    s+=head(72,540,'6','서술형 한 방',PK)+box(74,554,688,126)
    s+=T(90,584,'Q. 천장에 실로 매달린 화분이 가만히 있는 까닭은?',17)
    if full: s+=T(90,620,'A. 아래로 중력, 위로 실이 당기는 힘이 작용한다.',17,RED)+T(120,652,'두 힘의 크기가 같고 방향이 반대여서 평형이다.',17,RED)
    else: s+=P([(90,626),(744,625)],GRY,1.1)+P([(90,660),(744,659)],GRY,1.1)
    if full:
        s+=head(72,724,'7','시험 직전 4줄 ★')+box(74,738,688,126,fill='#fff8cc')
        for i,t in enumerate(['✔ 평형 : 크기 같고, 방향 반대, 한 직선 위 (한 물체)','✔ 평형이면 알짜힘 0, 운동 상태가 변하지 않는다','✔ 책의 중력과 평형 : 책상이 책을 떠받치는 힘','✔ 일정한 속력으로 끌 때 : 당기는 힘 = 마찰력']):
            s+=T(92,766+i*29,t,17)
    else:
        s+=head(72,724,'7','O, X로 확인',SK)+box(74,738,688,122)
        for i,t in enumerate(['1) 정지해 있는 물체에는 힘이 작용하지 않는다.','2) 가만히 떠 있는 풍선의 부력과 중력은 크기가 같다.','3) 두 힘이 서로 다른 물체에 작용해도 평형이 될 수 있다.','4) 평형이면 움직이던 물체도 곧 멈춘다.']):
            y=766+i*27; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        ans=['정답 (다 풀고 보기)','빈칸 ① 크기 ② 반대 ③ 직선 ④ 0 ⑤ 정지 ⑥ 같은 빠르기','⑦ 지구 중심 ⑧ 비례 ⑨ 반대 ⑩ 위   ·   O, X : X, O, X, X','힘 : (가) 떠받치는 힘 (나) 부력 (다) 탄성력 (라) 마찰력','풍선 : 올라감(부력 > 중력), 떠 있음(=), 내려옴(<)','화분 : 중력과 실이 당기는 힘이 평형']
        g=''.join(T(90,930+i*20,t,13,'#4a556e') for i,t in enumerate(ans))
        s+=f'<g transform="rotate(180 418 985)">{g}</g>'+P([(74,905),(762,905)],GRY,1.2,1)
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
            (O/f'f8-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f8-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f8-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f8-{name}.pdf'),format='A4',print_background=True)
        b.close()

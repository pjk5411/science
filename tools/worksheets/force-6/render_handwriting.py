"""힘 6차시 「부력」 손글씨 노트 (완성본·빈칸용, 2쪽). 펜 도구는 3차시 것을 그대로 씀"""
import sys, io, base64, random, segno
from pathlib import Path
H=Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-3'))
import render_handwriting as K
from render_handwriting import P,ell,hatch,rect,marker,arrow,T,B,seg,head,sticky,page_bg,foot,Blanks,box,W,width,pen,R,PEN,BLU,RED,GRY,YL,MT,PK,SK
GRN='#1f7a44'; GOLD='#9a6a08'
def qr(x,y,sz):
    q=segno.make('https://pjk5411.github.io/science/g1/force/lesson6.html?s=1&solo=1',error='m'); b=io.BytesIO()
    q.save(b,kind='svg',xmldecl=False,border=0,dark=PEN,scale=1)
    return f'<image href="data:image/svg+xml;base64,{base64.b64encode(b.getvalue()).decode()}" x="{x}" y="{y}" width="{sz}" height="{sz}"/>'+rect(x-6,y-6,sz+12,sz+12,PEN,1.5)
def dot(x,y,r=3.5): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#111"/>'
def blank(bk,cx,y,ans,sz=18,mw=90):
    w=width(ans,sz) if bk.full else max(mw,width(ans,sz)+34)
    g,_=bk(cx-w/2,y,ans,sz,mw); return g
def title(full,bk,s):
    s+=T(72,38,'중1 과학 · 힘 ⑥',15,GRY)+marker(70,80,width('부력',44),YL,17)+B(72,90,'부력',44)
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
def water(x,y,w,h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#dcebfd"/>'+P([(x,y),(x+w,y)],BLU,1.8,.5)
def forces(full):
    s=''
    for i,(lab,rel) in enumerate([('(가) 가만히 떠 있는 나무','='),('(나) 가라앉고 있는 돌','<'),('(다) 떠오르는 중인 공','>'),('(라) 하늘에 떠 있는 비행선','=')]):
        x=74+(i%2)*346; y=318+(i//2)*186
        cx=x+171; gx=bx=cx
        def G(yy,n): return arrow(gx,yy,gx,yy+n,GR,2.8,10)+T(gx-10,yy+n-2,'중력',15,GR,'end')+dot(gx,yy)
        def Bu(yy,n): return (arrow(bx,yy,bx,yy-n,RED,3,10) if full else '')+dot(bx,yy)
        s+=box(x,y,342,176)+B(x+12,y+26,lab,16,BLU)
        if i==0: s+=water(x+30,y+76,282,68)+rect(cx-40,y+56,80,48,PEN,1.7,'#ffe0ae')+G(y+80,40)+Bu(y+90,40)
        if i==1: s+=water(x+30,y+40,282,104)+P([(cx-30,y+96),(cx-20,y+70),(cx+8,y+64),(cx+34,y+78),(cx+36,y+100),(cx+10,y+112),(cx-24,y+108),(cx-30,y+96)],PEN,1.7,.3,'#cfd6e0')+G(y+88,48)+Bu(y+88,26)
        if i==2: s+=water(x+30,y+40,282,104)+ell(cx,y+92,30,30,PEN,1.7,'#ffd0a0',.3)+arrow(gx,y+92,gx,y+116,GR,2.8,10)+dot(gx,y+92)+T(gx,y+139,'중력',15,GR,'middle')+Bu(y+92,48)
        if i==3: s+=ell(cx,y+82,74,29,PEN,1.7,'#eef2f8',.3)+P([(cx+72,y+82),(cx+96,y+62),(cx+96,y+102),(cx+72,y+82)],PEN,1.7,.3,'#dde3ee')+rect(cx-18,y+110,36,9,PEN,1.4,'#cfd6e0')+arrow(gx,y+82,gx,y+128,GR,2.8,10)+dot(gx,y+82)+T(cx-24,y+128,'중력',15,GR,'end')+Bu(y+82,46)
        s+=T(cx,y+166,'부력 '+(rel if full else '(      )')+' 중력',18,RED if full else PEN,'middle')
    return s
def tube(x,y,full): return ell(x,y,38,21,PEN,2,'#ffc9c9',.3)+ell(x,y-2,15,8,PEN,1.7,'#fffefa',.3)+hatch(f'<ellipse cx="{x-24}" cy="{y}" rx="10" ry="14"/>',(x-34,y-14,x-14,y+14),'#e2454f',5)
def balloon(x,y,full): return ell(x,y-8,20,24,PEN,1.8,'#d9ecff',.3)+P([(x-4,y+18),(x,y+16),(x+4,y+18),(x-4,y+18)],PEN,1.5,.2)+P([(x,y+18),(x-5,y+25),(x+3,y+31),(x-2,y+37)],GRY,1.3,.3)
def boat(x,y,full): return P([(x-52,y),(x+52,y),(x+36,y+22),(x-38,y+22),(x-52,y)],PEN,1.8,.3,'#e3e8f0')+rect(x-26,y-15,22,15,PEN,1.5,'#ffe9c4')+rect(x+2,y-24,14,24,PEN,1.5,'#ffc9c9')+P([(x-66,y+12),(x-44,y+9),(x-30,y+14)],BLU,1.8,.4)+P([(x+32,y+14),(x+48,y+9),(x+66,y+12)],BLU,1.8,.4)
def page1(full,bk):
    s=title(full,bk,page_bg(1))
    s+=head(72,142,'1','부력이란?')
    s+=T(96,184,'액체나 기체가 그 속에 있는 물체를',19)
    s+=line(bk,96,222,[['위',60],' 로 밀어 올리는 힘'])
    s+=line(bk,96,260,['방향 : 중력과 ',['반대',70],' 방향'])
    s+=head(72,300,'2','●에서 부력 화살표!',PK)+forces(full)
    s+=head(72,718,'3','생활 속 부력',SK)
    for i,(k,a,b) in enumerate([('물놀이 튜브','물의 부력','튜브가 물에 뜬다'),('헬륨 풍선','공기의 부력','위로 올라간다'),('화물선','물의 부력','무거워도 뜬다')]):
        x=74+i*232; s+=box(x,736,224,160)+B(x+112,762,k,18,PEN,'middle')+(tube,balloon,boat)[i](x+112,806,full)
        if full: s+=T(x+112,862,a,17,RED,'middle')+T(x+112,888,b,16,RED,'middle')
        else:
            s+=T(x+112,862,'( 물 · 공기 )의 부력',15,BLU,'middle')+P([(x+14,886),(x+210,886)],GRY,1.1)
    if full: s+=sticky(96,918,620,92,'#fff3a0',-.8,T(122,954,'★ 가라앉는 물체도 부력을 받는다!',19)+T(122,988,'부력보다 중력이 커서 가라앉는 것이다.',17,GRY))
    else:
        s+=sticky(96,918,620,108,'#fff3a0',-.8,T(122,952,'★ 가라앉는 돌에도 부력이 있을까? 까닭은?',18)+P([(122,982),(690,981)],GRY,1.1)+P([(122,1010),(690,1009)],GRY,1.1))
    return s+foot(1)
def page2(full,bk):
    s=page_bg(2)
    s+=head(72,58,'4','물속에서 부력 재기',MT)+T(350,58,'(원기둥 추, 값은 예시)',14,GRY)
    for i,(lab,drop,L,val) in enumerate([('(가) 잠기기 전',0,62,'5.10'),('(나) 절반',57,58,'4.80'),('(다) 전부',95,54,'4.50'),('(라) 더 깊이',121,54,None)]):
        x=160+i*168; wy=240
        s+=water(x-58,wy,116,100)
        s+=P([(x-58,210),(x-58,340),(x+58,340),(x+58,210)],PEN,1.8,.4)
        top=80+drop; end=top+L
        s+=P([(x-22,top-5),(x+22,top-5)],PEN,3.4)+spring(x,top-3,x,end,7,11)
        by=end+17
        s+=P([(x,end),(x,by)],PEN,1.4,.2)+rect(x-21,by,42,56,PEN,1.8,'#e3e8f0')
        s+=T(x,364,lab,16,PEN,'middle')
        s+=T(x,392,(val+' N') if val else ('4.50 N' if full else '(      ) N'),18,RED if (full and not val) else BLU,'middle')
    ys=[410,446,482]; xs=[96,330,468,606,744]
    for y in ys: s+=P([(96,y),(744,y)],PEN,1.3,.5)
    for x in xs: s+=P([(x,410),(x,482)],PEN,1.3,.5)
    s+=T(213,435,'저울의 눈금 (N)',16,PEN,'middle')+''.join(T(399+i*138,435,v,17,PEN,'middle') for i,v in enumerate(['5.10','4.80','4.50']))
    s+=T(213,471,'부력의 크기 (N)',16,PEN,'middle')+T(399,471,'0',17,PEN,'middle')
    for i,v in enumerate(['0.30','0.60']): s+=blank(bk,537+i*138,471,v,17,80)
    s+=line(bk,96,524,['부력의 크기 = 공기 중 무게 - ',['물속',80],' 에서의 무게'])
    s+=line(bk,96,562,['물에 잠긴 부피가 ',['클수록',90],' 부력이 크다.'])
    s+=head(72,608,'5','쇠로 만든 배는 왜 뜰까?',YL)+box(74,622,688,150)
    s+=water(104,664,260,60)+rect(208,698,46,26,PEN,1.8,'#8b95a5')+T(234,652,'쇠 덩어리',16,PEN,'middle')
    s+=water(470,664,260,60)+P([(520,646),(680,646),(652,690),(548,690),(520,646)],PEN,5,.3)+T(600,638,'같은 무게의 쇠로 만든 배',15,PEN,'middle')
    if full: s+=T(418,756,'배는 잠기는 부피가 커서 부력이 중력만큼 커진다.',17,RED,'middle')
    else: s+=T(96,756,'✎ 까닭 :',15,BLU)+P([(166,760),(740,759)],GRY,1.1)
    if full:
        s+=head(72,816,'6','서술형 한 방',PK)+box(74,830,688,108)
        s+=T(90,860,'Q. 화물선에 짐을 실으면 부력은?',17)+T(90,892,'A. 더 깊이 가라앉아 잠긴 부피가 커지므로',17,RED)+T(120,922,'부력이 커진다.',17,RED)
        s+=head(72,972,'7','시험 직전 3줄 ★')+box(74,986,688,92,fill='#fff8cc')
        for i,t in enumerate(['✔ 방향 : 중력과 반대 (위쪽)','✔ 크기 = 공기 중 무게 - 물속 무게','✔ 잠긴 부피가 클수록 크다 (다 잠기면 더 깊어도 그대로)']):
            s+=T(92,1012+i*28,t,17)
    else:
        s+=head(72,816,'6','O, X로 확인',PK)+box(74,830,688,122)
        for i,t in enumerate(['1) 가라앉은 물체에는 부력이 없다.','2) 부력은 액체에서만 작용한다.','3) 완전히 잠긴 추를 더 내려도 부력은 같다.','4) 눈금이 줄어드는 것은 중력이 작아져서이다.']):
            y=858+i*27; s+=T(90,y,t,17)+B(660,y,'O',18,BLU)+B(710,y,'X',18,RED)
        ans=['정답 (다 풀고 보기)','빈칸 ① 위 ② 반대 ③ 0.30 ④ 0.60 ⑤ 물속 ⑥ 클수록 · (라) 4.50 N','부력과 중력 : (가) =, (나) <, (다) >, (라) =   ·   O, X : X, X, O, X','생활 속 : 튜브(물), 헬륨 풍선(공기), 화물선(물)','배 : 잠기는 부피가 커서 부력이 커지기 때문']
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
            (O/f'f6-{name}.html').write_text(render(full))
            g=b.new_page(viewport={'width':794,'height':1123}); g.goto((O/f'f6-{name}.html').as_uri()); g.wait_for_timeout(700)
            for i,e in enumerate(g.query_selector_all('body>svg')): e.screenshot(path=str(O/f'f6-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f6-{name}.pdf'),format='A4',print_background=True)
        b.close()

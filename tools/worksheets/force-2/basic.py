"""힘 2차시 「힘의 평형」 A4 기본형 — 학생용·교사용(2쪽 같은 배치)"""
import sys, io, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-1'))
from basic import css,SEAL,arrow,T,dot,svg,bl,sec,why,RED,BLUE,INK
css+='.bl b{line-height:1.25!important}.opt4{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.opt4 .card{padding:6px 9px}.opt4 svg{width:100%;display:block}.ans-line{font-size:12.5px;font-weight:700}.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.tri svg{width:100%;display:block}'
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson2.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
U=15  # 1 N = 15 px
def crate(x,y,w=54,h=36): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="#fde7c0" stroke="#92400e" stroke-width="1.6"/>'
def pull(cx,cy,forces):
    """상자에 작용하는 힘: (크기 N, 오른쪽이면 +1, 세로 위치, 색)"""
    s=crate(cx-27,cy-24,54,48)
    for n,d,dy,c in forces:
        x1=cx+d*27; x2=x1+d*n*U; y=cy+dy
        s+=arrow(x1,y,x2,y,c,3.2)+dot(x1,y)+T((x1+x2)/2,y-6,f'{n} N',11,c,w=800)
    return s
PUR='#7c3aed'
def cases(ans):
    data=[('A',[(5,1,-10,RED),(3,1,12,PUR)],'8','오른쪽','5 + 3'),('B',[(5,1,0,RED),(3,-1,0,PUR)],'2','오른쪽','5 − 3'),
          ('C',[(4,1,0,RED),(4,-1,0,PUR)],'0','없음','4 − 4'),('D',[(2,1,0,RED),(6,-1,0,PUR)],'4','왼쪽','6 − 2')]
    out=''
    for k,f,n,d,calc in data:
        a=f'알짜힘 ( <b class="r">{n}</b> ) N,　방향 ( <b class="r">{d}</b> ) <span class="r" style="font-size:11px">{calc}</span>' if ans else '알짜힘 (　　　) N,　방향 (　　　　)'
        out+=f'<div class="card"><h4>{k}</h4>{svg(240,76,pull(120,42,f))}<p class="ans-line">{a}</p></div>'
    return f'<div class="opt4">{out}</div>'
def grid(x0,y0,nx,ny,c=20):
    return ''.join(f'<path d="M{x0+i*c} {y0}v{ny*c}" stroke="#dbe3ef"/>' for i in range(nx+1))+''.join(f'<path d="M{x0} {y0+j*c}h{nx*c}" stroke="#dbe3ef"/>' for j in range(ny+1))
def draw(ans):
    s=''
    for k,(lab,fs,res,word) in enumerate([('(1) 오른쪽 4 N + 오른쪽 2 N',[4,2],6,'오른쪽 6 N'),('(2) 오른쪽 6 N + 왼쪽 2 N',[6,-2],4,'오른쪽 4 N')]):
        x=10+k*260; s+=T(x+120,12,lab,12)+grid(x,20,12,5,20)
        px=x+60
        for i,(f,c) in enumerate(zip(fs,[RED,PUR])):
            y=40+i*30; s+=arrow(px,y,px+f*20,y,c,3)+dot(px,y)
        s+=T(x+4,104,'알짜힘',10.5,BLUE,'start',800)+dot(px,100)
        if ans: s+=arrow(px,100,px+res*20,100,BLUE,4)+T(px+res*10,117,word,11.5,RED,w=800)
    return svg(530,124,s)
def trio(ans):
    def fig(kind):
        s=crate(80,26,60,50)
        if kind==0: s+=arrow(80,51,34,51,PUR,3)+arrow(140,51,186,51,RED,3)+dot(80,51)+dot(140,51)
        if kind==1: s+=arrow(80,36,34,36,PUR,3)+arrow(140,66,186,66,RED,3)+dot(80,36)+dot(140,66)
        if kind==2: s+=arrow(80,51,52,51,PUR,3)+arrow(140,51,200,51,RED,3)+dot(80,51)+dot(140,51)
        return svg(220,116,s)
    out=''
    for i,(k,a,w) in enumerate([('(가)','평형 ○','크기 같고, 방향 반대, 한 직선 위'),('(나)','평형 ×','한 직선 위에 있지 않아 상자가 돌아요'),('(다)','평형 ×','두 힘의 크기가 달라요')]):
        t=f'<p class="ans-line r">{a}<br><span style="font-size:11px">{w}</span></p>' if ans else '<p class="ans-line">평형 ( ○ , × )<br>&nbsp;</p>'
        out+=f'<div class="card"><h4>{k}</h4>{fig(i)}{t}</div>'
    return f'<div class="tri">{out}</div>'
def state(ans):
    s=''
    for k,(lab,res) in enumerate([('정지해 있던 상자','계속 정지'),('오른쪽으로 가던 상자','같은 빠르기로 오른쪽')]):
        x=10+k*270; bx=x+(103 if k==0 or not ans else 180); s+=T(x+120,13,lab+' + 평형인 두 힘',11.5)
        if k==1 and ans:
            for i,a in enumerate([10,55,100]): s+=f'<g opacity="{.28+i*.2}">{crate(x+a,44,34,32)}</g>'
        s+=crate(bx,44,34,32)+arrow(bx,60,bx-34,60,PUR,3)+arrow(bx+34,60,bx+68 if bx+68<x+250 else bx+62,60,RED,3)+dot(bx,60)+dot(bx+34,60)
        if k==1: s+=arrow(x+92,32,x+148,32,'#64748b',2)+T(x+88,36,'움직이던 방향',10,'#64748b','end')
        s+=f'<path d="M{x} 77h250" stroke="#475569" stroke-width="2"/><rect x="{x+10}" y="90" width="220" height="30" rx="5" fill="#fff" stroke="#93c5fd"/>'
        if ans: s+=T(x+120,110,res,12,RED,w=800)
    return svg(540,124,s)
def ox(ans):
    items=[('같은 방향으로 작용하는 두 힘의 알짜힘은 두 힘 각각보다 크다.','O','방향은 두 힘의 방향'),('반대 방향으로 작용하는 두 힘의 알짜힘은 작은 힘의 방향을 향한다.','X','큰 힘의 방향'),('힘의 평형을 이룬 물체는 항상 정지해 있다.','X','움직이던 물체는 계속 운동'),('두 힘의 크기만 같으면 방향이나 위치에 관계없이 평형이다.','X','방향 반대, 한 직선 위여야 해요')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
def fill(ans,v): return f'<b class="r">{v}</b>' if ans else '　　　'
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f'''<section class="page"><header><div><div class="tag">중1 과학 · 힘 2 · {tag}</div><h1>힘의 평형</h1>
<p>① 나란하게 작용하는 두 힘의 알짜힘을 구할 수 있다.<br>② 힘의 평형 조건을 설명할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','상자를 당기면? — 알짜힘 구하기','')}{cases(ans)}
{sec('3','알짜힘','')}
<div class="card" style="line-height:2.4"><b>알짜힘</b> : 한 물체에 작용하는 여러 힘과 같은 효과를 내는 하나의 힘<br>
같은 방향 : 두 힘을 {bl('①','더한',ans)} 값, 방향은 두 힘의 방향<br>
반대 방향 : 두 힘의 크기를 {bl('②','뺀',ans)} 값, 방향은 {bl('③','큰 힘',ans)} 의 방향</div>
{sec('4','알짜힘을 화살표로 그리기','●에서 시작 · 1칸 = 1 N')}<div class="card fig">{draw(ans)}</div>{foot(1)}</section>'''
    p2=f'''<section class="page"><div class="top">힘의 평형 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','힘의 평형','')}
<div class="card" style="line-height:2.4"><b>힘의 평형</b> : 알짜힘이 {bl('④','0',ans)} 이 되어 힘이 작용하지 않는 것과 같은 상태<br>
두 힘의 평형 조건 : 크기가 {bl('⑤','같고',ans)} , 방향이 {bl('⑥','반대',ans)} 이며, {bl('⑦','한 직선',ans)} 위에 작용</div>
{sec('6','평형일까?','상자에 두 힘이 작용해요')}{trio(ans)}
{sec('7','두 힘이 평형이면 운동은?','네모에 쓰기')}<div class="card fig">{state(ans)}</div>
{sec('8','확인 문제','')}
<div class="card"><h4 class="q">세 힘이 평형을 이룬다. 왼쪽으로 5 N, 오른쪽으로 3 N과 (가)가 작용할 때 (가)의 크기와 방향은?</h4><p class="ans-line">(가) = ( {fill(ans,"2")} ) N,　방향 ( {fill(ans,"오른쪽")} )</p>{'<p class="why r">평형이므로 3 N + (가) = 5 N</p>' if ans else ''}</div>
<div class="card"><h4>서술　정지해 있는 상자를 양쪽에서 5 N씩 잡아당겼다. 상자는 어떻게 될지 까닭과 함께 쓰시오.</h4>{ln(3,ans,"계속 정지해 있다. 두 힘이 크기가 같고 방향이 반대이며 한 직선 위에 있어 평형(알짜힘 0)이기 때문이다.")}</div>
<div class="card"><h4>도전　“운동하던 물체에 작용하는 알짜힘이 0이 되면 물체는 멈춘다.” 바르게 고쳐 쓰시오.</h4>{ln(3,ans,"멈추지 않는다. 알짜힘이 0이면 운동 상태가 변하지 않아 같은 빠르기로, 같은 방향으로 계속 운동한다.")}</div>
{sec('9','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 두 힘의 알짜힘의 크기와 방향을 구할 수 있다.</p><p>□ 두 힘이 평형을 이루는 조건 세 가지를 말할 수 있다.</p></div>
{foot(2)}</section>'''
    return p1+p2
def build(n,css,page):
    from playwright.sync_api import sync_playwright
    O=H.parent/'out'
    with sync_playwright() as p:
        b=p.chromium.launch(); g=b.new_page(viewport={'width':820,'height':1150},device_scale_factor=1.5)
        for ans,name in [(0,'basic'),(1,'basic-teacher')]:
            (O/f'f{n}-{name}.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{page(ans)}')
            g.goto((O/f'f{n}-{name}.html').as_uri()); g.wait_for_timeout(900)
            print(name,g.evaluate("""[...document.querySelectorAll('.page')].map(p=>{const f=p.querySelector('footer').getBoundingClientRect(),q=p.querySelector('footer').previousElementSibling.getBoundingClientRect();return [p.scrollHeight-p.clientHeight,Math.round(f.top-q.bottom)]})"""))
            for i,e in enumerate(g.query_selector_all('.page')): e.screenshot(path=str(O/f'f{n}-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f{n}-{name}.pdf'),prefer_css_page_size=True,print_background=True)
        b.close()
if __name__=='__main__': build(2,css,page)

"""힘 7차시 「힘과 운동」 A4 기본형 — 학생용·교사용(2쪽 같은 배치)"""
import sys, io, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-1'))
from basic import css,SEAL,arrow,T,dot,svg,bl,sec,why,RED,BLUE,INK
css+='.bl b{line-height:1.25!important;display:block;padding:0 6px 0 15px}table.t{width:100%;border-collapse:collapse;font-size:12.5px;text-align:center}.t td,.t th{border:1px solid #cbd5e1;padding:4px 2px;height:27px}.t th{background:#eff6ff}.opt4{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.opt4 .card{padding:6px 9px}.opt4 svg{width:100%;display:block}.ans-line{font-size:12.5px;font-weight:700}.st{width:100%;border-collapse:collapse;font-size:12px}.st td{border-bottom:1px solid #e2e8f0;padding:0 4px}.st td:last-child{width:190px;font-weight:700}.th3{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.th3 svg{width:100%;display:block}.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.tri svg{width:100%;display:block}'
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson7.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
GRN='#15803d'
def fill(ans,v): return f'<b class="r">{v}</b>' if ans else '　　　'
MV='#2563eb'
def mv(x1,y1,x2,y2,lab,lx,ly,a='middle'):
    """운동 방향: 파란 점선 화살표"""
    import math
    L=math.hypot(x2-x1,y2-y1); ux,uy=(x2-x1)/L,(y2-y1)/L; bx,by=x2-ux*9,y2-uy*9
    return (f'<path d="M{x1} {y1}L{bx:.1f} {by:.1f}" stroke="{MV}" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>'
      f'<path d="M{x2} {y2}L{bx-uy*5:.1f} {by+ux*5:.1f}L{bx+uy*5:.1f} {by-ux*5:.1f}Z" fill="{MV}"/>')+T(lx,ly,lab,11,MV,a,800)
def ball(x,y,r=16,f='#fb923c',k='#9a3412'): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{k}" stroke-width="1.5"/>'
def forces(ans):
    F=lambda x,y,x2,y2: arrow(x,y,x2,y2,RED,3.4) if ans else ''
    g=[]
    s=ball(120,40)+F(120,40,120,98)+dot(120,40)+mv(178,32,178,88,'운동 방향',188,64,'start')
    g.append(('(가) 가만히 놓아 떨어지는 공',s,'점점 빨라짐','그대로'))
    s=ball(120,44)+F(120,44,120,102)+dot(120,44)+mv(178,82,178,26,'운동 방향',188,58,'start')
    g.append(('(나) 곧게 던져 올라가는 공',s,'점점 느려짐','그대로'))
    s='<path d="M20 82H232" stroke="#4d7c0f" stroke-width="3"/>'+''.join(f'<path d="M{x} 82l3 -7l3 7" stroke="#65a30d" fill="none"/>' for x in range(28,224,16))+ball(128,65)+F(128,65,86,65)+dot(128,65)+mv(108,28,176,28,'운동 방향',142,18)
    g.append(('(다) 잔디 위를 굴러가다 멈추는 공',s,'점점 느려짐','그대로'))
    s=('<circle cx="120" cy="60" r="46" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 4"/>'
       +ball(120,60,17,'#60a5fa','#1e40af')+T(120,93,'지구',11,INK,w=800)+'<rect x="112" y="7" width="16" height="14" rx="2" fill="#cbd5e1" stroke="#475569"/><path d="M100 10h11v8h-11zM129 10h11v8h-11z" fill="#64748b"/>'
       +F(120,14,120,38)+dot(120,14)+mv(146,14,206,14,'운동 방향',178,34))
    g.append(('(라) 지구 둘레를 일정한 빠르기로 도는 위성',s,'그대로','계속 바뀜'))
    out=''
    for lab,s,a,b in g:
        t=f'<p class="ans-line r">속력 : {a} · 운동 방향 : {b}</p>' if ans else '<p class="ans-line">속력 : (　　　　) · 운동 방향 : (　　　　)</p>'
        out+=f'<div class="card"><h4>{lab}</h4>{svg(250,108,s).replace(chr(60)+"svg ",chr(60)+'svg style="width:84%;margin:0 auto" ',1)}{t}</div>'
    return f'<div class="opt4">{out}</div>'
def ox(ans):
    items=[('움직이는 물체에는 항상 운동 방향으로 힘이 작용한다.','X','반대 방향일 수도 있어요'),('빠르기는 같고 방향만 바뀌어도 운동 상태가 변한 것이다.','O','방향도 운동 상태'),('위로 던진 공에는 올라가는 동안에도 중력이 아래로 작용한다.','O','늘 아래쪽'),('일정한 빠르기로 도는 관람차에는 알짜힘이 0이다.','X','방향이 바뀌고 있어요')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def life(ans):
    data=[('브레이크를 잡은 자전거','속력만','점점 느려져요'),('곧게 떨어지는 낙하 놀이기구','속력만','점점 빨라져요'),('빠르기가 일정한 관람차','방향만','원을 따라 돌아요'),('빠르기가 일정한 회전목마','방향만','원을 따라 돌아요'),('앞뒤로 흔들리는 그네','둘 다','빠르기와 방향이 바뀌어요'),('비스듬히 찬 축구공','둘 다','휘며 빠르기도 바뀌어요')]
    out=''
    for k,a,b in data:
        t=f'<p class="ans-line r" style="font-size:11.5px">{a} → {b}</p>' if ans else '<p class="ans-line" style="font-size:11.5px;line-height:2">( 속력만 · 방향만 · 둘 다 )</p>'
        out+=f'<div class="card"><h4>{k}</h4>{t}</div>'
    return f'<div class="tri">{out}</div>'
def path_dots(k):
    """같은 시간 간격으로 찍은 공의 위치 (계산한 값)"""
    import math
    if k==0: return [(30+i*45,20) for i in range(7)]
    if k==1: return [(30+7.5*i*i,20) for i in range(7)]
    if k==2: return [(30+90*i-7.5*i*i,20) for i in range(7)]
    if k==3: return [(165+34*math.cos(math.radians(200+40*i)),40+34*math.sin(math.radians(200+40*i))) for i in range(7)]
    return [(30+45*i,70-36*i+6*i*i) for i in range(7)]
def strobe(ans):
    rows=''
    for k,(lab,h,a) in enumerate([('(가)',40,'알짜힘 0 (간격·방향 그대로)'),('(나)',40,'운동 방향과 같은 방향'),('(다)',40,'운동 방향과 반대 방향'),('(라)',80,'수직 방향 (원의 중심 쪽)'),('(마)',80,'비스듬한 방향 (아래쪽)')]):
        pts=path_dots(k)
        s=''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="#fb923c" stroke="#9a3412"/>' for x,y in pts)
        (x,y),(x2,y2)=pts[0],pts[1]
        s+=T(x,y-9,'출발',10,INK,w=800)
        t=f'<span class="r">{a}</span>' if ans else '알짜힘 : (　　　　　　)'
        rows+=f'<tr><td>{lab}</td><td><svg viewBox="0 -2 360 {h}" style="width:300px;display:block">{s}</svg></td><td>{t}</td></tr>'
    return f'<table class="st">{rows}</table>'
def toss(ans):
    out=''
    for lab,up in [('(A) 올라갈 때',1),('(B) 가장 높은 곳',0),('(C) 내려올 때',-1)]:
        s=ball(70,30,13)+(arrow(70,30,70,74,RED,3.4) if ans else '')+dot(70,30)
        if up==1: s+=mv(108,58,108,12,'',0,0)
        if up==-1: s+=mv(108,12,108,58,'',0,0)
        if up==0: s+=T(92,34,'순간 속력 0',11,MV,'start',800)
        out+=f'<div class="card"><h4>{lab}</h4>{svg(180,82,s).replace("<svg ",chr(60)+"svg style="+chr(34)+"width:80%;margin:0 auto"+chr(34)+" ",1)}</div>'
    return f'<div class="th3">{out}</div>'
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f"""<section class="page"><header><div><div class="tag">중1 과학 · 힘 7 · {tag}</div><h1>힘과 운동</h1>
<p>① 힘의 방향에 따라 속력과 운동 방향이 어떻게 변하는지 설명할 수 있다.<br>② 여러 가지 운동을 힘의 방향에 따라 분류할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','알짜힘을 그려 보면','●에서 시작 · 파란 점선은 운동 방향')}{forces(ans)}
{sec('3','힘의 방향과 운동','')}
<div class="card" style="line-height:2.4">알짜힘이 운동 방향과 <b>나란하면</b> {bl('①','속력',ans)} 만 변한다.<br>
알짜힘이 운동 방향과 <b>수직이면</b> {bl('②','운동 방향',ans)} 만 변한다.<br>
알짜힘이 운동 방향과 <b>비스듬하면</b> 속력과 운동 방향이 {bl('③','모두',ans)} 변한다.</div>
{sec('4','생활 속 운동 나누기','무엇이 변할까?')}{life(ans)}{foot(1)}</section>"""
    p2=f"""<section class="page"><div class="top">힘과 운동 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','공의 위치를 보고 알짜힘 찾기','같은 시간 간격 · 왼쪽에서 출발')}<div class="card">{strobe(ans)}</div>
{sec('6','곧게 위로 던진 공','세 곳에서 공에 작용하는 힘을 ●에서 그리기 (공기 저항 무시)')}{toss(ans)}
<div class="card"><p class="ans-line">세 곳에서 힘의 방향은 ( {fill(ans,"모두 아래쪽")} ) 이고, 크기는 ( {fill(ans,"같다")} ).</p></div>
{sec('7','확인 문제','')}
<div class="card"><p class="ans-line">얼음판에서 미끄러지던 물체가 점점 느려진다. 알짜힘의 방향은 운동 방향과 ( {fill(ans,"반대")} ) 이다.</p><p class="ans-line" style="margin-top:6px">알짜힘이 0이면 물체의 속력과 운동 방향은 ( {fill(ans,"변하지 않는다")} ).</p></div>
<div class="card"><h4>서술　자동차가 ㉠ 곧은 길에서 점점 빨라질 때와 ㉡ 일정한 빠르기로 모퉁이를 돌 때, 알짜힘의 방향을 비교하시오.</h4>{ln(2,ans,"㉠은 운동 방향과 같은 방향이고, ㉡은 운동 방향에 수직인 방향(도는 중심 쪽)이다.")}</div>
<div class="card"><h4>도전　지구 둘레를 도는 인공위성에 작용하는 힘이 갑자기 없어진다면 어떻게 움직일까?</h4>{ln(2,ans,"알짜힘이 0이 되므로 그 순간의 운동 방향으로 일정한 빠르기를 유지하며 곧게 나아간다.")}</div>
{sec('8','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 알짜힘의 방향을 보고 무엇이 변할지 말할 수 있다.</p><p>□ 여러 가지 운동을 나누어 설명할 수 있다.</p></div>
{foot(2)}</section>"""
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
if __name__=='__main__': build(7,css,page)

"""힘 4차시 「탄성력」 A4 기본형 — 학생용·교사용(2쪽 같은 배치)"""
import sys, io, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-1'))
from basic import css,SEAL,arrow,T,dot,svg,bl,sec,why,RED,BLUE,INK
css+='.bl b{line-height:1.25!important;display:block;padding:0 6px 0 15px}table.t{width:100%;border-collapse:collapse;font-size:12.5px;text-align:center}.t td,.t th{border:1px solid #cbd5e1;padding:4px 2px;height:27px}.t th{background:#eff6ff}.opt4{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.opt4 .card{padding:6px 9px}.opt4 svg{width:100%;display:block}.ans-line{font-size:12.5px;font-weight:700}.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.tri svg{width:100%;display:block}'
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson4.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
GRN='#15803d'
def spring(x1,y1,x2,y2,n=9,r=7,c='#475569'):
    """두 점을 잇는 둥근 코일 용수철 (3차시와 같은 모양)"""
    import math
    dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L; px,py=-uy,ux
    pts=[(x1,y1)]; m=L-12; k=n*30
    for i in range(k+1):
        a=2*math.pi*i/30; d=6+m*i/k+max(r*.3,m/n*.3)*(1-math.cos(a))*.8; s=r*math.sin(a)
        pts.append((x1+ux*d+px*s,y1+uy*d+py*s))
    pts.append((x2,y2))
    return '<path d="M'+' L'.join(f'{a:.2f} {b:.2f}' for a,b in pts)+f'" fill="none" stroke="{c}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>'
def wall(x,y,h): return f'<rect x="{x-8}" y="{y}" width="8" height="{h}" fill="#94a3b8"/>'
def block(x,y,w,h,c='#fde7c0'): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{c}" stroke="#92400e" stroke-width="1.5"/>'
def ghost(x,y1,y2): return f'<path d="M{x} {y1}V{y2}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>'
def dirs(ans):
    """손·손가락·공에 작용하는 탄성력 그리기"""
    def a(x1,y1,x2,y2): return arrow(x1,y1,x2,y2,RED,3.4) if ans else ''
    g=[]
    # (가) 당기기
    s=wall(20,14,60)+ghost(128,16,72)+spring(20,44,170,44,11)+block(170,30,20,28)+arrow(190,44,232,44,GRN,3)+T(214,34,'당김',11,GRN,w=800)+a(180,44,122,44)+dot(180,44)
    g.append(('(가) 용수철을 당길 때','손',s,'왼쪽'))
    s=wall(20,14,60)+ghost(178,16,72)+spring(20,44,108,44,11)+block(108,30,20,28)+arrow(184,30,132,30,GRN,3)+T(176,22,'누름',11,GRN,w=800)+a(118,50,180,50)+dot(118,50)
    g.append(('(나) 용수철을 누를 때','손',s,'오른쪽'))
    s=wall(20,26,44)+f'<rect x="20" y="42" width="190" height="7" rx="2" fill="#fff" stroke="#94a3b8" stroke-dasharray="4 3"/><path d="M20 45Q130 45 208 70" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>'+arrow(204,30,204,62,GRN,3)+T(226,42,'누름',11,GRN,w=800)+a(196,66,196,22)+dot(196,66)
    g.append(('(다) 플라스틱 자를 누를 때','손가락',s,'위쪽'))
    s=f'<path d="M40 44V80M200 44V80" stroke="#475569" stroke-width="4"/><path d="M40 44H200" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M40 44Q120 92 200 44" fill="none" stroke="#2563eb" stroke-width="3"/><circle cx="120" cy="54" r="14" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>'+a(120,54,120,6)+dot(120,54)
    g.append(('(라) 그물 위의 공이 가장 낮을 때','공',s,'위쪽'))
    out=''
    for lab,who,s,d in g:
        t=f'<p class="ans-line r">{who}에 작용하는 탄성력 : {d}</p>' if ans else f'<p class="ans-line">{who}에 작용하는 탄성력 : (　　　　)</p>'
        out+=f'<div class="card"><h4>{lab}</h4>{svg(250,84,s)}{t}</div>'
    return f'<div class="opt4">{out}</div>'
def hang(ans):
    """추를 매단 용수철 4개. 1 cm = 6 px, 처음 길이 10 cm"""
    s='<rect x="30" y="6" width="330" height="7" fill="#94a3b8"/>'
    for i,n in enumerate([0,1,2,3]):
        x=75+i*80; end=13+(10+2*n)*6
        s+=spring(x,13,x,end,8,8)
        if n: s+=block(x-17,end,34,22,'#cbd5e1')+T(x,end+15,f'{n} N',11.5,'#0f172a',w=800)
        s+=f'<path d="M{x+14} 13h10M{x+14} {end}h10M{x+19} 13V{end}" stroke="#2563eb" stroke-width="1.1" fill="none"/>'+T(x+23,13+(end-13)/2+4,f'{10+2*n}',11,BLUE,'start',800)
    s+=f'<path d="M30 73H330" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>'+T(362,77,'처음 끝 위치',10.5,'#64748b','middle')
    return svg(400,140,s).replace('<svg ','<svg style="width:62%;margin:0 auto" ',1)
def table(ans):
    def c(v): return f'<b class="r">{v}</b>' if ans else ''
    return ('<table class="t"><tr><th>추의 무게 (N)</th><td>0</td><td>1</td><td>2</td><td>3</td></tr>'
      '<tr><th>용수철 전체 길이 (cm)</th><td>10</td><td>12</td><td>14</td><td>16</td></tr>'
      f'<tr><th>늘어난 길이 (cm)</th><td>0</td><td>{c(2)}</td><td>{c(4)}</td><td>{c(6)}</td></tr>'
      f'<tr><th>탄성력의 크기 (N)</th><td>0</td><td>{c(1)}</td><td>{c(2)}</td><td>{c(3)}</td></tr></table>')
def graph(ans):
    X=lambda v:70+v*42; Y=lambda v:170-v*38
    s=''.join(f'<path d="M{X(i)} {Y(0)}V{Y(4)}" stroke="#dbe3ef"/>' for i in range(9))+''.join(f'<path d="M{X(0)} {Y(j)}H{X(8)}" stroke="#dbe3ef"/>' for j in range(5))
    s+=arrow(X(0),Y(0),X(8)+22,Y(0),INK,1.6)+arrow(X(0),Y(0),X(0),Y(4)-16,INK,1.6)
    for i in range(0,9,2): s+=T(X(i),Y(0)+15,str(i),11)
    for j in range(1,5): s+=T(X(0)-10,Y(j)+4,str(j),11)
    s+=T(X(8)+30,Y(0)+29,'늘어난 길이 (cm)',11,INK,'end')+T(X(0)+8,Y(4)-9,'탄성력 (N)',11,INK,'start')+dot(X(0),Y(0))
    if ans: s+=f'<path d="M{X(0)} {Y(0)}L{X(8)} {Y(4)}" stroke="#dc2626" stroke-width="2"/>'+dot(X(2),Y(1))+dot(X(4),Y(2))+dot(X(6),Y(3))
    return svg(470,204,s).replace('<svg ','<svg style="width:57%;margin:0 auto" ',1)
def ox(ans):
    items=[('탄성력은 물체를 변형시킨 방향과 같은 방향으로 작용한다.','X','반대 방향'),('용수철이 늘어난 길이가 2배가 되면 탄성력도 2배가 된다.','O','늘어난 길이에 비례'),('탄성력의 크기는 용수철의 전체 길이로 정해진다.','X','늘어난 길이로 정해져요'),('고무공을 눌러도 탄성력은 생기지 않는다.','X','눌린 공도 되돌아가려 해요')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
def life(ans):
    data=[('양궁의 활','휘어진 활','원래 모양으로 펴지며 화살을 밀어요'),('컴퓨터 자판','눌린 용수철(고무)','다시 올라와요'),('집게','벌어진 용수철','오므라들며 물건을 잡아요')]
    out=''
    for k,a,b in data:
        t=f'<p class="ans-line" style="font-size:11.5px;line-height:2">변형되는 것 : <b class="r">{a}</b><br>탄성력이 하는 일 : <b class="r">{b}</b></p>' if ans else '<p class="ans-line" style="font-size:11.5px;line-height:2">변형되는 것 : (　　　　)<br>탄성력이 하는 일 :</p><div class="ln"></div><div class="ln"></div>'
        out+=f'<div class="card"><h4>{k}</h4>{t}</div>'
    return f'<div class="tri">{out}</div>'
def fill(ans,v): return f'<b class="r">{v}</b>' if ans else '　　　'
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f"""<section class="page"><header><div><div class="tag">중1 과학 · 힘 4 · {tag}</div><h1>탄성력</h1>
<p>① 탄성력의 뜻과 방향을 설명할 수 있다.<br>② 늘어난 길이와 탄성력의 관계를 설명할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','탄성력은 어느 쪽으로?','●에서 시작하는 화살표 그리기 · 점선은 원래 모양')}{dirs(ans)}
{sec('3','탄성과 탄성력','')}
<div class="card" style="line-height:2.4"><b>탄성</b> : 변형된 물체가 {bl('①','원래 모양',ans)} 으로 되돌아가려는 성질<br>
<b>탄성력</b> : 탄성 때문에 생기는 힘<br>
탄성력의 방향 : 탄성체를 변형시킨 방향과 {bl('②','반대',ans)} 방향</div>
{sec('4','생활 속 탄성력','어느 곳이 변형될까?')}{life(ans)}{foot(1)}</section>"""
    p2=f"""<section class="page"><div class="top">탄성력 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','추를 매달아 보면','길이는 cm, 값은 예시')}<div class="card fig">{hang(ans)}<p class="why">추가 멈춰 있으면, 추에 작용하는 중력과 탄성력이 평형 → <b>탄성력의 크기 = 추의 무게</b></p>{table(ans)}</div>
{sec('6','그래프로 나타내기','점을 찍고 선으로 잇기')}<div class="card fig">{graph(ans)}
<div style="line-height:2.4">늘어난 길이와 탄성력의 크기는 {bl('③','비례',ans)} 한다.<br>용수철이 많이 늘어날수록 탄성력이 {bl('④','크다',ans)} . <span style="font-size:10.5px;color:#64748b">(너무 많이 늘이면 원래 모양으로 돌아오지 않아요.)</span></div></div>
{sec('7','확인 문제','위의 용수철')}
<div class="card"><p class="ans-line">4 N의 추를 매달면 : 늘어난 길이 ( {fill(ans,"8")} ) cm, 전체 길이 ( {fill(ans,"18")} ) cm</p><p class="ans-line" style="margin-top:6px">늘어난 길이가 5 cm일 때 탄성력 : ( {fill(ans,"2.5")} ) N</p></div>
<div class="card"><h4>서술　트램펄린에서 높이 튀어 오르는 까닭을 탄성력과 관련지어 쓰시오.</h4>{ln(2,ans,"그물이 아래로 늘어나면, 원래 모양으로 되돌아가려는 탄성력이 누른 방향과 반대인 위쪽으로 작용해 사람을 밀어 올린다.")}</div>
<div class="card"><h4>도전　같은 힘으로 당겼더니 용수철 A는 4 cm, B는 2 cm 늘어났다. 같은 길이를 늘일 때 탄성력이 더 큰 것은?</h4>{ln(1,ans,"B. B는 같은 길이를 늘이는 데 A의 2배의 힘이 필요하므로 탄성력도 2배이다.")}</div>
{sec('8','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 탄성력의 방향을 화살표로 그릴 수 있다.</p><p>□ 늘어난 길이를 알면 탄성력의 크기를 구할 수 있다.</p></div>
{foot(2)}</section>"""
    return p1+p2
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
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
if __name__=='__main__': build(4,css,page)

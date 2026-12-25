"""힘 5차시 「마찰력」 A4 기본형 — 학생용·교사용(2쪽 같은 배치)"""
import sys, io, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-1'))
from basic import css,SEAL,arrow,T,dot,svg,bl,sec,why,RED,BLUE,INK
css+='.bl b{line-height:1.25!important;display:block;padding:0 6px 0 15px}table.t{width:100%;border-collapse:collapse;font-size:12.5px;text-align:center}.t td,.t th{border:1px solid #cbd5e1;padding:4px 2px;height:27px}.t th{background:#eff6ff}.opt4{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.opt4 .card{padding:6px 9px}.opt4 svg{width:100%;display:block}.ans-line{font-size:12.5px;font-weight:700}.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.tri svg{width:100%;display:block}'
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson5.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
GRN='#15803d'
def fill(ans,v): return f'<b class="r">{v}</b>' if ans else '　　　'
def grit(x,y,w,h,rough):
    """바닥 면: 거친 면은 알갱이 무늬"""
    g=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{"#8b7355" if rough else "#c3ccd6"}"/>'
    if rough:
        for i in range(int(w//6)): g+=f'<circle cx="{x+3+i*6}" cy="{y+3+(i*5)%max(1,h-4)}" r="1.5" fill="{"#4e3d2b" if i%2 else "#d3b78f"}"/>'
    return g
def block(x,y,w,h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="#f3d2a0" stroke="#8a5a26" stroke-width="1.5"/>'
def dirs(ans):
    """네 상황에서 상자에 작용하는 마찰력 그리기"""
    def a(x1,y1,x2,y2): return arrow(x1,y1,x2,y2,RED,3.4) if ans else ''
    g=[]
    flat=grit(10,66,230,8,False)
    s=flat+block(96,30,54,36)+arrow(104,18,160,18,BLUE,2.4)+T(176,22,'운동 방향',11,BLUE,'start',800)+a(123,66,66,66)+dot(123,66)
    g.append(('(가) 손을 뗀 뒤 오른쪽으로 미끄러지는 상자',s,'왼쪽'))
    s=flat+block(96,30,54,36)+arrow(36,48,96,48,GRN,3)+T(50,38,'밀기',11,GRN,w=800)+a(123,66,63,66)+dot(123,66)+T(196,52,'안 움직임',11,INK,w=800)
    g.append(('(나) 오른쪽으로 밀어도 안 움직이는 상자',s,'왼쪽'))
    s=flat+block(96,30,54,36)+arrow(96,48,40,48,GRN,3)+T(52,38,'당기기',11,GRN,w=800)+a(123,66,183,66)+dot(123,66)+T(206,52,'안 움직임',11,INK,w=800)
    g.append(('(다) 왼쪽으로 당겨도 안 움직이는 상자',s,'오른쪽'))
    # 비탈: 왼쪽 아래 → 오른쪽 위
    import math
    ang=math.radians(18); c,sn=math.cos(ang),math.sin(ang)
    x0,y0=20,78; px,py=x0+110*c,y0-110*sn
    s=f'<path d="M{x0} {y0}L{x0+220} {y0-220*math.tan(ang):.1f}L{x0+220} {y0}Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>'
    s+=f'<g transform="rotate(-18 {px:.1f} {py:.1f})">{block(px-27,py-34,54,34)}</g>'
    s+=a(px,py,px+52*c,py-52*sn)+dot(px,py)+T(52,30,'가만히 놓여 있음',11,INK,w=800)
    g.append(('(라) 비탈면에 놓여 가만히 있는 상자',s,'비탈면을 따라 위쪽'))
    out=''
    for lab,s,d in g:
        t=f'<p class="ans-line r">마찰력의 방향 : {d}</p>' if ans else '<p class="ans-line">마찰력의 방향 : (　　　　　)</p>'
        out+=f'<div class="card"><h4>{lab}</h4>{svg(250,84,s)}{t}</div>'
    return f'<div class="opt4">{out}</div>'
def ox(ans):
    items=[('밀어도 움직이지 않는 상자에는 마찰력이 작용하지 않는다.','X','미는 힘과 평형'),('마찰력은 물체의 운동 방향과 같은 방향으로 작용한다.','X','운동 방향과 반대'),('같은 나무 도막은 넓은 면을 바닥에 놓으면 마찰력이 더 커진다.','X','넓이와 관계없어요'),('얼음판에서 잘 미끄러지는 것은 마찰력이 작기 때문이다.','O','면이 매끄러워요')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def life(ans):
    data=[('등산화 바닥의 울퉁불퉁한 무늬','크게','잘 미끄러지지 않아요'),('눈 덮인 길에 뿌린 모래','크게','접촉면이 거칠어져요'),('자전거 브레이크를 잡기','크게','바퀴가 멈춰요'),('기계에 바르는 윤활유','작게','부드럽게 움직여요'),('스노보드 바닥에 바르는 왁스','작게','눈 위에서 잘 미끄러져요'),('물 미끄럼틀에 흘리는 물','작게','잘 미끄러져 내려와요')]
    out=''
    for k,a,b in data:
        t=f'<p class="ans-line r" style="font-size:11.5px">마찰력 {a} → {b}</p>' if ans else '<p class="ans-line" style="font-size:11.5px;line-height:2">마찰력을 ( 크게 · 작게 )</p><div class="ln"></div>'
        out+=f'<div class="card"><h4 style="font-size:11.5px">{k}</h4>{t}</div>'
    return f'<div class="tri">{out}</div>'
def pull(ans):
    """도막을 용수철저울로 당기는 네 가지 경우"""
    out=''
    for lab,n,rough,narrow,f in [('(가) 1개 · 매끈한 면',1,0,0,'1.0'),('(나) 2개 · 매끈한 면',2,0,0,'2.0'),('(다) 1개 · 거친 면',1,1,0,'2.0'),('(라) 1개 · 좁은 면',1,0,1,'1.0')]:
        s=grit(4,66,172,9,rough)
        w,h=(22,36) if narrow else (48,20)
        x=30
        for i in range(n): s+=block(x,66-h*(i+1),w,h)
        my=66-h/2
        s+=f'<path d="M{x+w} {my}H104" stroke="#64748b" stroke-width="1.4"/><rect x="104" y="{my-9}" width="54" height="18" rx="5" fill="#e2e8f0" stroke="#475569"/>'+T(131,my+4,f'{f} N',11,INK,w=800)+arrow(158,my,178,my,GRN,2.4)
        out+=f'<div><h4 style="font-size:11.5px;margin:0 0 2px;text-align:center">{lab}</h4>{svg(182,78,s).replace(chr(60)+"svg ",chr(60)+'svg style="width:56%;margin:0 auto" ',1)}</div>'
    return f'<div class="card" style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px 14px">{out}</div>'
def cmp(ans):
    def r(q,a): return f'<p class="ans-line">{q} <b class="r">{a}</b></p>' if ans else f'<p class="ans-line">{q} (　　　)</p>'
    def s(a): return f'<b class="r">{a}</b>' if ans else '○'
    return ('<div class="card" style="line-height:2.3">'
      f'<b>(가)</b> {s("&lt;")} <b>(나)</b> → 물체의 무게가 {bl("③","무거울수록",ans)} 마찰력이 크다.<br>'
      f'<b>(가)</b> {s("&lt;")} <b>(다)</b> → 접촉면이 {bl("④","거칠수록",ans)} 마찰력이 크다.<br>'
      f'<b>(가)</b> {s("=")} <b>(라)</b> → 마찰력의 크기는 접촉면의 넓이와 {bl("⑤","관계없다",ans)} .</div>')
def slope(ans):
    import math
    out=''
    for lab,rough,deg in [('나무 면이 아래',0,20),('사포 면이 아래',1,34)]:
        t=math.radians(deg); L=170; x0,y0=18,108; x1,y1=x0+L*math.cos(t),y0-L*math.sin(t)
        s=f'<path d="M{x0} {y0}H{x0+170}" stroke="#94a3b8" stroke-width="1.5"/><path d="M{x0} {y0}L{x1:.1f} {y1:.1f}" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>'
        mx,my=x0+105*math.cos(t),y0-105*math.sin(t)
        s+=f'<g transform="rotate(-{deg} {mx:.1f} {my:.1f})">{block(mx-20,my-23,40,20)}{grit(mx-20,my-8,40,5,rough) if rough else ""}</g>'
        s+=f'<path d="M{x0+40} {y0}A40 40 0 0 0 {x0+40*math.cos(t):.1f} {y0-40*math.sin(t):.1f}" fill="none" stroke="{BLUE}" stroke-width="1.5"/>'+T(x0+62,y0-8,f'{deg}°',12,BLUE,w=800)
        out+=f'<div><h4 style="font-size:12px;margin:0;text-align:center">{lab}</h4>{svg(200,118,s).replace("<svg ",chr(60)+"svg style=&quot;width:45%;margin:0 auto&quot; ".replace("&quot;",chr(34)),1)}</div>'
    q=f'<p class="ans-line">마찰력이 더 큰 면 : ( {fill(ans,"사포 면")} ) · 까닭 :</p>'+ln(1,ans,"접촉면이 거칠어 마찰력이 크므로 더 크게 기울여야 미끄러진다.")
    return f'<div class="card"><p style="font-size:11.5px;margin:0">미끄러지기 시작할 때의 각도 (예시 값)</p><div style="display:grid;grid-template-columns:1fr 1fr">{out}</div>{q}</div>'
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f"""<section class="page"><header><div><div class="tag">중1 과학 · 힘 5 · {tag}</div><h1>마찰력</h1>
<p>① 마찰력의 뜻과 방향을 설명할 수 있다.<br>② 마찰력의 크기에 영향을 주는 요인을 설명할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','마찰력은 어느 쪽으로?','접촉면의 ●에서 시작하는 화살표 그리기')}{dirs(ans)}
{sec('3','마찰력','')}
<div class="card" style="line-height:2.4"><b>마찰력</b> : 두 물체의 접촉면에서 물체의 운동을 {bl('①','방해',ans)} 하는 힘<br>
마찰력의 방향 : 물체가 미끄러지거나 미끄러지려는 방향과 {bl('②','반대',ans)} 방향</div>
{sec('4','생활 속 마찰력','마찰력을 크게? 작게?')}{life(ans)}{foot(1)}</section>"""
    p2=f"""<section class="page"><div class="top">마찰력 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','당겨 보면','움직이기 시작할 때 용수철저울의 눈금, 값은 예시')}{pull(ans)}{cmp(ans)}
{sec('6','기울여 보면','같은 나무 도막, 바닥에 닿는 면만 바꾸기')}{slope(ans)}
{sec('7','확인 문제','')}
<div class="card"><p class="ans-line">상자를 오른쪽으로 5 N의 힘으로 밀었는데 안 움직였다. 마찰력 : ( {fill(ans,"5")} ) N, 방향 ( {fill(ans,"왼쪽")} )</p><p class="ans-line" style="margin-top:6px">8 N으로 밀어도 안 움직였다면 마찰력 : ( {fill(ans,"8")} ) N</p>{'<p class="why r">움직이지 않는 동안 마찰력은 미는 힘과 평형을 이뤄요.</p>' if ans else ''}</div>
<div class="card"><h4>서술　눈 오는 날 자동차 바퀴에 체인을 감는 까닭을 마찰력과 관련지어 쓰시오.</h4>{ln(2,ans,"체인을 감으면 바퀴와 눈길의 접촉면이 거칠어져 마찰력이 커지므로, 바퀴가 덜 미끄러진다.")}</div>
<div class="card"><h4>도전　상자를 2 N으로 밀었더니 안 움직였고, 6 N이 되자 막 움직였다. “2 N으로 밀 때 마찰력은 6 N”이라는 말이 틀린 까닭은?</h4>{ln(2,ans,"안 움직이면 두 힘이 평형이므로 2 N으로 밀 때 마찰력은 2 N이다. 6 N은 막 움직이기 시작할 때의 값이다.")}</div>
{sec('8','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 마찰력의 방향을 화살표로 그릴 수 있다.</p><p>□ 마찰력이 더 큰 경우를 고르고 까닭을 말할 수 있다.</p></div>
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
if __name__=='__main__': build(5,css,page)

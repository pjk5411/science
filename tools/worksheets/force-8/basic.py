"""힘 8차시 「힘의 평형 관계」(단원 정리) A4 기본형 — 학생용·교사용(2쪽 같은 배치)"""
import sys, io, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-1'))
from basic import css,SEAL,arrow,T,dot,svg,bl,sec,why,RED,BLUE,INK
css+='.bl b{line-height:1.25!important;display:block;padding:0 6px 0 15px}table.t{width:100%;border-collapse:collapse;font-size:12.5px;text-align:center}.t td,.t th{border:1px solid #cbd5e1;padding:4px 2px;height:27px}.t th{background:#eff6ff}.opt4{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.opt4 .card{padding:6px 9px}.opt4 svg{width:100%;display:block}.ans-line{font-size:12.5px;font-weight:700}.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.tri svg{width:100%;display:block}.mo{width:100%;border-collapse:collapse;font-size:12px}.mo td{padding:1px 4px}.mo .res td{border-bottom:1px solid #e2e8f0;font-weight:800;text-align:right;padding-bottom:3px}.un td{text-align:left;padding:3px 8px;height:25px}.un th{width:64px}.last p{font-size:12.5px;font-weight:700;line-height:1.9}'
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson8.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
GRN='#15803d'
def fill(ans,v): return f'<b class="r">{v}</b>' if ans else '　　　'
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
WATER='#dbeafe'
def water(x,y,w,h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{WATER}"/><path d="M{x} {y}H{x+w}" stroke="#60a5fa" stroke-width="1.6"/>'
def forces(ans):
    """한 힘은 주어짐. 평형을 이루는 나머지 힘을 그리기"""
    def G(x,y,x2,y2,lab,lx,ly,a): return arrow(x,y,x2,y2,GRN,3.2)+T(lx,ly,lab,11,GRN,a,800)
    def F(x,y,x2,y2,lab,lx,ly,a): return (arrow(x,y,x2,y2,RED,3.4)+T(lx,ly,lab,11,RED,a,800)) if ans else ''
    g=[]
    # (가) 책상 위의 책 : 중력(책 중심) · 떠받치는 힘(접촉면), 같은 세로선
    s='<rect x="30" y="64" width="192" height="9" rx="2" fill="#c08a4a" stroke="#7c4a1e"/><path d="M46 73V114M206 73V114" stroke="#7c4a1e" stroke-width="6"/><rect x="86" y="46" width="80" height="18" rx="2" fill="#93c5fd" stroke="#1e40af" stroke-width="1.5"/>'
    s+=G(126,55,126,99,'중력',135,98,'start')+F(126,64,126,20,'책상이 떠받치는 힘',135,26,'start')+dot(126,55)+dot(126,64)
    g.append(('(가) 책상 위에 놓인 책','떠받치는 힘',s))
    # (나) 물에 떠 있는 오리 인형
    s=water(20,66,212,48)+'<ellipse cx="126" cy="62" rx="44" ry="21" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><circle cx="160" cy="36" r="14" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><path d="M172 34l15 4l-14 6z" fill="#fb923c" stroke="#9a3412"/><circle cx="164" cy="33" r="2" fill="#111"/>'
    s+=G(126,60,126,104,'중력',135,104,'start')+F(126,74,126,30,'부력',117,32,'end')+dot(126,60)+dot(126,74)
    g.append(('(나) 물에 떠 있는 오리 인형','부력',s))
    # (다) 용수철에 매달린 추
    s='<path d="M70 6H182" stroke="#334155" stroke-width="5"/>'+spring(126,8,126,54,7,8)+'<rect x="106" y="54" width="40" height="30" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>'
    s+=G(126,69,126,113,'중력',135,112,'start')+F(126,54,126,10,'탄성력',137,32,'start')+dot(126,69)+dot(126,54)
    g.append(('(다) 용수철에 매달려 멈춘 추','탄성력',s))
    # (라) 당겨도 움직이지 않는 상자 (두 힘은 한 직선 위)
    s='<path d="M14 92H238" stroke="#475569" stroke-width="3"/>'+''.join(f'<path d="M{20+i*18} 101l8 -8" stroke="#94a3b8"/>' for i in range(12))+'<rect x="91" y="44" width="70" height="48" rx="3" fill="#fde7c0" stroke="#92400e" stroke-width="1.5"/>'
    s+=G(126,68,206,68,'당기는 힘',212,62,'middle')+F(126,68,46,68,'마찰력',44,62,'middle')+dot(126,68)
    g.append(('(라) 당겨도 움직이지 않는 상자','마찰력',s))
    out=''
    for lab,name,s in g:
        t=f'<p class="ans-line r">평형을 이루는 힘 : {name}</p>' if ans else '<p class="ans-line">평형을 이루는 힘 : (　　　　　　)</p>'
        out+=f'<div class="card"><h4>{lab}</h4>{svg(252,118,s).replace(chr(60)+"svg ",chr(60)+'svg style="width:80%;margin:0 auto" ',1)}{t}</div>'
    return f'<div class="opt4">{out}</div>'
def ox(ans):
    items=[('정지해 있는 물체에는 힘이 작용하지 않는다.','X','평형을 이루고 있어요'),('공중에 가만히 떠 있는 풍선의 부력과 중력은 크기가 같다.','O','방향은 반대'),('두 힘의 크기가 같고 방향이 반대이면 서로 다른 물체에 작용해도 평형이다.','X','한 물체에 작용해야'),('두 힘이 평형을 이루면 운동하던 물체도 곧 멈춘다.','X','같은 빠르기로 계속')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def balloon(ans):
    """헬륨 풍선 + 스포이트. 풍선 크기는 같고 물의 양만 다름"""
    out=''
    for lab,w,a,rel in [('(가) 물이 적을 때',3,'올라간다','&gt;'),('(나) 물이 알맞을 때',10,'가만히 떠 있다','='),('(다) 물이 많을 때',18,'내려온다','&lt;')]:
        s=(f'<ellipse cx="75" cy="30" rx="25" ry="29" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.5"/><path d="M71 62l4-4l4 4z" fill="#b91c1c"/><path d="M75 62V76" stroke="#475569"/>'
           f'<rect x="69" y="76" width="12" height="24" rx="3" fill="#fff" stroke="#475569" stroke-width="1.3"/><rect x="70.5" y="{99-w}" width="9" height="{w}" fill="#60a5fa"/>')
        t=f'<p class="ans-line r">{a}</p><p class="ans-line r">부력 {rel} 중력</p>' if ans else '<p class="ans-line">(　　　　　　　)</p><p class="ans-line">부력 (　　) 중력</p>'
        out+=f'<div class="card" style="text-align:center"><h4>{lab}</h4>{svg(150,104,s).replace("<svg ",chr(60)+"svg style="+chr(34)+"width:56%;margin:0 auto"+chr(34)+" ",1)}{t}</div>'
    return f'<div class="tri">{out}</div>'
def motion(ans):
    """같은 시간 간격으로 찍은 상자의 위치 (계산한 값)"""
    rows=[('(가) 정지 상자, 두 힘이 평형',[20]*6,1,'계속 정지해 있다'),('(나) 움직이던 상자, 두 힘이 평형',[20+52*i for i in range(6)],1,'같은 빠르기로 계속 간다'),('(다) 정지 상자, 오른쪽 힘이 더 큼',[20+11*i*i for i in range(6)],0,'점점 빨라진다')]
    out=''
    for lab,xs,eq,a in rows:
        s=''.join(f'<circle cx="{x}" cy="14" r="5" fill="#fb923c" stroke="#9a3412"/>' for x in xs)+'<path d="M6 25H312" stroke="#94a3b8" stroke-width="1.5"/>'+T(20,37,'출발',10,INK,w=800)
        f='<rect x="62" y="6" width="34" height="24" rx="3" fill="#fde7c0" stroke="#92400e"/>'+arrow(79,18,79+(48 if eq else 66),18,GRN,3)+arrow(79,18,31,18,RED,3)+dot(79,18)
        t=f'<span class="r">{a}</span>' if ans else '(　　　　　　)'
        out+=f'<tr><td><b>{lab}</b></td><td>{svg(160,36,f).replace("<svg ",chr(60)+"svg style="+chr(34)+"width:104px;display:block"+chr(34)+" ",1)}</td><td>{svg(320,40,s).replace("<svg ",chr(60)+"svg style="+chr(34)+"width:236px;display:block"+chr(34)+" ",1)}</td></tr><tr class="res"><td colspan="3">상자는 {t}</td></tr>'
    return f'<table class="mo">{out}</table>'
def unit(ans):
    def c(v): return f'<b class="r">{v}</b>' if ans else ''
    rows=[('중력','방향 : '+(c('지구 중심') or '(　　　　　)')+' 쪽','질량이 클수록 크다 · 지구에서 1 kg의 무게는 약 9.8 N'),('탄성력','방향 : 변형된 방향과 '+(c('반대') or '(　　　)'),'늘어난 길이에 '+(c('비례') or '(　　　)')+'한다'),('마찰력','방향 : 운동하려는 방향과 '+(c('반대') or '(　　　)'),'접촉면이 거칠수록, 물체가 '+(c('무거울') or '(　　　)')+'수록 크다'),('부력','방향 : '+(c('위') or '(　　　)')+' 쪽','물에 잠긴 '+(c('부피') or '(　　　)')+'가 클수록 크다')]
    return '<table class="t un">'+''.join(f'<tr><th>{a}</th><td>{b}</td><td>{d}</td></tr>' for a,b,d in rows)+'</table>'
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f"""<section class="page"><header><div><div class="tag">중1 과학 · 힘 8 · {tag}</div><h1>힘의 평형 관계</h1>
<p>① 물체에 작용하는 두 힘의 평형 관계를 설명할 수 있다.<br>② 두 힘이 평형을 이룰 때 물체의 운동 상태를 설명할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','평형을 이루는 힘 그리기','●에서 시작 · 화살표의 길이 = 힘의 크기')}{forces(ans)}
{sec('3','두 힘의 평형 조건','')}
<div class="card" style="line-height:2.4">한 물체에 작용하는 두 힘의 {bl('①','크기',ans)} 가 같고, 방향이 {bl('②','반대',ans)} 이며,<br>
두 힘이 한 {bl('③','직선',ans)} 위에 있으면 두 힘은 평형을 이룬다. 이때 알짜힘은 0이다.</div>
{sec('4','헬륨 풍선에 스포이트를 달고 놓기','풍선의 크기는 같다')}{balloon(ans)}{foot(1)}</section>"""
    p2=f"""<section class="page"><div class="top">힘의 평형 관계 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','상자의 운동 상태','같은 시간 간격으로 찍은 위치')}<div class="card">{motion(ans)}</div>
{sec('6','힘 단원 한눈에','')}<div class="card">{unit(ans)}<p class="ans-line" style="margin-top:6px">알짜힘이 운동 방향과 나란하면 ( {fill(ans,"속력")} ), 수직이면 ( {fill(ans,"운동 방향")} ), 비스듬하면 둘 다 변한다.</p></div>
{sec('7','확인 문제','')}
<div class="card"><p class="ans-line">책상 위의 책에 작용하는 중력과 평형을 이루는 힘은 ( {fill(ans,"책상이 책을 떠받치는 힘")} ) 이다.</p><p class="ans-line" style="margin-top:6px">수평면에서 상자를 4 N의 힘으로 끌었더니 일정한 속력으로 움직였다. 마찰력은 ( {fill(ans,"4")} ) N이다.</p><p class="ans-line" style="margin-top:6px">용수철의 늘어난 길이가 2배가 되면 탄성력의 크기는 ( {fill(ans,"2")} )배가 된다. (탄성 한계 안)</p><p class="ans-line" style="margin-top:6px">마찰력의 크기는 접촉면의 ( {fill(ans,"넓이")} )와 관계없다.</p>{'<p class="why r">책이 책상을 누르는 힘은 책상에 작용하는 힘이라 평형을 이루는 힘이 아니다. / 일정한 속력이면 알짜힘이 0이다.</p>' if ans else ''}</div>
<div class="card"><h4>서술　천장에 실로 매달린 화분이 가만히 있는 까닭을 화분에 작용하는 두 힘으로 설명하시오.</h4>{ln(2,ans,"아래로 중력, 위로 실이 당기는 힘이 작용한다. 두 힘은 크기가 같고 방향이 반대여서 평형을 이룬다.")}</div>
<div class="card"><h4>도전　크레인이 짐을 일정한 빠르기로 곧게 들어 올린다. 줄이 당기는 힘과 중력의 크기를 비교하시오. (공기 저항 무시)</h4>{ln(2,ans,"크기가 같다. 속력과 운동 방향이 변하지 않으므로 알짜힘이 0이다.")}</div>
{sec('8','시험 직전 4줄 ★','')}
<div class="card last"><p>한 물체에 작용하는 두 힘 : 크기 같음 · 방향 반대 · 한 직선 위 → 평형</p><p>두 힘이 평형이면 알짜힘은 0</p><p>정지한 물체는 계속 정지, 움직이던 물체는 같은 빠르기로 곧게 운동</p><p>책의 중력과 평형 : 책상이 책을 떠받치는 힘 (책이 책상을 누르는 힘이 아님)</p></div>
{sec('9','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 평형을 이루는 두 힘을 찾아 화살표로 그릴 수 있다.</p><p>□ 평형일 때 물체의 운동 상태를 말할 수 있다.</p></div>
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
if __name__=='__main__': build(8,css,page)

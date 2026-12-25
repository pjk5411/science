"""힘 6차시 「부력」 A4 기본형 — 학생용·교사용(2쪽 같은 배치)"""
import sys, io, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(H.parent/'force-1'))
from basic import css,SEAL,arrow,T,dot,svg,bl,sec,why,RED,BLUE,INK
css+='.bl b{line-height:1.25!important;display:block;padding:0 6px 0 15px}table.t{width:100%;border-collapse:collapse;font-size:12.5px;text-align:center}.t td,.t th{border:1px solid #cbd5e1;padding:4px 2px;height:27px}.t th{background:#eff6ff}.opt4{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}.opt4 .card{padding:6px 9px}.opt4 svg{width:100%;display:block}.ans-line{font-size:12.5px;font-weight:700}.tri{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.tri svg{width:100%;display:block}'
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson6.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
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
    """네 물체에 부력 그리기. 중력 화살표는 주어짐"""
    g=[]
    def B(x,y,n): return arrow(x,y,x,y-n,RED,3.4) if ans else ''
    def G(x,y,n): return arrow(x,y,x,y+n,GRN,3)+T(x-9,y+n-2,'중력',11,GRN,'end',800)
    # (가) 떠 있는 나무
    s=water(20,50,210,62)+'<rect x="88" y="32" width="74" height="46" rx="4" fill="#e9b872" stroke="#8a5a26" stroke-width="1.5"/>'+G(126,55,40)+B(126,64,40)+dot(126,55)+dot(126,64)
    g.append(('(가) 물에 가만히 떠 있는 나무','=',s))
    s=water(20,14,210,98)+'<path d="M98 66l8-22 24-6 24 12 4 20-22 12-28-4z" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>'+G(126,62,46)+B(126,62,26)+dot(126,62)
    g.append(('(나) 물속에서 가라앉고 있는 돌','&lt;',s))
    s=water(20,14,210,98)+'<circle cx="126" cy="62" r="27" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/>'+arrow(126,62,126,84,GRN,3)+T(126,102,'중력',11,GRN,'middle',800)+B(126,62,48)+dot(126,62)
    g.append(('(다) 물속에서 놓아 떠오르는 중인 공','&gt;',s))
    s='<ellipse cx="126" cy="54" rx="72" ry="27" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/><path d="M192 54l20-18v36z" fill="#cbd5e1" stroke="#475569"/><rect x="108" y="80" width="36" height="9" rx="3" fill="#94a3b8"/>'+arrow(126,54,126,98,GRN,3)+T(102,98,'중력',11,GRN,'end',800)+B(126,54,44)+dot(126,54)
    g.append(('(라) 하늘에 가만히 떠 있는 비행선','=',s))
    out=''
    for lab,rel,s in g:
        t=f'<p class="ans-line r">부력 {rel} 중력</p>' if ans else '<p class="ans-line">부력 (　　) 중력　<span style="font-weight:400;color:#64748b">&gt; = &lt;</span></p>'
        out+=f'<div class="card"><h4>{lab}</h4>{svg(250,112,s).replace(chr(60)+"svg ",chr(60)+'svg style="width:86%;margin:0 auto" ',1)}{t}</div>'
    return f'<div class="opt4">{out}</div>'
def ox(ans):
    items=[('물에 가라앉은 돌에는 부력이 작용하지 않는다.','X','가라앉아도 작용해요'),('하늘에 떠 있는 헬륨 풍선에도 부력이 작용한다.','O','공기의 부력'),('완전히 잠긴 추를 더 깊이 내리면 부력이 계속 커진다.','X','잠긴 부피가 그대로'),('부피가 같은 나무와 쇠를 물속에 완전히 잠기게 하면 쇠의 부력이 더 크다.','X','부력은 같아요')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def life(ans):
    data=[('물놀이 튜브','물','공기가 든 튜브가 떠요'),('구명조끼','물','잠긴 부피를 늘려 잘 떠요'),('해녀의 테왁','물','물에 떠서 잡고 쉬어요'),('화물선','물','무거워도 물에 떠요'),('헬륨 풍선','공기','위로 올라가요'),('열기구','공기','하늘로 떠올라요')]
    out=''
    for k,a,b in data:
        t=f'<p class="ans-line r" style="font-size:11.5px">{a}의 부력 → {b}</p>' if ans else '<p class="ans-line" style="font-size:11.5px;line-height:2">( 물 · 공기 )의 부력</p><div class="ln"></div>'
        out+=f'<div class="card"><h4>{k}</h4>{t}</div>'
    return f'<div class="tri">{out}</div>'
def scale(ans):
    """용수철저울에 매단 원기둥 추. 물의 높이는 같고 추를 점점 내림"""
    s=''
    for i,(lab,drop,val) in enumerate([('(가) 잠기기 전',0,'5.10'),('(나) 절반',31,'4.80'),('(다) 전부',62,'4.50'),('(라) 더 깊이',84,None)]):
        x=62+i*118
        s+=water(x-44,112,88,88)
        s+=f'<path d="M{x-44} 90V200H{x+44}V90" fill="none" stroke="#64748b" stroke-width="1.4"/>'
        top=(14+drop) if i else 8; end=top+{0:34,1:31,2:28,3:28}[i]
        s+=f'<path d="M{x-16} {top-6}H{x+16}" stroke="#334155" stroke-width="4"/>'+spring(x,top-4,x,end,6,7)
        by=end+14
        s+=f'<path d="M{x} {end}V{by}" stroke="#475569" stroke-width="1.3"/><rect x="{x-16}" y="{by}" width="32" height="44" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>'
        s+=T(x,214,lab,11.5,INK,w=800)
        v=f'{val} N' if val else ('4.50 N' if ans else '(　　) N')
        s+=T(x,230,v,13,RED if (val is None and ans) else BLUE,w=800)
    return svg(480,238,s).replace('<svg ','<svg style="width:62%;margin:0 auto" ',1)
def table(ans):
    def c(v): return f'<b class="r">{v}</b>' if ans else ''
    return ('<table class="t"><tr><th></th><th>(가)</th><th>(나)</th><th>(다)</th></tr>'
      '<tr><th>저울의 눈금 (N)</th><td>5.10</td><td>4.80</td><td>4.50</td></tr>'
      f'<tr><th>부력의 크기 (N)</th><td>0</td><td>{c("0.30")}</td><td>{c("0.60")}</td></tr></table>')
def ship(ans):
    s=water(10,44,190,58)+'<rect x="86" y="78" width="38" height="24" rx="3" fill="#64748b"/>'+T(105,30,'쇠 덩어리',12,INK,w=800)
    s+=water(250,44,190,58)+'<path d="M272 30H418L396 64H294Z" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>'+T(345,20,'같은 무게의 쇠로 만든 배',12,INK,w=800)
    q='<p class="ans-line">배 모양으로 만들면 뜨는 까닭 :</p>'+ln(1,ans,"물에 잠기는 부피가 커서 부력이 커지고, 부력이 중력과 같아져 물에 뜬다.")
    return f'<div class="card">{svg(450,108,s).replace("<svg ",chr(60)+"svg style=&#34;width:56%;margin:0 auto&#34; ".replace("&#34;",chr(34)),1)}{q}</div>'
def ln(n,ans,text): return f'<div class="ln a">{text}</div>' if ans else '<div class="ln"></div>'*n
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f"""<section class="page"><header><div><div class="tag">중1 과학 · 힘 6 · {tag}</div><h1>부력</h1>
<p>① 부력의 뜻과 방향을 설명할 수 있다.<br>② 물속에서 부력을 측정하고 크기를 구할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','부력을 그려 보면','●에서 시작 · 화살표의 길이 = 힘의 크기')}{forces(ans)}
{sec('3','부력','')}
<div class="card" style="line-height:2.4"><b>부력</b> : 액체나 기체가 그 속에 있는 물체를 {bl('①','위',ans)} 로 밀어 올리는 힘<br>
부력의 방향 : 중력과 {bl('②','반대',ans)} 방향</div>
{sec('4','생활 속 부력','')}{life(ans)}{foot(1)}</section>"""
    p2=f"""<section class="page"><div class="top">부력 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','물속에서 부력 재기','원기둥 추, 값은 예시')}<div class="card fig">{scale(ans)}{table(ans)}
<div style="line-height:2.4;margin-top:4px">부력의 크기 = 공기 중에서의 무게 − {bl('③','물속',ans)} 에서의 무게<br>물에 잠긴 부피가 {bl('④','클수록',ans)} 부력이 크다.</div></div>
{sec('6','쇠로 만든 배는 왜 뜰까?','')}{ship(ans)}
{sec('7','확인 문제','원기둥 추를 용수철저울에 매달았다')}
<div class="card"><p class="ans-line">공기 중 8 N, 완전히 잠기면 6 N → 부력 ( {fill(ans,"2")} ) N, 절반만 잠기면 눈금 ( {fill(ans,"7")} ) N</p><p class="ans-line" style="margin-top:6px">같은 추 2개를 매달아 모두 잠기게 하면 눈금 ( {fill(ans,"12")} ) N</p>{'<p class="why r">부력 8 - 6 = 2 N　/　절반 : 8 - 1 = 7 N　/　2개 : 16 - 4 = 12 N</p>' if ans else ''}</div>
<div class="card"><h4>서술　화물선에 짐을 가득 실으면 빈 배일 때보다 부력이 커진다. 까닭을 쓰시오.</h4>{ln(2,ans,"짐을 실으면 배가 더 깊이 가라앉아 물에 잠긴 부피가 커지므로 부력이 커진다.")}</div>
<div class="card"><h4>도전　물속에 가만히 멈춘 잠수함이 공기 탱크에 바닷물을 채우면 어떻게 될까? 부력과 중력으로 설명하시오.</h4>{ln(2,ans,"잠긴 부피는 그대로라 부력은 같고, 중력이 커진다. 중력이 부력보다 커져 가라앉는다.")}</div>
{sec('8','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 부력의 방향을 화살표로 그릴 수 있다.</p><p>□ 저울의 눈금으로 부력의 크기를 구할 수 있다.</p></div>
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
if __name__=='__main__': build(6,css,page)

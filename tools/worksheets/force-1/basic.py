"""힘 1차시 「힘의 표현」 A4 기본형 — 학생용·교사용(2쪽 같은 배치, 빨간 정답·풀이)"""
import re, math, io, base64, pathlib, segno
H=pathlib.Path(__file__).resolve().parent
css=re.search(r"css='''(.*?)'''",(H.parent/'force-3'/'basic.py').read_text(),re.S).group(1)
css+='''
.page{gap:6px}.r{color:#dc2626;font-weight:800}.why.r{font-weight:700;background:#fef2f2;font-size:11.5px;line-height:1.5;margin-top:4px;padding:4px 8px}
.cases{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.cases .card{padding:6px 7px;line-height:1.4}.cases svg{width:100%;display:block}
.cases p{font-weight:800;font-size:12px;min-height:34px}.ck{font-size:11.5px;display:block;line-height:1.7}
.bl{min-width:74px;text-align:center}.bl b{color:#dc2626;font-size:12.5px;line-height:20px;padding:0 8px}
.h{display:flex;gap:7px}.h>div{flex:1}.q{margin-bottom:3px}.opt span{font-size:12px}
.ln.a{height:auto;min-height:23px;color:#dc2626;font-weight:700;font-size:12px;line-height:23px}
svg text{font-family:P}'''
b=io.BytesIO(); segno.make('https://pjk5411.github.io/science/g1/force/lesson1.html?s=1&solo=1',error='m').save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
SEAL='data:image/svg+xml;base64,'+base64.b64encode((H.parent/'seal-blue-j3.svg').read_bytes()).decode()
RED='#dc2626'; BLUE='#2563eb'; GRN='#15803d'; GOLD='#a16207'; INK='#0f172a'
def arrow(x1,y1,x2,y2,c=RED,w=2.6):
    a=math.atan2(y2-y1,x2-x1); L=min(10,math.dist((x1,y1),(x2,y2))*.42); W=L*.5
    bx,by=x2-L*math.cos(a),y2-L*math.sin(a); px,py=-math.sin(a)*W,math.cos(a)*W
    return f'<line x1="{x1}" y1="{y1}" x2="{bx:.1f}" y2="{by:.1f}" stroke="{c}" stroke-width="{w}"/><path d="M{x2} {y2}L{bx+px:.1f} {by+py:.1f}L{bx-px:.1f} {by-py:.1f}Z" fill="{c}"/>'
def T(x,y,s,sz=11,c=INK,a='middle',w=700): return f'<text x="{x}" y="{y}" font-size="{sz}" fill="{c}" text-anchor="{a}" font-weight="{w}">{s}</text>'
def dot(x,y): return f'<circle cx="{x}" cy="{y}" r="2.8" fill="#111"/>'
def ghost(x,y,r,f): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="#475569" stroke-width="1" opacity=".35"/>'
def svg(w,h,s,st=''): return f'<svg viewBox="0 0 {w} {h}" style="{st}">{s}</svg>'
def fig_can():
    def body(x,d):
        s=f'<path d="M{x} 16 Q{x+19} 10 {x+38} 16 L{x+38} 28 Q{x+38-d} 42 {x+38} 56 L{x+38} 68 Q{x+19} 74 {x} 68 L{x} 56 Q{x+d} 42 {x} 28Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><ellipse cx="{x+19}" cy="16" rx="19" ry="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>'
        if d: s+=f'<path d="M{x+d*.6} 40l10 6M{x+38-d*.6} 38l-10 7M{x+d*.5} 47l8 -3" stroke="#64748b" stroke-width="1.2" fill="none"/>'
        return s
    return svg(160,84,body(14,0)+arrow(66,42,92,42,'#64748b',2)+body(108,14))
def fig_golf():
    ball=lambda x,o=1: f'<circle cx="{x}" cy="58" r="8" fill="#fff" stroke="#334155" stroke-width="1.6" opacity="{o}"/>'
    s='<path d="M4 67H156" stroke="#65a30d" stroke-width="3"/><path d="M8 8L30 52" stroke="#475569" stroke-width="3" fill="none"/><path d="M27 49q10 3 12 10q-2 8 -14 6q-4 -8 2 -16Z" fill="#94a3b8" stroke="#475569"/>'
    s+=ball(48)+ball(68,.45)+ball(99,.6)+ball(142)
    return svg(160,84,s+T(108,22,'같은 시간 간격',9.5,'#64748b'))
def base(x,y,o=1): return f'<g opacity="{o}"><circle cx="{x}" cy="{y}" r="8" fill="#fff" stroke="#334155" stroke-width="1.5"/><path d="M{x-4} {y-6}q4 6 0 12M{x+4} {y-6}q-4 6 0 12" stroke="#dc2626" stroke-width="1.2" fill="none"/></g>'
def fig_catch():
    s=base(12,42,.35)+base(54,42,.45)+base(84,42,.6)+base(103,42,.8)
    s+='<path d="M112 20q22 -12 34 6q8 18 -6 36q-12 12 -28 4q8 -6 6 -14q10 -8 0 -16q2 -10 -6 -16Z" fill="#b45309" stroke="#78350f" stroke-width="1.6"/><path d="M126 16q10 10 8 24M138 20q6 14 0 30" stroke="#78350f" stroke-width="1.2" fill="none"/>'
    s+=base(114,42)
    return svg(160,84,s+T(56,72,'같은 시간 간격',9.5,'#64748b'))
def fig_volley():
    def ball(cx,cy,rx,ry,o=1): return f'<g opacity="{o}"><ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#fde68a" stroke="#a16207" stroke-width="1.6"/><path d="M{cx-rx} {cy}q{rx} {-ry*.7} {2*rx} 0M{cx} {cy-ry}q{rx*.6} {ry} 0 {2*ry}" stroke="#a16207" stroke-width="1" fill="none"/></g>'
    s=ball(20,16,11,11,.4)+ball(46,34,11,11,.6)+ball(78,59,15,9)+ball(114,34,11,11,.6)+ball(140,16,11,11,.4)
    s+='<path d="M58 69h40" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/><path d="M56 56l-9 -4M100 56l9 -4M58 64h-11M98 64h11" stroke="#475569" stroke-width="1.3"/>'
    return svg(160,84,s+T(78,82,'치는 순간',9.5,'#64748b'))
def fig_arrow(ans):
    s='<circle cx="70" cy="62" r="26" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>'+arrow(70,62,250,62,RED,4)+dot(70,62)
    s+='<path d="M70 72L62 100" stroke="#94a3b8"/><path d="M262 66l20 22" stroke="#94a3b8"/><path d="M70 40V32H250V40M160 32V23" stroke="#64748b" fill="none"/>'
    def box(x,y,n,v,w=92): return f'<rect x="{x}" y="{y}" width="{w}" height="22" rx="5" fill="#fff" stroke="#93c5fd" stroke-width="1.4"/>'+T(x+5,y+9,n,8.5,BLUE,'start',800)+(T(x+w/2+3,y+16,v,12,RED,w=800) if ans else '')
    s+=box(14,101,'③','작용점')+box(248,89,'④','힘의 방향')+box(114,0,'⑤','힘의 크기')
    s+=T(62,136,'시작점',10.5,'#334155')+T(296,126,'화살표가 가리키는 쪽',10.5,'#334155')+T(160,46,'화살표의 길이',10.5,'#334155')
    return svg(350,140,s,'max-width:430px;margin:0 auto')
def grid(x0,y0,nx,ny,c=20):
    return ''.join(f'<path d="M{x0+i*c} {y0}v{ny*c}" stroke="#dbe3ef"/>' for i in range(nx+1))+''.join(f'<path d="M{x0} {y0+j*c}h{nx*c}" stroke="#dbe3ef"/>' for j in range(ny+1))
def fig_grid(ans):
    s=''
    for k,(lab,dx,dy,v) in enumerate([('(1) 오른쪽으로 5 N',100,0,'5칸'),('(2) 위쪽으로 3 N',0,-60,'3칸')]):
        x=k*180+10; s+=grid(x,18,8,5); s+=T(x+80,11,lab,12)
        px,py=(x+40,78) if k==0 else (x+80,98)
        s+=f'<circle cx="{px}" cy="{py}" r="9" fill="#e2e8f0" stroke="#475569"/>'
        if ans: s+=arrow(px,py,px+dx,py+dy,RED,3)+T(px+(dx/2 if dx else 26),py+(26 if dx else -28),v,12,RED)
        s+=dot(px,py)
    return svg(360,120,s,'max-width:520px;margin:0 auto')
def floor(y): return f'<path d="M8 {y}H232" stroke="#475569" stroke-width="3"/>'+''.join(f'<path d="M{14+i*16} {y+9}l8 -8" stroke="#94a3b8"/>' for i in range(14))
def crate(): return '<rect x="90" y="46" width="70" height="54" rx="3" fill="#fde7c0" stroke="#92400e" stroke-width="1.6"/>'
def fig_wrong():
    s=floor(101)+crate()
    s+=arrow(160,73,226,73,RED)+T(200,66,'당기는 힘',10.5,RED)
    s+=arrow(62,100,34,100,BLUE) if False else arrow(70,84,44,84,BLUE)+T(48,77,'마찰력',10.5,BLUE)
    s+=arrow(146,56,146,8,GRN)+T(150,14,'떠받치는 힘',10.5,GRN,'start')
    s+=arrow(104,66,104,128,GOLD)+T(98,126,'중력',10.5,GOLD,'end')
    return svg(240,134,s)
def fig_fix(ans):
    s=floor(101)+crate()
    if ans:
        s+=arrow(125,73,195,73,RED)+T(204,66,'당기는 힘',10.5,RED)+arrow(120,100,50,100,BLUE)+T(56,93,'마찰력',10.5,BLUE)
        s+=arrow(130,100,130,42,GRN)+T(136,38,'떠받치는 힘',10.5,GRN,'start')+arrow(120,73,120,131,GOLD)+T(112,129,'중력',10.5,GOLD,'end')
        s+=dot(125,73)+dot(120,73)+dot(130,100)+dot(120,100)
    else: s+=dot(125,73)
    return svg(240,134,s)
def bl(n,v,ans): return f'<span class="bl"><i>{n}</i>{"<b>"+v+"</b>" if ans else ""}</span>'
def sec(n,t,sub=''): return f'<div class="sec"><b>{n}</b><h2>{t}</h2><hr><span>{sub}</span></div>'
def why(ans,t): return f'<p class="why r">{t}</p>' if ans else ''
def ox(ans):
    items=[('힘이 작용하면 물체의 모양만 변한다.','X','운동 상태도 변해요.'),('움직이는 방향만 바뀌어도 물체에 힘이 작용한 것이다.','O','방향 변화도 운동 상태 변화예요.'),('힘은 크기만 알면 충분히 나타낼 수 있다.','X','작용점·방향·크기가 필요해요.'),('크기가 같은 힘이면 어디에, 어느 쪽으로 작용해도 효과가 같다.','X','작용점과 방향에 따라 달라요.')]
    out=''
    for i,(t,a,w) in enumerate(items,1):
        u=''.join(f'<u style="{"background:#dc2626;color:#fff;border-color:#dc2626" if ans and v==a else ""}">{v}</u>' for v in 'OX')
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r style=font-size:11px>{w}</span>" if ans else ""}</p>{u}</div>'
    return f'<div class="card">{out}</div>'
def cases(ans):
    out=''
    for k,t,f,a in [('A','캔을 세게 쥐었더니 찌그러졌다.',fig_can,[1,0]),('B','멈춰 있던 골프공을 쳤더니 빨라졌다.',fig_golf,[0,1]),('C','날아오는 야구공을 받았더니 느려졌다.',fig_catch,[0,1]),('D','배구공을 받아쳤더니 모양도 방향도 바뀌었다.',fig_volley,[1,1])]:
        ck=''.join(f'<span class="ck {"r" if ans and on else ""}">{"☑" if ans and on else "□"} {n}</span>' for on,n in zip(a,['모양 변화','운동 상태 변화']))
        out+=f'<div class="card"><p>{k}. {t}</p>{f()}{ck}</div>'
    return f'<div class="cases">{out}</div>'
def ln(n,ans,text=''):
    if not ans: return '<div class="ln"></div>'*n
    return f'<div class="ln a">{text}</div>'
def fig_motion(ans):
    s=''
    rows=[('힘 없음',[(0,0),(26,0),(52,0),(78,0),(104,0)],'빠르기와 방향 그대로',0),('뒤에서 밀기',[(0,0),(12,0),(30,0),(62,0),(104,0)],'빨라진다',1),
          ('앞에서 막기',[(0,0),(42,0),(74,0),(92,0),(104,0)],'느려진다',1),('옆에서 치기',[(0,16),(26,16),(52,16),(74,0),(96,-16)],'방향이 바뀐다',1)]
    for k,(lab,pts,res,blank) in enumerate(rows):
        x=k*135+14; s+=T(x+52,11,lab,11)
        for i,(a,b) in enumerate(pts): s+=f'<circle cx="{x+a}" cy="{42+b}" r="6" fill="#fde68a" stroke="#a16207" stroke-width="1.4" opacity="{.35+i*.16}"/>'
        s+=f'<rect x="{x-6}" y="66" width="118" height="20" rx="5" fill="#fff" stroke="#93c5fd"/>'
        if ans or not blank: s+=T(x+53,80,res,11,RED if blank else INK)
    return svg(540,88,s)
def page(ans):
    tag='교사용 · 정답과 풀이' if ans else '복습 학습지'
    foot=lambda p: f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px"></footer>'
    p1=f'''<section class="page"><header><div><div class="tag">중1 과학 · 힘 1 · {tag}</div><h1>힘의 표현</h1>
<p>① 과학에서 말하는 힘의 뜻을 설명할 수 있다.<br>② 힘의 작용점, 방향, 크기를 화살표로 나타낼 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
{sec('1','먼저 내 생각','맞으면 O, 틀리면 X')}{ox(ans)}
{sec('2','힘을 받으면 무엇이 변할까?','알맞은 곳에 모두 ✓')}{cases(ans)}
{sec('3','힘의 뜻')}
<div class="card" style="line-height:2.1">힘 : 물체의 {bl('①','모양',ans)} 이나 {bl('②','운동 상태',ans)} 를 변하게 하는 원인<br>운동 상태 = <b>빠르기</b>와 <b>운동 방향</b>　·　힘의 단위 : N (뉴턴)</div>
<div class="card fig"><h4>같은 시간 간격으로 본 공 — 어떻게 변했는지 네모에 쓰기</h4>{fig_motion(ans)}</div>
{sec('4','힘은 화살표로','빈칸 채우기')}
<div class="card fig">{fig_arrow(ans)}</div>{foot(1)}</section>'''
    p2=f'''<section class="page"><div class="top">힘의 표현 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('5','화살표 그리기','●에서 시작 · 1칸 = 1 N')}
<div class="card fig">{fig_grid(ans)}</div>
{sec('6','이상한 곳 고치기','일정한 빠르기로 끌려가는 상자')}
<div class="two eq"><div class="card fig"><h4>이상한 그림</h4>{fig_wrong()}</div><div class="card fig"><h4>바르게 다시 그리기</h4>{fig_fix(ans)}</div></div>
{why(ans,'마찰력은 바닥과 닿은 면에서 시작. 중력은 물체의 중심, 떠받치는 힘은 닿은 면, 당기는 힘은 중심을 지나게. 빠르기가 일정하므로 당기는 힘 = 마찰력, 중력 = 떠받치는 힘(길이 같게).')}
{sec('7','확인 문제')}
<div class="card"><h4 class="q">야구 방망이로 날아오는 공을 치는 순간에 대한 설명으로 옳지 <u class="w">않은</u> 것은?</h4><div class="opt">{"".join(f'<span class="{"r" if ans and i==2 else ""}">{t}</span>' for i,t in enumerate(['① 공에 힘이 작용한다.','② 공의 모양이 변한다.','③ 공의 운동 상태는 변하지 않는다.','④ 힘의 크기의 단위는 N이다.']))}</div>
{why(ans,'③ : 빠르기와 운동 방향이 바뀌므로 운동 상태가 변해요.')}</div>
<div class="card"><h4>1칸이 1 N인 모눈에 힘 A는 2칸, 힘 B는 6칸으로 그렸다.</h4>B의 크기는 {bl('⑥','6 N',ans)} 이고, A의 {bl('⑦','3',ans)} 배이다.</div>
<div class="card"><h4>서술　축구공을 발로 찼을 때 공에 나타나는 변화 두 가지를 <u class="w">힘의 뜻</u>과 관련지어 쓰시오.</h4>{ln(3,ans,"공이 찌그러져 모양이 변하고, 빠르기와 방향이 바뀌어 운동 상태가 변한다. 힘은 모양이나 운동 상태를 변하게 하기 때문이다.")}</div>
<div class="card"><h4>도전　같은 크기의 힘으로 문을 밀 때 손잡이 쪽과 경첩 쪽 중 어디가 열기 쉬울까? <u class="w">작용점</u>을 넣어 쓰시오.</h4>{ln(2,ans,"손잡이 쪽. 크기와 방향이 같아도 작용점이 경첩에서 멀면 문이 더 잘 돌아간다.")}</div>
{sec('8','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 힘을 받아 모양이나 운동 상태가 변한 예를 말할 수 있다.</p><p>□ 작용점·방향·크기를 화살표로 나타낼 수 있다.</p></div>
{foot(2)}</section>'''
    return p1+p2

if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    O=H.parent/'out'; O.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch(); g=b.new_page(viewport={'width':820,'height':1150},device_scale_factor=1.5)
        for ans,name in [(0,'basic'),(1,'basic-teacher')]:
            (O/f'f1-{name}.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{page(ans)}')
            g.goto((O/f'f1-{name}.html').as_uri()); g.wait_for_timeout(900)
            # 넘침(px)과 아래 여백(px)
            print(name,g.evaluate("""[...document.querySelectorAll('.page')].map(p=>{const f=p.querySelector('footer').getBoundingClientRect(),q=p.querySelector('footer').previousElementSibling.getBoundingClientRect();return [p.scrollHeight-p.clientHeight,Math.round(f.top-q.bottom)]})"""))
            for i,e in enumerate(g.query_selector_all('.page')): e.screenshot(path=str(O/f'f1-{name}-{i+1}.png'))
            g.pdf(path=str(O/f'f1-{name}.pdf'),prefer_css_page_size=True,print_background=True)
        b.close()

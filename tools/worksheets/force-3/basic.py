import segno, math, io
qr=segno.make('https://pjk5411.github.io/science/g1/force/lesson3.html?s=1&solo=1',error='m')
b=io.BytesIO(); qr.save(b,kind='svg',xmldecl=False,omitsize=True,border=0,dark='#0f172a'); QR=b.getvalue().decode()
BLUE='#2563eb'; INK='#0f172a'

def arrow(x1,y1,x2,y2,c=BLUE,w=2.4):
    a=math.atan2(y2-y1,x2-x1); L=8; W=4.4
    bx,by=x2-L*math.cos(a),y2-L*math.sin(a)
    px,py=-math.sin(a)*W,math.cos(a)*W
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{bx:.1f}" y2="{by:.1f}" stroke="{c}" stroke-width="{w}"/><path d="M{x2:.1f} {y2:.1f}L{bx+px:.1f} {by+py:.1f}L{bx-px:.1f} {by-py:.1f}Z" fill="{c}"/>'
def T(x,y,s,sz=11,c=INK,a='middle',w=600):
    return f'<text x="{x}" y="{y}" font-size="{sz}" fill="{c}" text-anchor="{a}" font-weight="{w}">{s}</text>'
def apple(x,y,k=1.0,dot=True):
    s=f'<g transform="translate({x} {y}) scale({k})"><path d="M0 -8C5 -13 14 -9 13 0C12 9 6 14 0 11C-6 14 -12 9 -13 0C-14 -9 -5 -13 0 -8Z" fill="#ef5350" stroke="#b71c1c" stroke-width="1"/><path d="M0 -8Q0 -13 3 -16" stroke="#6d4c41" stroke-width="1.8" fill="none"/><path d="M2 -13Q9 -18 12 -13Q7 -9 2 -13Z" fill="#43a047"/>'
    if dot: s+='<circle r="2.2" fill="#111"/>'
    return s+'</g>'
def earth(x,y,r):
    return f'''<g transform="translate({x} {y}) scale({r/100})"><circle r="100" fill="#cfe8ff" stroke="#2b6cb0" stroke-width="{120/r}"/>
<path d="M-70 -48C-52 -78 -12 -88 6 -72C14 -62 -6 -52 -10 -40C-16 -26 -38 -30 -44 -16C-52 0 -78 -8 -82 -20C-84 -30 -78 -38 -70 -48Z M28 12C48 -4 80 4 84 18C86 34 66 40 62 54C56 70 40 78 34 62C28 48 16 24 28 12Z M-40 34C-24 26 -12 40 -18 54C-24 68 -36 80 -46 68C-54 56 -54 42 -40 34Z" fill="#b7e0b0"/></g>'''

def fig_apples(answer=False):
    cx,cy,R=165,122,62
    s=earth(cx,cy,R)
    s+=f'<circle cx="{cx}" cy="{cy}" r="3.5" fill="{INK}"/>'+(T(cx,cy+18,'지구 중심',10.5) if answer else '')
    for n,(ang) in zip('가나다라',[-90,0,90,180]):
        ang=math.radians(ang-32)
        x,y=cx+101*math.cos(ang),cy+101*math.sin(ang)
        s+=apple(round(x,1),round(y,1))
        if answer: s+=arrow(x,y,cx+(101-52)*math.cos(ang),cy+(101-52)*math.sin(ang))
        ox,oy=cx+127*math.cos(ang),cy+127*math.sin(ang)
        s+=T(round(ox,1),round(oy+4,1),n,12.5,'#334155')
    return f'<svg viewBox="20 -8 290 262">{s}</svg>'

def fig_moon(answer=False):
    s=''
    for i,(x,name) in enumerate([(100,'지구에서'),(300,'달에서')]):
        s+=T(x,14,name,13,INK,'middle',800)
        # 5 px grid
        g=''.join(f'<line x1="{x-60+k*20}" y1="28" x2="{x-60+k*20}" y2="188" stroke="#e2e8f0"/>' for k in range(7))
        g+=''.join(f'<line x1="{x-60}" y1="{28+k*20}" x2="{x+60}" y2="{28+k*20}" stroke="#e2e8f0"/>' for k in range(9))
        s+=g
        s+=f'<rect x="{x-20}" y="28" width="40" height="40" rx="6" fill="#93a4bb" stroke="#475569" stroke-width="1.5"/><circle cx="{x}" cy="48" r="2.6" fill="#111"/>'
    s+=arrow(100,48,100,168)+T(108,128,'무게 58.8 N',11.5,BLUE,'start',800)
    if answer: s+=arrow(300,48,300,68,w=2.4)+T(310,80,'약 9.8 N',11.5,BLUE,'start',800)
    s+=f'<path d="M40 188Q100 180 160 188V200H40Z" fill="#9ccc8c"/><path d="M240 188Q300 180 360 188V200H240Z" fill="#c3c9d2"/>'
    s+=T(100,218,'질량 6 kg',12.5)
    s+=T(300,218,'질량 6 kg' if answer else '질량 (&#160;&#160;&#160;&#160;&#160;&#160;&#160;) kg',12.5)
    return f'<svg viewBox="0 0 400 228">{s}</svg>'

def balance(x,y,k=1):
    s=f'<g transform="translate({x} {y})"><path d="M-6 0H6L4 80H-4Z" fill="#475569"/><path d="M-28 88L-18 78H18L28 88Z" fill="#334155"/><rect x="-66" y="-4" width="132" height="7" rx="3" fill="#64748b"/><circle r="4" fill="#cbd5e1" stroke="#334155"/>'
    for sx in (-58,58):
        s+=f'<path d="M{sx} 2L{sx-20} 44M{sx} 2L{sx+20} 44" stroke="#94a3b8" stroke-width="1.4" fill="none"/><path d="M{sx-24} 44H{sx+24}Q{sx+18} 54 {sx} 54Q{sx-18} 54 {sx-24} 44Z" fill="#cbd5e1" stroke="#64748b"/>'
    for j in range(3): s+=f'<rect x="{-76+j*13}" y="30" width="11" height="14" rx="2" fill="#b08d57" stroke="#7a5c2e"/>'
    s+=f'<rect x="44" y="20" width="28" height="24" rx="4" fill="#93a4bb" stroke="#475569"/></g>'
    return s
def spring(x,frac):
    import math
    y0=30; end=y0+28+66*frac   # 처음 길이 28 + 늘어난 길이(지구 66, 달 11 = 1/6)
    turns=7; n=turns*30
    pts=[(x+9*math.sin(2*math.pi*turns*i/n), y0+(end-y0)*i/n+2.2*(1-math.cos(2*math.pi*turns*i/n))) for i in range(n+1)]
    ln='fill="none" stroke="#475569" stroke-linecap="round" stroke-linejoin="round"'
    s=f'<rect x="{x-24}" y="4" width="48" height="6" rx="3" fill="#334155"/><circle cx="{x}" cy="17" r="6" {ln} stroke-width="2.4"/><path d="M{x} 23V{y0}" {ln} stroke-width="2"/>'
    s+=f'<path d="M'+' L'.join(f'{a:.2f} {b:.2f}' for a,b in pts)+f'" {ln} stroke-width="1.8"/>'
    s+=f'<path d="M{x+25} {y0}V{y0+110}" stroke="#94a3b8" stroke-width="1.2"/>'
    for i in range(11): s+=f'<path d="M{x+25} {y0+i*11}h5" stroke="#94a3b8"/>'
    s+=f'<path d="M{x+10} {end:.1f}H{x+32}" stroke="#dc2626" stroke-width="2.4"/>'
    by=end+16
    s+=f'<path d="M{x} {end:.1f}v7q6 1 5 6q-2 5-8 2" {ln} stroke-width="2"/>'
    s+=f'<path d="M{x} {by-1:.1f}l-7 5h14z" {ln} stroke-width="1.8"/>'
    s+=f'<rect x="{x-18}" y="{by+4:.1f}" width="36" height="25" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>'
    s+=T(x,by+21,'6 kg',11,'#1e293b','middle',800)
    return s,end
def fig_balance():
    s=''
    for x,n in [(105,'지구에서'),(305,'달에서')]:
        s+=T(x,13,n,12.5,INK,'middle',800)+balance(x,34)+T(x,140,'분동 6 kg과 수평',11.5,'#334155')
    return f'<svg viewBox="0 0 410 148">{s}</svg>'
def fig_spring(answer):
    s=''
    for x,n,f,v in [(105,'지구에서',1.0,'58.8 N'),(305,'달에서',1/6,'약 9.8 N')]:
        a,end=spring(x,f); s+=a+T(x-58,20,n,12.5,INK,'middle',800)
        lab = v if (answer or n=='지구에서') else '(&#160;&#160;&#160;&#160;&#160;&#160;&#160;) N'
        s+=T(x+36,end+4,lab,12,'#dc2626','start',800)
    return f'<svg viewBox="0 0 410 172">{s}</svg>'

def bl(n,w=64,v=''): return f'<span class="bl" style="min-width:{w}px"><i>{n}</i>{"<b>"+v+"</b>" if v else ""}</span>'
def sec(n,t,sub=''): return f'<div class="sec"><b>{n}</b><h2>{t}</h2><hr><span>{sub}</span></div>'
import base64
SEAL='data:image/svg+xml;base64,'+base64.b64encode(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','seal-blue-j3.svg'),'rb').read()).decode()
def foot(p): return f'<footer><span>© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</span><span style="font-weight:800;color:#475569;white-space:nowrap">JAEVERSE · 궁금하게 · 이해하게 · 자기 것으로</span><b style="white-space:nowrap">{p} / 2쪽</b><img src="{SEAL}" alt="jaeverse" style="height:11px;width:auto;display:block"></footer>'
def ox(items,ans):
    out=''
    for i,(t,w) in enumerate(items,1):
        x=' class="on"' if ans else ''
        out+=f'<div class="ox"><em>{i}</em><p>{t}{f" <span class=r>{w}</span>" if ans else ""}</p><u>O</u><u{x}>X</u></div>'
    return out
def lines(n,text=''):
    return f'<div class="model" style="min-height:{n*25}px">{text}</div>' if text else '<div class="ln"></div>'*n
def why(ans,text): return f'<p class="key">{text}</p>' if ans else ''

def pick(ans,opts,k):
    return '　'.join((f'<b class=r>● {o}</b>' if ans and i==k else f'○ {o}') for i,o in enumerate(opts))
def pages(ans):
    p1=f'''<section class="page">
<header><div><div class="tag">중1 과학 · 힘 3 · {"교사용 · 정답과 풀이" if ans else "복습 학습지"}</div><h1>중력</h1>
<p>① 중력의 뜻과 방향을 설명할 수 있다.<br>② 질량과 무게를 구별하고 지구와 달에서의 무게를 비교할 수 있다.</p></div>
<div class="right"><div class="name">이름 <span></span></div><div class="qr">{QR}<small>시뮬레이션</small></div></div></header>
<div class="how">혼자 공부하는 순서 : <b>{"빨간 글씨가 정답과 풀이" if ans else "먼저 내 생각 고르기 → 그리고 채우기 → 정답과 풀이로 확인"}</b></div>
{sec('1','먼저 내 생각','')}
<div class="three">
<div class="card"><h4>같은 역기를 달에서 들면?</h4><span>{pick(ans,['더 쉽다','더 어렵다','같다'],0)}</span></div>
<div class="card"><h4>같은 힘으로 제자리에서 뛰면?</h4><span>{pick(ans,['더 높이','더 낮게','같다'],0)}</span>{why(ans,"달은 당기는 힘이 작아요")}</div>
<div class="card"><h4>달에 가면 내 질량은?</h4><span>{pick(ans,['그대로','줄어든다','늘어난다'],0)}</span>{why(ans,"물질의 양은 그대로")}</div></div>
{sec('2','사과는 어느 쪽으로 떨어질까?','직접 그리기')}
<div class="two">
<div class="card fig"><div class="do">✏️ 사과 <b>가~라</b>를 가만히 놓았어요. 각 사과의 <b>중심 ●에서 시작해</b> 중력의 방향을 화살표로 그려 보세요.</div>{fig_apples(ans)}{why(ans,"네 화살표가 모두 지구 중심을 향해요.")}</div>
<div class="card note"><h4>중력</h4><p>{bl(1,70,"지구" if ans else "")}가 물체를 당기는 힘</p><h4>중력의 방향</h4><p>지구 {bl(2,70,"중심" if ans else "")} 방향</p>
<h4>내가 그린 그림을 보고</h4><p>지구 반대편에 사는 사람에게 ‘아래’는 어느 쪽일까요?</p>{lines(3,"지구 중심 쪽. 지구 반대편에서도 ‘아래’는 지구 중심을 향해요." if ans else "")}</div></div>
{sec('3','달에 가면 무게는?','직접 그리기')}
<div class="two">
<div class="card fig"><div class="do">✏️ 화살표 길이는 무게를 나타내요. <b>달에서의 무게</b>를 화살표로 그려 보세요. (지구 화살표는 6칸)</div>{fig_moon(ans)}{why(ans,"6칸의 1/6은 1칸. 질량은 6 kg 그대로예요.")}</div>
<div class="card note"><h4>질량</h4><p>물체의 고유한 양 · 단위 kg<br>장소가 달라져도 {bl(3,100,"변하지 않아요" if ans else "")}</p>
<h4>무게</h4><p>물체에 작용하는 중력의 크기 · 단위 N<br>장소에 따라 {bl(4,100,"달라져요" if ans else "")}</p>
<h4>꼭 기억할 값</h4><p>지구에서 질량 1 kg인 물체의 무게는 약 {bl(5,50,"9.8" if ans else "")} N<br>달에서 무게는 지구에서의 약 {bl(6,50,"1/6" if ans else "")}</p></div></div>
{foot(1)}</section>'''

    p2=f'''<section class="page">
<div class="top">중력 <span>2쪽{" · 교사용" if ans else ""}</span></div>
{sec('4','저울로 재어 보면','같은 물체, 두 가지 저울')}
<div class="two eq">
<div class="card fig"><h4>양팔저울 · <em class="k">질량</em>을 재요</h4>{fig_balance()}<p class="why"><b>왜?</b> 달에서는 물체와 분동에 작용하는 중력이 똑같은 비율로 작아져서 그대로 수평이에요.</p></div>
<div class="card fig"><h4>용수철저울 · <em class="k">무게</em>를 재요</h4>{fig_spring(ans)}<p class="why"><b>왜?</b> 물체에 작용하는 중력이 클수록 용수철이 더 많이 늘어나요.</p></div></div>
{sec('5','계산 따라 하기','')}
<div class="three">
<div class="card ex"><h4>보기 · 지구에서 2 kg</h4><p>무게 = 2 × 9.8 = 19.6 N</p><p>달에서는 19.6 N의 1/6<br>→ 약 3.3 N</p></div>
<div class="card"><h4>지구에서 3 kg인 물체</h4><p>3 × 9.8 = {bl(7,60,"29.4" if ans else "")} N</p><p>달에 가져가면<br>약 {bl(8,60,"4.9" if ans else "")} N</p></div>
<div class="card"><h4>60 kg인 사람이 달에 가면</h4><p>질량 {bl(9,60,"60" if ans else "")} kg</p><p>무게 약 {bl(10,60,"98" if ans else "")} N</p></div></div>
{sec('6','문제로 확인하기','')}
<div class="card"><h4>지구에서 질량이 12 kg인 물체를 달에 가져가면?</h4><div class="opt"><span>① 질량 2 kg, 무게 약 19.6 N</span><span class="{"hit" if ans else ""}">② 질량 12 kg, 무게 약 19.6 N</span><span>③ 질량 12 kg, 무게 117.6 N</span><span>④ 질량 2 kg, 무게 117.6 N</span></div>{why(ans,"질량은 그대로, 무게는 12 × 9.8 = 117.6 N의 1/6 → 약 19.6 N")}</div>
<div class="card">{ox([('중력의 방향은 어디에서나 종이의 아래쪽이다.','지구 중심 쪽'),('질량의 단위는 N이다.','질량은 kg, 무게가 N'),('달에서는 물체에 중력이 작용하지 않는다.','작을 뿐, 작용해요')],ans)}</div>
<div class="card"><h4>서술　지구에서보다 달에서 역기를 들기 쉬운 까닭을 <u class="w">무게</u>와 <u class="w">중력</u>이라는 말을 써서 설명해 보세요.</h4>{lines(6,"(예시) 달의 중력은 지구의 약 1/6이어서 같은 역기라도 무게가 약 1/6로 작아지기 때문이다. 역기의 질량은 변하지 않는다." if ans else "")}</div>
{sec('7','스스로 점검','할 수 있으면 ✔')}
<div class="card chk"><p>□ 지구 어느 곳에서든 중력의 방향을 그릴 수 있다.</p><p>□ 질량과 무게의 차이를 친구에게 설명할 수 있다.</p><p>□ 질량을 보고 지구와 달에서의 무게를 구할 수 있다.</p></div>
{foot(2)}</section>'''
    return p1+p2

css='''@font-face{font-family:P;src:url(../.cache/PretendardVariable.woff2);font-weight:100 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:P,sans-serif;color:#0f172a;word-break:keep-all;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;padding:10mm 11mm 8mm;display:flex;flex-direction:column;gap:7px;overflow:hidden;position:relative;break-after:page}
header{display:flex;justify-content:space-between;background:#eff6ff;border-left:6px solid #2563eb;border-radius:12px;padding:10px 14px}
.tag{font-size:12px;font-weight:800;color:#2563eb}h1{font-size:34px;font-weight:900;line-height:1.15}header p{font-size:12.5px;line-height:1.6}
.right{display:flex;gap:14px;align-items:flex-start}.name{font-size:12px;font-weight:700}.name span{display:inline-block;width:92px;border-bottom:1.2px solid #94a3b8}
.qr{width:66px;text-align:center}.qr svg{width:66px;height:66px;display:block}.qr small{font-size:9px;font-weight:700}
.how{font-size:12px;background:#fef9c3;border-radius:8px;padding:6px 10px}
.sec{display:flex;align-items:center;gap:8px;margin-top:3px}.sec b{background:#2563eb;color:#fff;border-radius:6px;font-size:12px;min-width:22px;height:20px;display:flex;align-items:center;justify-content:center}
.sec h2{font-size:15.5px;font-weight:800}.sec hr{flex:1;border:0;border-top:1px solid #dbe3ef}.sec span{font-size:11px;color:#64748b;font-weight:600}
.card{border:1.2px solid #dbe3ef;border-radius:11px;padding:8px 11px;font-size:12.5px;line-height:1.55}
h4{font-size:13px;font-weight:800;margin-bottom:3px}.three{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
.two{display:grid;grid-template-columns:1.28fr 1fr;gap:7px}.two.eq{grid-template-columns:1fr 1fr}
.fig svg{width:100%;display:block;font-family:P}.two:not(.eq) .fig>svg[viewBox='20 -8 290 262']{width:86%;margin:0 auto}.do{background:#eff6ff;border-radius:8px;padding:5px 8px;font-size:12px;line-height:1.5}
.note h4{color:#1d4ed8;margin-top:7px}.note h4:first-child{margin-top:0}.note p{line-height:1.9}
.bl{display:inline-block;border:1.4px solid #93c5fd;border-bottom:2px solid #2563eb;border-radius:5px;height:23px;vertical-align:middle;position:relative;margin:0 3px}
.bl i{position:absolute;left:3px;top:0;font-size:9px;font-style:normal;font-weight:800;color:#2563eb;line-height:12px}
.ln{border-bottom:1.2px dashed #cbd5e1;height:25px}.top{display:flex;justify-content:space-between;font-size:17px;font-weight:900;border-bottom:2px solid #0f172a;padding-bottom:5px}.top span{font-size:11px;color:#64748b;align-self:flex-end}
em.k{font-style:normal;color:#2563eb}.why{font-size:11.5px;background:#f8fafc;border-radius:8px;padding:5px 8px;margin-top:5px}
.ex{background:#f1f5f9}.three .card p{line-height:1.9}.opt{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:3px}
.ox{display:flex;align-items:center;gap:8px;padding:3px 0;border-bottom:1px dashed #e2e8f0}.ox:last-child{border:0}.ox em{font-style:normal;color:#2563eb;font-weight:800}.ox p{flex:1}
.ox u{text-decoration:none;border:1.2px solid #cbd5e1;border-radius:6px;width:24px;height:21px;text-align:center;line-height:20px;font-weight:800;color:#64748b}
u.w{text-decoration:none;color:#2563eb}.chk p{line-height:2}
.ans .two{grid-template-columns:1fr 1.15fr;align-items:stretch}.ans .two>div{display:flex;flex-direction:column;gap:7px}.ans .two .card{flex:1}
.bl{text-align:center}.bl b{display:block;color:#dc2626;font-size:12.5px;line-height:22px;padding:0 8px 0 14px}.r{color:#dc2626;font-weight:800}.key{color:#dc2626;font-weight:700;font-size:11.5px;margin-top:3px}.model{color:#dc2626;font-weight:700;line-height:1.7;margin-top:4px}.ox u.on{background:#dc2626;color:#fff;border-color:#dc2626}.opt .hit{color:#dc2626;font-weight:800}.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.a{font-weight:800}.a i{display:inline-block;font-style:normal;font-size:10px;color:#2563eb;margin-right:6px}
footer{margin-top:auto;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #dbe3ef;padding-top:5px;font-size:9.5px;color:#64748b}
@media screen{body{background:#e8eef6}.page{background:#fff;margin:10px auto}}'''
OUT=__import__('pathlib').Path(__file__).resolve().parent.parent/'out'
for ans,name in [(0,'basic'),(1,'basic-teacher')]:
    (OUT/f'f3-{name}.html').write_text(f'<!doctype html><meta charset="utf-8"><style>{css}</style>{pages(ans)}')

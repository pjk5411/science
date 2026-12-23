import json
STYLE=open('lesson8.scenes.html').read().split('\n',1)[0]+'\n'
C='<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'
N=None
def card(s,col,title,body):
    return f'<div class="card st" data-s="{s}" style="padding:12px 22px"><div style="font-size:29px;line-height:1.42"><b style="color:{col}">{title}</b> {body}</div></div>'
def blank(s,no,ans,after):
    return f'<span style="white-space:nowrap"><span class="blank bk" data-s="{s}"><i class="no">{no}</i><b class="ans">{ans}</b></span>{after}</span>'
def scene(sid,title,tag,h1,cv,right,foot,script):
    return f'''
<section class="scene s-dark" id="sc-{sid}" data-title="{N} · {title}" data-sec="{N}">
  <div class="head"><div class="tag">{N} {tag}</div><h1>{h1}</h1></div>
  <canvas id="{cv}" class="abs" data-sc=".95" style="left:60px;top:236px;border-radius:18px"></canvas>
  <div class="abs" style="left:1150px;top:236px;width:690px;display:flex;flex-direction:column;gap:12px">
    {''.join(right)}
  </div>
  <div class="abs mute" style="left:170px;top:968px;width:1400px;font-size:23px;line-height:1.35">{foot}</div>
  {C}
  <div class="script">{script}</div>
</section>'''
def lab(sid,push,title,tag,h1,cv,steps,p,hint,answer,foot,script):
    return f'''
<section class="scene s-dark" id="sc-{sid}" data-title="{N} · {title}" data-sec="{N}" data-push="{push}">
  <div class="head"><div class="tag">{N} {tag}</div><h1>{h1}</h1></div>
  <canvas id="{cv}" class="abs pbx nonav" data-sc=".95" style="left:60px;top:236px;touch-action:none;border-radius:18px"></canvas>
  <div class="abs nonav" style="left:1150px;top:236px;width:690px;height:614px;display:flex;flex-direction:column;gap:12px">
    <div class="card" style="padding:12px 20px"><div class="mid" style="font-size:29px;line-height:1.4">{steps}</div></div>
    <div class="card" style="padding:8px 18px;flex:1;min-height:0;display:flex;flex-direction:column"><div style="display:flex;align-items:center;gap:10px"><div class="mute" style="font-size:27px;flex:1">관찰 기록</div><button class="btn ghost" id="{p}Re" style="font-size:24px;padding:6px 16px">처음으로</button><button class="btn ghost" id="{p}Clr" style="font-size:24px;padding:6px 16px">기록 지우기</button></div><div id="{p}Log" class="scroll" style="flex:1;min-height:0;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;margin-top:6px;padding-right:4px"></div></div>
    <div class="hintstack"><div class="card st" data-s="2" style="padding:10px 18px"><div style="font-size:27px;line-height:1.35">{answer}</div></div><div class="card st" data-s="1" style="padding:10px 18px"><div style="font-size:27px;line-height:1.35">{hint}</div></div></div>
  </div>
  <div class="abs mute" style="left:170px;top:968px;width:1390px;font-size:23px;line-height:1.35">{foot}</div>
  {C}
  <div class="script">{script}</div>
</section>'''
def sims(n, head_title, core_note, labs, draw):
    s8=open('lesson8.sims.js').read()
    head=s8[:s8.index('var G8 = LT8;')]
    head=head.replace('빛과 파동 8차시 「파동이 실어 나르는 것」',f'빛과 파동 {n}차시 「{head_title}」').replace('lt8-core.js 의 LT8.createFloat · createEcho.',core_note)
    a=head.index("bindLab('sc-float'"); b=head.index('}catch',a)
    open(f'lesson{n}.sims.js','w').write(head[:a]+labs+head[b:]+draw)
COMMON_DRAW='''function bg(c, w, h, a, b) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a || '#0c1824'); g.addColorStop(1, b || a || '#0c1824'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function arcs(c, x, y, t, a0, a1, R, col, n) { c.save(); c.strokeStyle = col; c.lineWidth = 6; for (var i = 0; i < n; i++) { var r = ((t * 90 + i * R / n) % R) + 14; c.globalAlpha = Math.max(0, 1 - r / (R + 14)); c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); } c.restore(); }
function wv(c, x0, x1, mid, A, cyc, ins, ph, col, lw) { c.strokeStyle = col || '#59c8ff'; c.lineWidth = lw || 6; c.lineJoin = 'round'; c.beginPath(); for (var x = x0; x <= x1; x += 2) { var y = mid - A * LT9.shape(ins || 'fork', cyc * (x - x0) / (x1 - x0) - (ph || 0)); if (x > x0) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
function endBg(c, w, h) { c.fillStyle = '#05070c'; c.fillRect(0, 0, w, h); }
'''

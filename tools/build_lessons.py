"""g1/force/index.html 원본에서 힘의 작용 2~7차시 수업 화면(lessonN.html)과 문항 파일(force-N.items.js)을 만든다.

차시마다: 표지(생각 열기) → 입장 → O/X 수업 전 → 오늘의 질문 → 원본 장면 + 학생 활동 → 서술·도전 → O/X 수업 후 → 정리
원본의 사진(base64)·시뮬레이션·엔진은 그대로 쓰고, 학생에게 보낼 활동(data-push)과 결과 칸(.lv)을 더한다."""
import json, re, sys
from games_scene import game_scene, SCRIPT_TAG
import illust_patch
import force8

SRC, OUTDIR, V = (sys.argv[1:4] + ['', '', ''])[:3] if __name__ == '__main__' else (__import__('os').environ['FORCE_SRC'], '', '')
s = open(SRC, encoding='utf-8').read()
COPY = '<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'
ESC = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

# ---------- 원본 조각 ----------
head = s[:s.index('</style>')]
pre_stage = s[s.index('<body>'):s.index('<div id="stage">') + len('<div id="stage">')]
tail_start = s.index('<div id="kw"></div>')
script_start = s.index('<script>', tail_start)
chrome = s[tail_start:script_start]
script = s[script_start:s.index('</script>', script_start) + len('</script>')]
sections = re.findall(r'(?:<!-- =+[^>]*=+ -->\s*)?<section.*?</section>', s, flags=re.S)

def orig(key):
    for x in sections:
        if ('id="%s"' % key) in x or ('data-title="%s"' % key) in x:
            return fix_scene(x)
    raise SystemExit('장면 없음: ' + key)

engine = script[:script.index('/* 0. 풍선 */')]
engine = engine.replace("function ui(){\n", "function ui(){\n  (window.LESSON&&window.LESSON.onChange||[]).forEach(function(f){try{f(cur,step)}catch(e){console.error(e)}});\n", 1)
assert 'LESSON.onChange' in engine
engine = engine.replace("(i<3?'시작':'정리')", "(i<4?'시작':'정리')")
body = script[script.index('/* 0. 풍선 */'):script.index('/* ---------- 시작')]
blocks = re.split(r'(?m)^(?=/\* [0-9A-Za-z])', body)
# 장면이 없는 시뮬레이션이 오류를 내도 나머지는 돌아가도록 블록마다 감쌈
safe_blocks = ''.join('try{\n%s\n}catch(e){console.warn("sim block skipped",e&&e.message)}\n' % b for b in blocks if b.strip())
MOTION_JS = r"""/* 7. 힘과 운동 · 힘을 계속 받는 공 (실시간) */
(function(){
  var sv=$('#motionSvg'),mode='none',rf=0,P=null;
  var V0=220, X0=70, Y0=430, DT=0.25;
  /* 힘 크기에 따른 가속도(px/s²) · same/opp/obl은 힘의 방향이 일정, perp는 항상 운동 방향과 수직 */
  var A={none:0,same:120,opp:90,perp:285,obl:150};
  var INFO={none:'힘이 없으면 점 사이 간격이 일정해요 → 같은 빠르기로 같은 방향으로 계속 운동해요.',
    same:'힘이 운동 방향으로 계속 작용 → 점 사이 간격이 점점 넓어져요. 속력이 빨라지고 방향은 그대로.',
    opp:'힘이 운동 반대 방향으로 계속 작용 → 간격이 점점 좁아지다 멈춰요. 속력이 느려지고 방향은 그대로.',
    perp:'힘이 항상 운동 방향과 수직(원의 중심 쪽)으로 작용 → 점 사이 간격은 일정하고 운동 방향만 계속 바뀌어요. 예) 쥐불놀이 깡통, 줄에 매달아 돌리는 공',
    obl:'힘이 운동 방향과 비스듬히 계속 작용 → 간격도 넓어지고 방향도 휘어져요. 속력과 운동 방향이 모두 변해요.'};
  function acc(b){var a=A[mode];if(!a)return [0,0];
    if(mode==='same')return [a,0]; if(mode==='opp')return [-a,0];
    if(mode==='obl')return [a*Math.SQRT1_2,-a*Math.SQRT1_2];
    var sp=Math.hypot(b.vx,b.vy)||1;return [a*b.vy/sp,-a*b.vx/sp]}
  function draw(){var s='';
    /* 범례: 화살표 글자는 공 근처에 쓰지 않아 겹치지 않게 */
    s+=AR(40,600,150,600,G,6)+TX(162,609,'공의 운동 방향 (화살표 길이 = 빠르기)',G,24,'start');
    s+=AR(640,600,750,600,B,9)+TX(762,609,'공이 받는 힘',B,24,'start');
    if(!P){sv.innerHTML=s;return}
    var b=P.b,a=acc(b),am=Math.hypot(a[0],a[1]),sp=Math.hypot(b.vx,b.vy);
    if(mode==='perp'&&am>0){var Rr=sp*sp/am,cxx=b.x+a[0]/am*Rr,cyy=b.y+a[1]/am*Rr;   /* 원의 중심 쪽으로 당기는 줄(쥐불놀이처럼) */
      s+='<circle cx="'+cxx+'" cy="'+cyy+'" r="6" fill="#8e8e93"/><line x1="'+cxx+'" y1="'+cyy+'" x2="'+b.x+'" y2="'+b.y+'" stroke="#8e8e93" stroke-width="2" stroke-dasharray="6 6"/>'+TX(cxx,cyy+30,'원의 중심','#8e8e93',20)}
    P.pts.forEach(function(p,i){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="16" fill="#FF9F43" opacity=".45"/>'});
    s+='<circle cx="'+b.x+'" cy="'+b.y+'" r="22" fill="#FF9F43"/>';
    /* 힘 화살표: 공(작용점)에서 시작, 크기는 일정. 운동 방향과 나란하면 옆으로 비켜 그려 겹치지 않게 */
    if(am>0&&!P.stop){var ux=a[0]/am,uy=a[1]/am,off=0,nx=0,ny=0;
      if(sp>1&&Math.abs(ux*b.vy/sp-uy*b.vx/sp)<.3){nx=-b.vy/sp;ny=b.vx/sp;off=-34}
      var fx=b.x+nx*off,fy=b.y+ny*off;
      s+=AR(fx,fy,fx+ux*100,fy+uy*100,B,8)+(function(){var lx,ly;if(off){lx=fx+ux*55+(fx-b.x)*.8;ly=fy+uy*55+(fy-b.y)*.8}else{var qx=-uy,qy=ux;if(qx*b.vx+qy*b.vy>0){qx=-qx;qy=-qy}lx=fx+ux*55+qx*28;ly=fy+uy*55+qy*28}return TX(lx,ly+8,'힘',B,24)})()}
    /* 운동 방향 화살표: 길이 = 빠르기(속력) */
    if(sp>1)s+=AR(b.x,b.y,b.x+b.vx*.3,b.y+b.vy*.3,G,5);
    sv.innerHTML=s}
  function step(dt){var b=P.b;var n=8,h=dt/n;
    for(var k=0;k<n;k++){if(P.stop)break;var a=acc(b);b.vx+=a[0]*h;b.vy+=a[1]*h;
      if(mode==='opp'&&b.vx<=0){b.vx=0;b.vy=0;P.stop=true}
      b.x+=b.vx*h;b.y+=b.vy*h;b.t+=h;
      if(mode==='perp'){var th=Math.atan2(-b.vy,b.vx);P.turn=Math.max(P.turn,th<0?th+2*Math.PI:th)}
      if(b.t-P.last>=DT-1e-9){P.last=b.t;P.pts.push([b.x,b.y])}}}
  function loop(t){var dt=Math.min(.05,(t-(P.lt||t))/1000);P.lt=t;step(dt);draw();var b=P.b;
    var end=P.stop||b.x+b.vx*.3>1085||b.x<20||b.y+b.vy*.3<12||b.y<40||b.y>560||(mode==='perp'&&P.turn>4.9)||b.t>7;
    if(!end)rf=requestAnimationFrame(loop);else{rf=0;$('#motionRes').textContent=INFO[mode]}}
  function run(){cancelAnimationFrame(rf);var x0=mode==='perp'?400:X0;P={b:{x:x0,y:Y0,vx:V0,vy:0,t:0},pts:[[x0,Y0]],last:0,stop:false,turn:0,lt:0};
    $('#motionRes').textContent='공이 움직이는 중… 점은 0.25초마다 찍은 공의 위치예요.';rf=requestAnimationFrame(loop)}
  $('#mBtns').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;mode=b.dataset.m;$$('button',$('#mBtns')).forEach(function(x){x.classList.toggle('sel',x===b)});run()});
  reg('sc-motion',{enter:function(){P=null;draw();$('#motionRes').textContent='단추를 눌러 공에 힘을 계속 줘 보세요.'},leave:function(){cancelAnimationFrame(rf);rf=0}});
})();"""
RULER = [("var s=(performance.now()-t0)/1000,d=.5*980*s*s;", "var s=(performance.now()-t0)/1000,d=.5*980*s*s;if(s<0.1){reset();res.textContent='너무 빨라요! 사람의 반응 시간은 0.1초보다 길어서, 미리 누른 것으로 봐요. (기회 1번 사용)';window.__rulerResult&&window.__rulerResult(null);return}"),
         ("if(st==='wait'){reset();res.textContent='반칙! 미리 움찔했어요.'}", "if(st==='wait'){reset();res.textContent='반칙! 미리 움찔했어요. (기회 1번 사용)';window.__rulerResult&&window.__rulerResult(null)}"),
         ("$('#gameBtn').addEventListener('click',function(){reset();", "$('#gameBtn').addEventListener('click',function(){if(window.__rulerBlock&&window.__rulerBlock())return;reset();"),
         ("else if(st==='fall'){st='idle';res.textContent='놓쳤어요! 30 cm로 기록.'}", "else if(st==='fall'){st='idle';res.textContent='놓쳤어요! 30 cm로 기록.';window.__rulerResult&&window.__rulerResult(30)}"),
         ("res.innerHTML=d>30?'놓쳤어요! 30 cm로 기록.':'잡았다! <span style=\"color:var(--ang)\">'+d.toFixed(1)+' cm</span> · 반응 시간 약 '+s.toFixed(2)+'초'}});",
          "res.innerHTML=d>30?'놓쳤어요! 30 cm로 기록.':'잡았다! <span style=\"color:var(--ang)\">'+d.toFixed(1)+' cm</span> · 반응 시간 약 '+s.toFixed(2)+'초';window.__rulerResult&&window.__rulerResult(Math.min(30,+d.toFixed(1)))}});")]
for a, b in RULER:
    assert a in safe_blocks, a[:60]
    safe_blocks = safe_blocks.replace(a, b, 1)
# 7차시 힘과 운동: 힘을 '계속' 받는 공의 운동을 실시간으로 (다중 섬광 점)
_ms = safe_blocks.index('/* 7. 힘과 운동 */'); _me = safe_blocks.index("reg('sc-motion',{enter:draw});\n})();", _ms) + len("reg('sc-motion',{enter:draw});\n})();")
safe_blocks = safe_blocks[:_ms] + MOTION_JS + safe_blocks[_me:]
start = script[script.index('/* ---------- 시작'):]
start = start.replace('var m=location.hash', "window.LESSON={show:show,next:next,prev:prev,scenes:scenes,title:title,onChange:[],get cur(){return cur},get step(){return step}};\nvar m=location.hash")
assert 'window.LESSON=' in start

# ---------- 장면 틀 ----------
def cover(L):
    return f'''<!-- ============ 표지 ============ -->
<section class="scene s-black" id="sc-cover{L['n']}" data-title="표지 · {L['n']}차시 {L['name']}">
  <div class="abs" style="left:120px;top:150px;width:1680px">
    <div class="mid mute">과학 1학년 · V. 힘의 작용 · {L['n']}차시</div>
    <div style="font-size:150px;font-weight:700;letter-spacing:-.03em;line-height:1.1;margin-top:30px">{L['name']}</div>
  </div>
  <div class="abs card" style="left:120px;top:640px;width:1680px;padding:40px 48px">
    <div class="mid mute">생각 열기</div>
    <div class="big" style="margin-top:12px;font-size:50px;color:#FFD60A">{L['hook']}</div>
  </div>
  {COPY}
  <div class="script">{L['hook_script']}</div>
</section>
'''

def join():
    return f'''<!-- ============ 입장 ============ -->
<section class="scene s-black" id="sc-join" data-title="입장 · 태블릿으로 들어와요">
  <div class="head"><div class="tag">수업 입장</div><h1>태블릿으로 들어와요</h1></div>
  <div class="abs" style="left:120px;top:250px;width:520px;height:520px;padding:30px;background:#fff;border-radius:24px"><img id="joinQr" alt="입장 QR 코드" style="width:460px;height:460px;visibility:hidden"></div>
  <div class="abs" style="left:740px;top:250px;width:1060px">
    <div class="mid mute">입장 코드</div>
    <div id="joinCode" style="font-size:220px;font-weight:700;letter-spacing:.08em;line-height:1.05">----</div>
    <div class="mid" id="joinUrl" style="margin-top:16px;color:var(--acc)"></div>
    <div class="big" style="margin-top:40px"><span id="joinCount">0</span>명 들어왔어요</div>
    <div class="mid mute" id="joinHint" style="margin-top:14px"></div>
  </div>
  <div class="abs mid mute" style="left:120px;top:820px;width:1680px">질문은 언제든 태블릿의 「질문하기」로 보내요. TV에는 이름 없이 떠요.</div>
  {COPY}
  <div class="script">태블릿을 켜고 QR을 찍거나 주소로 들어오세요. 입장 코드 4자리와 학번을 넣으면 돼요. 궁금한 게 생기면 「질문하기」로 보내 주세요.</div>
</section>
'''

def ox(L, post):
    st = L['ox']
    rows = ''
    for i, (t, a) in enumerate(st):
        rows += ('<div class="card" style="padding:22px 36px;margin-bottom:18px"><div class="mid" style="display:flex;gap:18px;align-items:baseline">'
                 '<b style="color:var(--acc)">%d</b><span style="flex:1">%s</span>%s</div><div class="lv" data-i="%d"></div></div>') % (
            i + 1, ESC(t), ('<span class="qa acc" style="font-size:40px">%s</span>' % ('O' if a else 'X')) if post else '', i)
    ans = ', '.join('%d번 %s' % (i + 1, 'O' if a else 'X') for i, (t, a) in enumerate(st))
    if post:
        return f'''<!-- ============ 내 생각 점검 (수업 후) ============ -->
<section class="scene s-light" id="sc-ox-post" data-title="내 생각 점검 · 수업 후" data-push="ox-post">
  <div class="head"><div class="tag">0 내 생각 점검 · 수업 후 (활동지 0번)</div><h1>이제 다시 풀어 볼까요?</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">{rows}</div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">수업 처음에 풀었던 문장을 다시 풀어 봐요. 태블릿으로 제출하고 활동지 「수업 후」 칸에도 표시해요. (결과 보기를 누르면 수업 전과 비교돼요.) 정답은 {ans}.</div>
</section>
'''
    return f'''<!-- ============ 내 생각 점검 (수업 전) ============ -->
<section class="scene s-light" id="sc-ox-pre" data-title="내 생각 점검 · 수업 전" data-push="ox-pre">
  <div class="head"><div class="tag">0 내 생각 점검 · 수업 전 (활동지 0번)</div><h1>O일까, X일까?</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">{rows}</div>
  {COPY}
  <div class="script">오늘 배울 내용을 미리 생각해 봐요. 정답을 맞히는 게 목적이 아니에요. 지금 생각 그대로 태블릿에서 O, X를 골라 주세요. 활동지 0번 「수업 전」 칸에도 표시해요.</div>
</section>
'''

# 7차시 번호 빈칸 정리 장면 (2026-12-22)
SUM7 = '<!-- ============ 7. 정리 · 힘의 방향과 운동 ============ -->\n<section class="scene s-light" id="sc-sum7" data-title="7 · 정리 · 힘의 방향과 운동" data-sec="7">\n  <div class="head"><div class="tag">7 힘과 운동 · 정리</div><h1>힘의 방향이 다르면 무엇이 달라질까?</h1></div>\n  <div class="abs" style="left:120px;top:240px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px"><div class="card st" data-s="1" style="padding:26px 30px;height:745px"><div class="big" style="font-size:44px">나란한 방향</div><svg viewBox="0 0 460 270" width="100%" height="300" style="display:block;margin:22px 0 26px;border-radius:12px;background:#f5f5f7"><circle cx="30" cy="70" r="13" fill="#E8820C"/><circle cx="58" cy="70" r="13" fill="#E8820C"/><circle cx="110" cy="70" r="13" fill="#E8820C"/><circle cx="188" cy="70" r="13" fill="#E8820C"/><circle cx="292" cy="70" r="13" fill="#E8820C"/><circle cx="422" cy="70" r="13" fill="#E8820C"/><line x1="200" y1="30" x2="278" y2="30" stroke="#1A66D9" stroke-width="5"/><polygon points="290,30 278,36 278,24" fill="#1A66D9"/><text x="304" y="38" font-size="24" fill="#6e6e73">힘</text><circle cx="30" cy="185" r="13" fill="#E8820C"/><circle cx="160" cy="185" r="13" fill="#E8820C"/><circle cx="264" cy="185" r="13" fill="#E8820C"/><circle cx="342" cy="185" r="13" fill="#E8820C"/><circle cx="394" cy="185" r="13" fill="#E8820C"/><circle cx="422" cy="185" r="13" fill="#E8820C"/><line x1="290" y1="145" x2="212" y2="145" stroke="#1A66D9" stroke-width="5"/><polygon points="200,145 212,139 212,151" fill="#1A66D9"/><text x="304" y="153" font-size="24" fill="#6e6e73">힘</text><text x="20" y="112" font-size="24" fill="#6e6e73">운동 방향과 같은 방향 →</text><text x="20" y="228" font-size="24" fill="#6e6e73">운동 방향과 반대 방향 →</text></svg><div class="big" style="font-size:36px;line-height:2">운동 방향과 같은 힘<br>점점 <span style="white-space:nowrap"><span class="blank bk" data-s="1"><i class="no">28</i><b class="ans">빨라진다</b></span></span><br>반대 방향의 힘<br>점점 <span style="white-space:nowrap"><span class="blank bk" data-s="1"><i class="no">29</i><b class="ans">느려진다</b></span></span></div></div><div class="card st" data-s="2" style="padding:26px 30px;height:745px"><div class="big" style="font-size:44px">수직 방향</div><svg viewBox="0 0 460 270" width="100%" height="300" style="display:block;margin:22px 0 26px;border-radius:12px;background:#f5f5f7"><circle cx="325" cy="125" r="13" fill="#E8820C"/><circle cx="303" cy="186" r="13" fill="#E8820C"/><circle cx="246" cy="219" r="13" fill="#E8820C"/><circle cx="183" cy="207" r="13" fill="#E8820C"/><circle cx="141" cy="157" r="13" fill="#E8820C"/><circle cx="141" cy="93" r="13" fill="#E8820C"/><circle cx="182" cy="43" r="13" fill="#E8820C"/><circle cx="246" cy="31" r="13" fill="#E8820C"/><circle cx="303" cy="64" r="13" fill="#E8820C"/><circle cx="230" cy="125" r="6" fill="#8e8e93"/><line x1="312" y1="125" x2="270" y2="125" stroke="#1A66D9" stroke-width="5"/><polygon points="258,125 270,119 270,131" fill="#1A66D9"/><line x1="230" y1="43" x2="230" y2="85" stroke="#1A66D9" stroke-width="5"/><polygon points="230,97 224,85 236,85" fill="#1A66D9"/><text x="214" y="155" font-size="24" fill="#6e6e73">중심</text></svg><div class="big" style="font-size:36px;line-height:2"><span style="white-space:nowrap"><span class="blank bk" data-s="2"><i class="no">30</i><b class="ans">속력</b></span>은</span> 그대로<br><span style="white-space:nowrap"><span class="blank bk" data-s="2"><i class="no">31</i><b class="ans">운동 방향</b></span>만</span> 변한다</div></div><div class="card st" data-s="3" style="padding:26px 30px;height:745px"><div class="big" style="font-size:44px">비스듬한 방향</div><svg viewBox="0 0 460 270" width="100%" height="300" style="display:block;margin:22px 0 26px;border-radius:12px;background:#f5f5f7"><circle cx="40" cy="205" r="13" fill="#E8820C"/><circle cx="115" cy="141" r="13" fill="#E8820C"/><circle cx="190" cy="105" r="13" fill="#E8820C"/><circle cx="265" cy="97" r="13" fill="#E8820C"/><circle cx="340" cy="117" r="13" fill="#E8820C"/><circle cx="415" cy="165" r="13" fill="#E8820C"/><line x1="115" y1="158" x2="115" y2="184" stroke="#1A66D9" stroke-width="5"/><polygon points="115,196 109,184 121,184" fill="#1A66D9"/><line x1="190" y1="122" x2="190" y2="148" stroke="#1A66D9" stroke-width="5"/><polygon points="190,160 184,148 196,148" fill="#1A66D9"/><line x1="265" y1="114" x2="265" y2="140" stroke="#1A66D9" stroke-width="5"/><polygon points="265,152 259,140 271,140" fill="#1A66D9"/></svg><div class="big" style="font-size:36px;line-height:2">속력과 운동 방향이<br>모두 변한다</div></div></div>\n  @@COPY@@\n  <div class="script">힘의 방향과 운동을 정리해요. 점은 같은 시간 간격으로 찍은 공의 위치이고, 파란 화살표는 힘이에요. (1단계) 힘이 운동 방향과 같으면 점 사이가 점점 넓어지며 빨라지고, 반대면 점점 좁아지며 느려져요. (2단계) 힘이 운동 방향과 수직이면 속력은 그대로이고 운동 방향만 변해요. (3단계) 비스듬하면 속력과 운동 방향이 모두 변해요.</div>\n</section>\n'

def goal(L):
    g1, g2 = L['goals']
    return f'''<!-- ============ 오늘의 질문 ============ -->
<section class="scene s-gray" id="sc-goal" data-title="오늘의 질문 · 학습 목표">
  <div class="head"><div class="tag">오늘의 질문</div><h1>오늘 수업이 끝나면 이것을 알 수 있어요</h1></div>
  <div class="abs card" style="left:120px;top:290px;width:1680px;padding:40px 48px"><div class="big" style="font-size:52px">{L['question']}</div></div>
  <div class="abs card st" data-s="1" style="left:120px;top:520px;width:820px"><div class="mute mid">학습 목표 1</div><div class="big" style="margin-top:10px">{g1}</div></div>
  <div class="abs card st" data-s="2" style="left:980px;top:520px;width:820px"><div class="mute mid">학습 목표 2</div><div class="big" style="margin-top:10px">{g2}</div></div>
  {COPY}
  <div class="script">오늘의 질문은 이거예요. {L['question']} (1단계) 첫째, {g1} (2단계) 둘째, {g2}</div>
</section>
'''

def predict_scene(L, pid, it):
    rows = ''
    for c in it['cards']:
        rows += ('<div class="card" style="padding:22px 36px;margin-bottom:18px"><div class="mid" style="display:flex;gap:18px;align-items:baseline">'
                 '<b style="color:var(--acc)">%s</b><span style="flex:1">%s</span><span class="qa acc">%s</span></div><div class="lv" data-k="%s"></div></div>') % (
            c['k'], ESC(c['t']), ESC(' · '.join(it.get('short', {}).get(o, o) for o in c['a'])), c['k'])
    return f'''<!-- ============ 예상하기 ============ -->
<section class="scene s-light" id="sc-{pid}" data-title="{L['n']} · {it['scene_title']}" data-sec="{L['n']}" data-push="{pid}">
  <div class="head"><div class="tag">{L['n']} {L['name']} · 예상하기 (활동지 2번)</div><h1>{it['h1']}</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">{rows}</div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">{it['script']}</div>
</section>
'''

def choice_scene(L, qid, it):
    opts = ''.join('<div class="opt sm">%s%s<span class="lv" style="position:absolute;right:150px;top:0;font-size:28px;color:var(--mute)" data-i="%d"></span></div>' % (
        ESC(c), '<span class="hl qa"></span><span class="mark qa">정답</span>' if i == it['a'] else '', i) for i, c in enumerate(it['choices']))
    return f'''<!-- ============ 확인 문제 ============ -->
<section class="scene s-dark" id="sc-{qid}" data-title="{L['n']} · {it['scene_title']}" data-sec="{L['n']}" data-push="{qid}">
  <div class="head"><div class="tag">확인 문제 (활동지 5번)</div><h1>{it['h1']}</h1></div>
  <div class="abs" style="left:120px;top:236px;width:1680px;font-size:38px;line-height:1.5">{ESC(it['guide'])}</div>
  <div class="abs" style="left:120px;top:400px;width:1100px;display:flex;flex-direction:column;gap:14px">{opts}</div>
  <div class="abs card qa" style="transition-delay:.4s;left:1280px;top:400px;width:520px;padding:30px 36px"><div class="mid" style="line-height:1.7">{it['explain']}</div></div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">{it['script']}</div>
</section>
'''

def numbers_scene(L, qid, it):
    ans = '<br>'.join('%s = <b class="qa acc">%s %s</b>' % (ESC(f['label']), f['a'], ESC(f['unit'])) for f in it['fields'])
    lvs = ''.join('<div class="lv" data-i="%d"></div>' % i for i in range(len(it['fields'])))
    return f'''<!-- ============ 적용 문제 ============ -->
<section class="scene s-dark" id="sc-{qid}" data-title="{L['n']} · {it['scene_title']}" data-sec="{L['n']}" data-push="{qid}">
  <div class="head"><div class="tag">확인 문제 · 적용 (활동지 5번)</div><h1>{it['h1']}</h1></div>
  <div class="abs" style="left:120px;top:250px;width:1680px;font-size:38px;line-height:1.5">{ESC(it['guide'])}</div>
  <div class="abs card" style="left:120px;top:470px;width:1000px;padding:36px 44px"><div class="mid" style="line-height:2">{ans}</div>{lvs}</div>
  <div class="abs card qa" style="transition-delay:.4s;left:1180px;top:470px;width:620px;padding:30px 36px"><div class="mid" style="line-height:1.7">{it['explain']}</div></div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  {COPY}
  <div class="script">{it['script']}</div>
</section>
'''

def one_newton_scene(L):
    rows = ''.join('<div class="onrow"><span class="nm">%s</span><button class="btn ghost" data-dn="%d" aria-label="%s 빼기">−</button><span class="cnt" id="onC%d">0</span><button class="btn ghost" data-up="%d" aria-label="%s 더하기">+</button></div>' % (n, i, n, i, i, n) for i, (n, g) in enumerate(OBJS))
    return f'''<!-- ============ 1 N 만들어 보기 ============ -->
<style>
#sc-1n .onrow{{display:grid;grid-template-columns:1fr 76px 70px 76px;align-items:center;gap:10px;margin-top:10px;font-size:34px}}
#sc-1n .onrow .btn{{padding:4px 0;font-size:38px;line-height:1.1}}
#sc-1n .onrow .cnt{{text-align:center;font-weight:700;font-size:38px}}
#sc-1n #onIn{{width:170px;font-size:38px;padding:6px 12px;border-radius:12px;border:2px solid var(--mute);background:transparent;color:var(--fg);text-align:center}}
</style>
<section class="scene s-dark" id="sc-1n" data-title="3 · 1 N 만들어 보기" data-sec="3">
  <div class="head"><div class="tag">3 중력 · 미션 시뮬레이션</div><h1>용수철저울로 1 N을 만들어 봐요</h1></div>
  <svg id="onSvg" class="abs nonav" style="left:100px;top:200px" width="860" height="840" viewBox="0 0 860 840"></svg>
  <div class="abs card nonav" style="left:1000px;top:230px;width:800px;padding:26px 40px">
    <div class="mid">물건을 바구니에 담아 매달아요. 용수철이 멈추면 <b>눈금</b>을 읽어 보세요.</div>
    <div id="onRows" style="margin-top:8px">{rows}</div>
    <div class="mid" style="margin-top:22px;display:flex;align-items:center;gap:14px;flex-wrap:wrap">내가 읽은 눈금 <input id="onIn" type="number" inputmode="decimal" step="0.01" min="0" max="2" placeholder="0.00"> N <button class="btn" id="onChk">확인</button></div>
    <div style="display:flex;align-items:flex-start;gap:14px;margin-top:12px"><div id="onMsg" class="mid" style="flex:1;min-height:80px;line-height:1.4"></div><button class="btn ghost" id="onReset" style="font-size:28px;padding:8px 22px;white-space:nowrap">모두 빼기</button></div>
    <!-- 줄 수 유지: 열 단원 틀(build_heat.py)이 이 파일의 줄 번호를 씀 -->
  </div>
  <div class="abs mid mute st" data-s="1" style="left:1000px;top:982px;width:800px;font-size:24px;line-height:1.3">눈금 한 칸 = 0.1 N · 1 N ≈ 질량 102 g인 물체의 무게</div>
  {COPY}
  <div class="script">미션 전에 화면으로 먼저 연습해 봐요. 지우개, 가위, 펜, 딱풀, 자를 바구니에 담으면 용수철이 늘어나요. 출렁이다가 멈추면 눈금을 읽어서 써 보세요. 1 N에 맞춰 볼까요? (1단계) 눈금 한 칸은 0.1 N이에요. 1 N은 질량 약 102 g인 물체의 무게예요.</div>
</section>
'''

# 물건 질량(g)은 화면에 나오지 않는다. 눈금으로만 읽게 한다.
OBJS = [('지우개', 20), ('가위', 45), ('펜', 10), ('딱풀', 25), ('자', 15)]
ONE_N_JS = r"""
/* 3b. 1 N 만들어 보기 · 용수철 진동(감쇠)으로 실제처럼 늘어남 */
(function(){
  var sv=$('#onSvg'); if(!sv)return;
  var O=%s, C=O.map(function(){return 0}), MAXC=9;
  var K=20, G=9.8, M0=0.03, ZETA=0.14, PXM=2400, XMAX=0.106;   /* 20 N/m · 0.1 N = 12 px */
  var x=0, v=0, rf=0, last=0, cx=330, Z0=130, msgT='';
  function mass(){return C.reduce(function(a,c,i){return a+c*O[i][1]},0)/1000}
  function N(){return mass()*G}
  function ext(){return Math.min(x,XMAX)*PXM}
  function scale(){ /* 눈금판 + 지시침 */
    var s='', e=ext();
    s+='<rect x="'+(cx-34)+'" y="96" width="68" height="300" rx="12" fill="url(#onTube)" stroke="#8e8e93"/>';
    var coil='M'+cx+' 104';for(var j=0;j<16;j++)coil+=' L'+(cx+(j%%2?-15:15))+' '+(108+(j+1)*(Z0-112+e)/16);
    s+='<path d="'+coil+'" stroke="#C7C7CC" stroke-width="3" fill="none"/>';
    for(var k=0;k<=20;k++){var y=Z0+k*12,mj=k%%5===0;s+='<line x1="'+(cx+14)+'" y1="'+y+'" x2="'+(cx+(mj?34:26))+'" y2="'+y+'" stroke="#222" stroke-width="'+(mj?2.4:1.4)+'"/>';
      if(mj)s+='<text x="'+(cx+42)+'" y="'+(y+8)+'" font-size="22" fill="#e5e5ea" font-weight="600">'+(k/10).toFixed(1)+'</text>'}
    s+='<text x="'+(cx+42)+'" y="'+(Z0-22)+'" font-size="18" fill="#a1a1a6">N</text>';
    var py=Z0+e;
    s+='<rect x="'+(cx-7)+'" y="'+py+'" width="14" height="'+(392-Z0)+'" fill="url(#onBrass)"/>';
    s+='<polygon points="'+(cx-22)+','+(py-3)+' '+(cx+34)+','+(py-3)+' '+(cx+34)+','+(py+3)+' '+(cx-22)+','+(py+3)+'" fill="#FF453A"/>';
    return s}
  function item(i,x0,y0){ /* 바구니 속 물건 그림 (질량·이름 숫자 없음) */
    if(i===0)return '<rect x="'+x0+'" y="'+(y0-22)+'" width="40" height="22" rx="4" fill="#fafafa" stroke="#bbb"/><rect x="'+(x0+16)+'" y="'+(y0-23)+'" width="24" height="24" rx="2" fill="#2F7CF6"/>';
    if(i===1)return '<circle cx="'+(x0+10)+'" cy="'+(y0-12)+'" r="9" fill="none" stroke="#FF6A3D" stroke-width="5"/><circle cx="'+(x0+30)+'" cy="'+(y0-12)+'" r="9" fill="none" stroke="#FF6A3D" stroke-width="5"/><path d="M'+(x0+14)+' '+(y0-20)+' L'+(x0+26)+' '+(y0-72)+' L'+(x0+22)+' '+(y0-20)+'z M'+(x0+26)+' '+(y0-20)+' L'+(x0+14)+' '+(y0-72)+' L'+(x0+18)+' '+(y0-20)+'z" fill="#d2d2d7" stroke="#8e8e93"/>';
    if(i===2)return '<rect x="'+(x0+15)+'" y="'+(y0-78)+'" width="10" height="78" rx="4" fill="#E5E5EA" stroke="#8e8e93"/><rect x="'+(x0+15)+'" y="'+(y0-78)+'" width="10" height="20" rx="3" fill="#2F7CF6"/>';
    if(i===3)return '<rect x="'+(x0+6)+'" y="'+(y0-50)+'" width="28" height="50" rx="5" fill="#FFD60A"/><rect x="'+(x0+6)+'" y="'+(y0-62)+'" width="28" height="15" rx="4" fill="#E53935"/>';
    return '<rect x="'+(x0+12)+'" y="'+(y0-96)+'" width="16" height="96" rx="2" fill="#B9E3F5" stroke="#5aa9c9"/>'+[1,2,3,4,5,6,7].map(function(q){return '<line x1="'+(x0+12)+'" y1="'+(y0-96+q*12)+'" x2="'+(x0+(q%%2?20:22))+'" y2="'+(y0-96+q*12)+'" stroke="#2a6f8f" stroke-width="1.5"/>'}).join('')}
  function draw(){
    var e=ext(), s='', hy=410+e;
    s+='<defs><linearGradient id="onTube" x1="0" x2="1"><stop offset="0" stop-color="#9a9aa0"/><stop offset=".25" stop-color="#f4f4f6"/><stop offset=".55" stop-color="#d9d9de"/><stop offset="1" stop-color="#8e8e93"/></linearGradient>'+
      '<linearGradient id="onBrass" x1="0" x2="1"><stop offset="0" stop-color="#A95F12"/><stop offset=".45" stop-color="#E9A23B"/><stop offset="1" stop-color="#8A4E10"/></linearGradient>'+
      '<linearGradient id="onMetal" x1="0" x2="1"><stop offset="0" stop-color="#6B6E73"/><stop offset=".4" stop-color="#D5D8DC"/><stop offset=".7" stop-color="#A2A6AB"/><stop offset="1" stop-color="#5C5F63"/></linearGradient>'+
      '<clipPath id="onLens"><circle cx="690" cy="300" r="125"/></clipPath></defs>';
    /* 스탠드 */
    s+='<rect x="600" y="20" width="22" height="800" fill="url(#onMetal)"/><rect x="520" y="808" width="220" height="22" rx="6" fill="#3a3a3c"/>';
    s+='<rect x="'+(cx-6)+'" y="30" width="'+(620-cx)+'" height="14" rx="4" fill="url(#onMetal)"/><rect x="592" y="20" width="38" height="34" rx="6" fill="#48484A"/>';
    s+='<path d="M'+cx+' 44 v26" stroke="#8e8e93" stroke-width="5"/><circle cx="'+cx+'" cy="80" r="10" fill="none" stroke="#a1a1a6" stroke-width="5"/>';
    s+=scale();
    s+='<rect x="'+(cx-30)+'" y="'+(392+e)+'" width="60" height="16" rx="5" fill="url(#onBrass)"/>';
    /* 고리 · 바구니 */
    s+='<path d="M'+cx+' '+(hy)+' c-20 0 -20 20 0 20 c20 0 20 20 0 20" stroke="#a1a1a6" stroke-width="5" fill="none"/>';
    var by=hy+110, bw=260;
    s+='<line x1="'+cx+'" y1="'+(hy+40)+'" x2="'+(cx-bw/2)+'" y2="'+by+'" stroke="#d2d2d7" stroke-width="2.5"/><line x1="'+cx+'" y1="'+(hy+40)+'" x2="'+(cx+bw/2)+'" y2="'+by+'" stroke="#d2d2d7" stroke-width="2.5"/>';
    /* 물건: 종류별로 칸을 나눠 세우고 겹쳐 담기 */
    var col=bw/5;
    s+='<path d="M'+(cx-bw/2)+' '+by+' L'+(cx+bw/2)+' '+by+' L'+(cx+bw/2-14)+' '+(by+34)+' L'+(cx-bw/2+14)+' '+(by+34)+'z" fill="#8E6B3F" stroke="#5c4326" stroke-width="2"/>';
    for(var q=1;q<6;q++)s+='<line x1="'+(cx-bw/2+q*bw/6)+'" y1="'+by+'" x2="'+(cx-bw/2+14+q*(bw-28)/6)+'" y2="'+(by+34)+'" stroke="#5c4326" stroke-width="1.5"/>';
    /* 바구니에 담긴 물건 (종류별 칸 · 겹쳐 쌓기) */
    var it='';C.forEach(function(c,i){for(var k=0;k<c;k++){var ox=(i*col+(col-40)/2)/1.35+(k%%3-1)*9, oy=-(i===0?k*16:i===3?k*12:k*5);it+=item(i,ox,oy)}});
    s+='<g transform="translate('+(cx-bw/2)+' '+(by+14)+') scale(1.35)">'+it+'</g>';
    /* 돋보기: 지시침 근처 눈금 크게 */
    var py=Z0+e, sc=2.3;
    s+='<g clip-path="url(#onLens)"><rect x="560" y="170" width="260" height="260" fill="#2c2c2e"/><g transform="translate('+(630-sc*cx)+' '+(300-sc*py)+') scale('+sc+')">'+scale()+'</g></g>';
    s+='<circle cx="690" cy="300" r="125" fill="none" stroke="#d2d2d7" stroke-width="8"/><line x1="'+(690-88)+'" y1="'+(300+88)+'" x2="'+(690-130)+'" y2="'+(300+130)+'" stroke="#d2d2d7" stroke-width="14" stroke-linecap="round"/>';
    s+='<line x1="'+(cx+36)+'" y1="'+py+'" x2="'+(690-125)+'" y2="300" stroke="#d2d2d7" stroke-width="1.5" stroke-dasharray="5 5" opacity=".6"/>';
    sv.innerHTML=s;
  }
  function moving(){return Math.abs(v)>0.01||Math.abs(x-Math.min(mass()*G/K,XMAX))>0.0006}
  function tick(t){
    var dt=Math.min(0.033,(t-(last||t))/1000);last=t;
    var m=mass()+M0, w=Math.sqrt(K/m);
    for(var n=0;n<8;n++){var h=dt/8, a=(mass()*G-K*x)/m-2*ZETA*w*v; v+=a*h; x+=v*h;
      if(x>XMAX){x=XMAX;v=0} if(x<0){x=0;v=Math.max(0,v)}}
    draw();
    if(moving())rf=requestAnimationFrame(tick); else {x=Math.min(mass()*G/K,XMAX);v=0;draw();rf=0;last=0}
  }
  function go(){if(!rf){last=0;rf=requestAnimationFrame(tick)}}
  function counts(){C.forEach(function(c,i){$('#onC'+i).textContent=c})}
  function changed(){counts();$('#onIn').value='';
    $('#onMsg').innerHTML=mass()*G>2.1?'<span style="color:#FF9F0A">지시침이 끝까지 내려갔어요. 이 저울로 잴 수 있는 범위(2 N)를 넘었어요. 조금 빼 보세요.</span>':'';go()}
  $('#onRows').addEventListener('click',function(e){var b=e.target.closest('[data-up],[data-dn]');if(!b)return;
    if(b.dataset.up!=null){var i=+b.dataset.up;if(C[i]>=MAXC)return;C[i]++}else{var i=+b.dataset.dn;if(!C[i])return;C[i]--}
    changed()});
  $('#onReset').addEventListener('click',function(){C=C.map(function(){return 0});changed()});
  function check(){
    var r=parseFloat($('#onIn').value), F=N(), msg=$('#onMsg');
    if(rf){msg.innerHTML='용수철이 멈춘 뒤에 읽어요.';return}
    if(isNaN(r)){msg.innerHTML='읽은 눈금을 숫자로 써 주세요.';return}
    if(F>2.1){msg.innerHTML='<span style="color:#FF9F0A">범위를 넘어서 정확히 읽을 수 없어요. 조금 빼 보세요.</span>';return}
    if(Math.abs(r-F)<=0.05){
      var one=Math.abs(F-1)<=0.05;
      msg.innerHTML='<b style="color:#34C759">잘 읽었어요! 눈금은 약 '+F.toFixed(2)+' N이에요.</b><br>'+(one?'<b style="color:#FFD60A">🎉 1 N 완성!</b>':F<1?'1 N이 되려면 조금 더 담아 봐요.':'1 N보다 커요. 조금 빼 봐요.');
    } else msg.innerHTML='<span style="color:#FF9F0A">다시 읽어 보세요. 지시침이 가리키는 곳을 돋보기로 확인해요. (한 칸 = 0.1 N)</span>';
  }
  $('#onChk').addEventListener('click',check);
  $('#onIn').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();check()}});
  reg('sc-1n',{enter:function(){draw();counts()},leave:function(){if(rf)cancelAnimationFrame(rf);rf=0;x=Math.min(mass()*G/K,XMAX);v=0}});
})();
""" % json.dumps(OBJS, ensure_ascii=False)

def write(L):
    (q1, a1), (q2, a2) = L['write']
    return f'''<!-- ============ 서술 · 도전 ============ -->
<section class="scene s-gray" id="sc-write" data-title="{L['n']} · 서술 · 도전" data-sec="{L['n']}">
  <div class="head"><div class="tag">확인 문제 · 서술 · 도전 (활동지 5번)</div><h1>활동지에 써 보세요</h1></div>
  <div class="abs card" style="left:120px;top:270px;width:820px;height:660px">
    <div class="mute mid">서술</div><div class="mid" style="margin-top:10px">{q1}</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">{a1}</div>
  </div>
  <div class="abs card" style="left:980px;top:270px;width:820px;height:660px">
    <div class="mute mid">도전</div><div class="mid" style="margin-top:10px">{q2}</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">{a2}</div>
  </div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">예시 답 보기</button></div>
  {COPY}
  <div class="script">서술과 도전 문제는 활동지에 직접 써요. 2~3분 줄게요. (예시 답 보기를 누르면 예시가 나와요.)</div>
</section>
'''

def end_card(step, t, body):
    return ('<div class="card st" data-s="%d" style="padding:22px 26px"><canvas class="endc" data-w="472" data-h="260" '
            'style="display:block;margin:0 auto 12px;border-radius:12px;background:rgba(255,255,255,.05)"></canvas>'
            '<div class="mute mid">%s</div><div class="big" style="margin-top:6px;font-size:36px">%s</div></div>') % (step, t, body)

def end(L):
    cards = ''.join(end_card(i + 1, c[0], c[1]) for i, c in enumerate(L['summary']))
    plain = lambda x: re.sub(r'<br>', ' ', x)
    sc = ' '.join('(%d단계) %s: %s.' % (i + 1, c[0], plain(c[1])) for i, c in enumerate(L['summary']))
    return f'''<!-- ============ 정리 ============ -->
<section class="scene s-black" id="sc-end" data-title="정리 · 다음 시간 궁금증" data-qcheck data-push="exit">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것 <span class="mute" style="font-size:.5em">누를 때마다 하나씩</span></h1></div>
  <div class="abs" style="left:120px;top:215px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">{cards}</div>
  <div class="abs card st" data-s="4" style="left:120px;top:760px;width:1680px;padding:28px 44px">
    <div class="mute mid">다음 시간 궁금증</div>
    <div class="big" style="margin-top:6px;color:#FFD60A">{L['next']}</div>
  </div>
  <div class="abs mid mute st" data-s="5" style="left:120px;top:960px">태블릿으로 「나가기 질문」을 보내요. 태블릿이 없으면 활동지 맨 아래에 써서 내요.</div>
  <div class="abs lv" data-k="exit" style="left:120px;top:215px;width:1680px;background:#1d1d1f;border-radius:20px;padding:18px 24px;z-index:3"></div>
  {COPY}
  <div class="script">오늘 배운 것을 정리해요. {sc} (4단계) 다음 시간에는 이것을 알아봐요. {L['next']} (5단계) 나가기 질문을 쓰고 잘라서 내 주세요.</div>
</section>
'''

FRIC_OLD = '<rect x="250" y="36" width="110" height="60" rx="6" fill="#E0A866"/><line x1="370" y1="60" x2="520" y2="60" stroke="#28A745" stroke-width="6" marker-end="url(#mk-g)"/><text x="530" y="70" font-size="26" fill="#28A745">운동 방향</text><line x1="250" y1="92" x2="130" y2="92" stroke="#2F7CF6" stroke-width="6" marker-end="url(#mk-b)"/><text x="10" y="80" font-size="26" fill="#2F7CF6">마찰력</text>'
# 마찰력은 접촉면(상자 바닥)에서 운동 방향과 반대로 작용 · 운동 방향은 힘이 아니므로 상자 위에 짧게 따로 표시
FRIC_NEW = ('<rect x="250" y="40" width="110" height="56" rx="6" fill="#E0A866"/>'
            '<line x1="275" y1="18" x2="335" y2="18" stroke="#28A745" stroke-width="4" stroke-dasharray="2 0" marker-end="url(#mk-g)"/><text x="352" y="26" font-size="24" fill="#28A745">운동 방향</text>'
            '<line x1="305" y1="96" x2="180" y2="96" stroke="#2F7CF6" stroke-width="6" marker-end="url(#mk-b)"/><circle cx="305" cy="96" r="5" fill="#2F7CF6"/>'
            '<text x="168" y="104" font-size="24" fill="#2F7CF6" text-anchor="end">마찰력</text><text x="372" y="90" font-size="18" fill="#8E8E93">← 접촉면에서 작용</text>')

def fix_scene(sec):
    if FRIC_OLD in sec:
        sec = sec.replace(FRIC_OLD, FRIC_NEW)
    return sec

def before_after(html, pairs):
    """카드 위 그림 = 힘을 받기 전 장면(아래 움직임과 같은 함수, index.html 의 an..0)."""
    for alt, key in pairs:
        html, n = re.subn(r'<img\b[^>]*alt="%s"[^>]*>' % alt, '<svg id="%s" viewBox="0 0 480 220" width="100%%" height="210" role="img" aria-label="%s: 힘을 받기 전" style="display:block;border-radius:12px;background:#fff"></svg>' % (key, alt), html)
        assert n == 1, alt
    return html

def mark(sec, push=None, qcheck=False, lv=None, lv_opts=False):
    """원본 장면에 보내기 표시와 결과 칸을 붙인다."""
    attrs = (' data-push="%s"' % push if push else '') + (' data-qcheck' if qcheck else '')
    sec = fix_scene(sec)
    sec = re.sub(r'(<section [^>]*?)>', lambda m: m.group(1) + attrs + '>', sec, count=1)
    if lv:
        sec = sec.replace(COPY, lv + '\n  ' + COPY, 1)
    if lv_opts:
        n = [0]
        def add(m):
            i = n[0]; n[0] += 1
            return m.group(0)[:-6] + '<span class="lv" style="position:absolute;right:150px;top:0;font-size:28px;color:var(--mute)" data-i="%d"></span></div>' % i
        sec = re.sub(r'<div class="opt(?: sm)?">.*?</div>', add, sec)
    return sec

LVSUM = lambda style: '<div class="abs lv" data-k="sum" style="%s"></div>' % style
LVNUM = lambda style, n: '<div class="abs" style="%s">%s</div>' % (style, ''.join('<div class="lv" data-i="%d"></div>' % i for i in range(n)))

# ---------- 차시 설정 ----------
LESSONS = [
 dict(n=2, name='힘의 평형',
  hook='줄다리기에서 두 팀이 팽팽하게 당기면, 줄은 왜 움직이지 않을까?',
  hook_script='줄다리기를 떠올려 보세요. 두 팀 모두 온 힘을 다해 당기는데 줄이 꼼짝도 안 할 때가 있죠. 힘이 작용하는데 왜 움직이지 않을까요? 오늘 그 비밀을 풀어 봐요.',
  question='여러 힘이 한꺼번에 작용하면, 물체는 어떻게 될까?',
  goals=('나란하게 작용하는 두 힘의 알짜힘을 구할 수 있다.', '힘의 평형 조건을 설명할 수 있다.'),
  ox=[('같은 방향으로 작용하는 두 힘의 알짜힘은 두 힘을 더한 값이다.', True),
      ('반대 방향으로 작용하는 두 힘의 알짜힘은 작은 힘의 방향을 향한다.', False),
      ('힘의 평형을 이룬 물체는 항상 정지해 있다.', False),
      ('크기가 같고 방향이 반대인 두 힘도 일직선 위에 있지 않으면 평형이 아니다.', True)],
  items={
   'sim-net': dict(type='sim-net', title='실험 · 두 힘의 알짜힘', guide='힘 ②의 크기와 방향을 바꿔 보며 알짜힘을 관찰하세요. 미션을 해결하고 「제출」을 누르세요.',
                   target=dict(f1=5, text='힘 ①이 오른쪽 5 N일 때, 힘 ②를 조절해 상자가 움직이지 않게(힘의 평형) 만들어요'), ok='(v) => v.f2 === -5'),
   'q-sum': dict(type='numbers', title='확인 문제 · 알짜힘 구하기', guide='A는 같은 방향으로 5 N, 3 N, B는 오른쪽 5 N, 왼쪽 3 N이 작용한다.',
                 fields=[dict(label='A의 알짜힘', unit='N', a=8), dict(label='B의 알짜힘', unit='N', a=2)]),
   'q-eq': dict(type='numbers', title='확인 문제 · 힘의 평형', guide='왼쪽으로 5 N, 오른쪽으로 3 N과 (가)가 작용해 힘의 평형을 이룬다.',
                fields=[dict(label='(가)의 크기', unit='N', a=2)]),
  },
  body=lambda I: [
   mark(orig('sc-net'), push='sim-net', lv=LVSUM('left:120px;top:925px;width:1040px')),
   orig('sc-netcards'),
   mark(orig('2 · 힘의 평형'), qcheck=True),
   mark(orig('2 · 알짜힘 문제'), push='q-sum', lv=LVNUM('left:120px;top:900px;width:1680px', 2)),
   mark(orig('2 · 힘의 평형 문제'), push='q-eq', lv=LVNUM('left:320px;top:950px;width:1280px', 1)),
   orig('sc-cup'),
   game_scene(2, '힘의 평형', 'bal'),
  ],
  write=[('정지해 있는 상자를 양쪽에서 5 N씩 잡아당겼다. 상자는 어떻게 될지 그 까닭과 함께 쓰시오.',
          '상자는 <b>계속 정지</b>해 있다. 두 힘의 크기가 같고 방향이 반대이며 일직선 위에 있어 <b>힘의 평형</b>을 이루고, 알짜힘이 0이기 때문이다.'),
         ('친구가 "운동하던 물체에 작용하는 알짜힘이 0이 되면 물체는 멈춘다."라고 했다. 옳은지 판단하고 바르게 고쳐 쓰시오.',
          '옳지 않다. 알짜힘이 0이면 운동 상태가 변하지 않으므로, 운동하던 물체는 <b>같은 빠르기로 계속 운동</b>한다.')],
  summary=[('같은 방향', '두 힘을 더한다<br>방향은 두 힘의 방향'), ('반대 방향', '큰 힘 − 작은 힘<br>방향은 큰 힘 쪽'), ('힘의 평형', '알짜힘 = 0<br>크기 같고 · 반대 · 일직선')],
  next='사과는 왜 지구 어디에서나 아래로 떨어질까?',
  sect='힘의 평형'),

 dict(n=3, name='중력',
  hook='지구 반대편에 사는 사람이 사과를 놓으면, 사과는 우주로 떨어질까?',
  hook_script='우리나라 반대편, 남아메리카에 사는 사람이 사과를 손에서 놓으면 어떻게 될까요? 그 사람에게는 위가 우리에게는 아래인데요. 오늘은 물체를 끌어당기는 힘, 중력을 알아봐요.',
  question='지구는 물체를 어느 쪽으로 당기고, 달에 가면 무엇이 달라질까?',
  goals=('중력의 뜻과 방향을 설명할 수 있다.', '질량과 무게를 구별하고 지구와 달에서의 무게를 비교할 수 있다.'),
  ox=[('지구 반대편에서 사과를 놓으면 사과는 위로 떨어진다.', False),
      ('질량은 장소가 바뀌어도 변하지 않는다.', True),
      ('무게의 단위는 kg이다.', False),
      ('달에서는 지구에서보다 높이 뛰어오를 수 있다.', True)],
  items={
   'predict-moon': dict(type='predict', title='예상하기 · 달에 가면?', guide='지구에서 달로 가면 어떻게 될지 카드마다 하나씩 골라 보세요.',
                        scene_title='예상하기 · 달에 가면?', h1='달에 가면 어떻게 될까?',
                        script='먼저 예상해 보세요. 달에서는 같은 역기도 더 쉽게 들고, 같은 힘으로 뛰어도 더 높이 올라가요. 하지만 물체의 질량은 그대로예요. 다음 장면들에서 확인해 봐요.',
                        cards=[dict(k='A', t='같은 역기를 달에서 들면', options=['더 쉽다', '더 어렵다', '같다'], a=['더 쉽다']),
                               dict(k='B', t='같은 힘으로 제자리 높이뛰기를 하면', options=['더 높이', '더 낮게', '같다'], a=['더 높이']),
                               dict(k='C', t='역기의 질량은', options=['그대로', '줄어든다', '늘어난다'], a=['그대로'])]),
   'sim-moon': dict(type='sim-moon', title='실험 · 지구와 달에서의 무게', guide='질량을 바꿔 가며 지구와 달에서의 무게를 비교하세요. 미션을 해결하고 「제출」을 누르세요.',
                    target=dict(text='달에서 무게가 약 9.8 N이 되는 질량을 찾아요'), ok='(v) => v.mass === 6'),
   'q-moon': dict(type='choice', title='확인 문제 · 질량과 무게', guide='지구에서 질량이 6 kg인 물체를 달에 가져가면?',
                  choices=['① 질량 1 kg, 무게 9.8 N', '② 질량 6 kg, 무게 약 9.8 N', '③ 질량 6 kg, 무게 58.8 N', '④ 질량 1 kg, 무게 58.8 N'], a=1),
  },
  body=lambda I: [
   orig('sc-earth'),
   orig('sc-mass'),
   predict_scene(L3, 'predict-moon', I['predict-moon']),
   mark(orig('sc-moon'), push='sim-moon', lv=LVSUM('left:1200px;top:930px;width:600px')),
   mark(orig('sc-moonmove'), qcheck=True),
   orig('sc-ruler').replace('data-sec="3">', 'data-sec="3" data-tries="3,5">', 1).replace('<div class="abs card st" data-s="1" style="left:820px;top:640px;', '<div class="abs lvb" data-k="board" style="left:820px;top:548px;width:980px"></div>\n  <div class="abs card st" data-s="1" style="left:820px;top:640px;', 1),
   orig('3 · 미션 1 N을 맞춰라'),
   one_newton_scene(L3),
   mark(orig('3 · 문제로 확인하기'), push='q-moon', lv_opts=True),
  ],
  write=[('질량이 60 kg인 사람이 달에 갔다. 질량과 무게는 각각 어떻게 되는지 쓰시오.',
          '질량은 <b>60 kg 그대로</b>이다. 무게는 지구에서 60 × 9.8 = 588 N이고, 달에서는 약 1/6인 <b>약 98 N</b>이 된다.'),
         ('윗접시저울과 용수철저울 중 달에서도 지구와 같은 값이 나오는 것은 무엇인지 까닭과 함께 쓰시오.',
          '<b>윗접시저울</b>. 양쪽 접시에 작용하는 중력이 같은 비율로 줄어 질량을 그대로 비교하기 때문이다. 용수철저울은 무게를 재므로 달에서 값이 작아진다.')],
  summary=[('중력', '지구가 물체를 당기는 힘<br>방향 : 지구 중심'), ('질량 (kg)', '물체의 고유한 양<br>어디서나 같다'), ('무게 (N)', '중력의 크기<br>1 kg → 9.8 N · 달은 약 1/6')],
  next='늘어난 고무줄과 용수철은 왜 원래대로 돌아갈까?',
  sect='중력', js=ONE_N_JS),

 dict(n=4, name='탄성력',
  hook='트램펄린 위에서 뛰면 왜 땅에서보다 훨씬 높이 튀어 오를까?',
  hook_script='트램펄린에서 뛰어 본 적 있나요? 같은 힘으로 뛰는데 땅에서보다 훨씬 높이 올라가죠. 늘어났던 그물이 원래대로 돌아가면서 우리를 밀어 올리기 때문이에요. 오늘은 그 힘, 탄성력을 알아봐요.',
  question='변형된 물체는 어느 쪽으로, 얼마나 큰 힘을 낼까?',
  goals=('탄성력의 뜻과 방향을 설명할 수 있다.', '늘어난 길이와 탄성력의 관계를 측정하여 설명할 수 있다.'),
  ox=[('탄성력은 물체를 변형시킨 방향과 같은 방향으로 작용한다.', False),
      ('용수철이 늘어난 길이가 2배가 되면 탄성력도 2배가 된다.', True),
      ('변형된 물체가 원래 모양으로 되돌아가려는 성질을 탄성이라고 한다.', True),
      ('고무공을 눌러도 탄성력은 생기지 않는다.', False)],
  items={
   'sim-spring': dict(type='sim-spring', title='실험 · 용수철의 탄성력', guide='손이 당기는 힘을 바꿔 보며 늘어난 길이를 관찰하세요. 미션을 해결하고 「제출」을 누르세요.',
                      target=dict(cmPerN=2, text='용수철이 8 cm 늘어나도록 당겨요'), ok='(v) => v.f === 4'),
   'q-spring': dict(type='numbers', title='확인 문제 · 탄성력 계산', scene_title='적용 문제', h1='몇 cm, 몇 N일까?',
                    guide='2 N의 힘으로 당겼더니 4 cm 늘어난 용수철이 있다.',
                    fields=[dict(label='6 N으로 당기면 늘어난 길이', unit='cm', a=12), dict(label='10 cm 늘어났을 때 탄성력', unit='N', a=5)],
                    explain='1 N에 2 cm씩 늘어나요.<br>6 N → 12 cm<br>10 cm → 5 N<br>늘어난 길이와 탄성력은 <span class="acc">비례</span>',
                    script='먼저 1 N에 몇 cm 늘어나는지 구해요. 2 N에 4 cm이니까 1 N에 2 cm. 6 N이면 12 cm, 10 cm 늘어났다면 5 N이에요. 늘어난 길이와 탄성력이 비례하기 때문이죠.'),
  },
  body=lambda I: [
   orig('sc-launch'),
   mark(orig('4 · 탄성과 탄성력'), qcheck=True),
   mark(orig('sc-spring'), push='sim-spring', lv=LVSUM('left:120px;top:985px;width:900px')),
   before_after(orig('sc-p25'), [('키보드 자판을 누르는 손', 'an25a0'), ('밴드형 시계', 'an25b0'), ('밴드로 운동하는 사람', 'an25c0')]),
   orig('4 · 미션 스틱밤 만들기'),
   orig('4 · 스스로 확인하기'),
   numbers_scene(L4, 'q-spring', I['q-spring']),
   game_scene(4, '탄성력', 'sling'),
  ],
  write=[('트램펄린 위에서 사람이 높이 튀어 오르는 까닭을 탄성력과 관련지어 쓰시오.',
          '사람이 그물을 아래로 누르면 그물이 늘어나고, 원래 모양으로 되돌아가려는 <b>탄성력</b>이 누른 방향과 <b>반대 방향(위쪽)</b>으로 작용해 사람을 밀어 올리기 때문이다.'),
         ('같은 힘으로 당겼을 때 용수철 A는 4 cm, B는 2 cm 늘어났다. 더 단단한 용수철은 무엇인지 까닭과 함께 쓰시오.',
          '<b>B</b>. 같은 힘을 줬을 때 덜 늘어나므로, 같은 길이를 늘이려면 더 큰 힘이 필요하다.')],
  summary=[('탄성', '변형된 물체가 원래 모양으로<br>되돌아가려는 성질'), ('탄성력의 방향', '변형시킨 방향과<br>반대 방향'), ('탄성력의 크기', '늘어난(줄어든) 길이에<br>비례')],
  next='얼음 위에서는 왜 잘 미끄러지고, 운동장에서는 잘 멈출까?',
  sect='탄성력'),

 dict(n=5, name='마찰력',
  hook='책장을 한 장씩 겹쳐 끼운 두 책, 두 사람이 양쪽에서 당기면 빠질까?',
  hook_script='두 책의 책장을 한 장씩 겹쳐 끼우고 양쪽에서 당겨 볼 거예요. 쉽게 빠질 것 같죠? 먼저 예상해 보세요. 그 답에 오늘 배울 힘이 숨어 있어요.',
  question='물체가 미끄러지는 것을 방해하는 힘은 무엇이 크게 만들까?',
  goals=('마찰력의 뜻과 방향을 설명할 수 있다.', '마찰력의 크기에 영향을 주는 요인을 실험으로 찾을 수 있다.'),
  ox=[('마찰력은 물체의 운동 방향과 같은 방향으로 작용한다.', False),
      ('접촉면이 거칠수록 마찰력이 크다.', True),
      ('접촉면의 넓이가 넓을수록 마찰력이 크다.', False),
      ('밀어도 움직이지 않는 상자에는 마찰력이 작용하지 않는다.', False)],
  items={
   'predict-slope': dict(type='predict', title='예상하기 · 마찰력', guide='어느 쪽이 더 잘 버틸지(마찰력이 클지) 카드마다 하나씩 골라 보세요.',
                         scene_title='예상하기 · 마찰력', h1='어느 쪽이 더 잘 버틸까?',
                         script='먼저 예상해 보세요. 나무판을 기울일 때 사포 면이 아래면 더 크게 기울여야 미끄러져요. 도막을 2개 쌓으면 당기는 힘이 더 필요하고, 넓은 면과 좁은 면은 차이가 없어요. 실험으로 확인해 봐요.',
                         cards=[dict(k='A', t='나무판을 기울일 때 더 큰 각도까지 버티는 면은', options=['나무 면', '사포 면', '같다'], a=['사포 면']),
                                dict(k='B', t='당겨서 움직이기 시작할 때 힘이 더 드는 것은', options=['도막 1개', '도막 2개', '같다'], a=['도막 2개']),
                                dict(k='C', t='같은 도막을 넓은 면과 좁은 면으로 놓으면', options=['넓은 면', '좁은 면', '같다'], a=['같다'])]),
   'sim-friction': dict(type='sim-friction', title='실험 · 마찰력의 크기', guide='조건을 하나씩 바꿔 보며 움직이기 시작하는 힘을 비교하세요. 미션을 해결하고 「제출」을 누르세요.',
                        target=dict(text='마찰력이 가장 크게 되는 조건을 만들어요'), ok="(v) => v.surface === '거친 면' && v.weight === 2"),
   'q-fric': dict(type='choice', title='확인 문제 · 마찰력의 이용', scene_title='마찰력 문제', h1='마찰력을 크게 하는 예가 아닌 것은?',
                  guide='다음 중 마찰력을 크게 하여 이용하는 예가 아닌 것은?',
                  choices=['① 등산화 바닥을 울퉁불퉁하게 만든다.', '② 눈길에 모래를 뿌린다.', '③ 기계의 톱니바퀴에 윤활유를 바른다.', '④ 미끄럼 방지 장갑을 낀다.'], a=2,
                  explain='윤활유는 접촉면을 매끄럽게 해서 마찰력을 <span class="acc">작게</span> 해요.',
                  script='마찰력은 필요할 때 크게, 방해될 때 작게 이용해요. 윤활유는 마찰을 줄여서 기계가 잘 돌게 하는 경우예요. 정답은 3번.'),
  },
  body=lambda I: [
   orig('5 · 마찰력'),
   predict_scene(L5, 'predict-slope', I['predict-slope']),
   orig('sc-slope'),
   mark(orig('sc-fric'), push='sim-friction', qcheck=True, lv=LVSUM('left:120px;top:985px;width:900px')),
   orig('5 · 미션 100 g을 맞춰라'),
   orig('5 · 스스로 확인하기'),
   choice_scene(L5, 'q-fric', I['q-fric']),
   game_scene(5, '마찰력', 'curl'),
  ],
  write=[('눈이 온 날 자동차 바퀴에 체인을 감는 까닭을 마찰력과 관련지어 쓰시오.',
          '체인을 감으면 바퀴와 눈길이 닿는 면이 <b>거칠어져 마찰력이 커지므로</b>, 바퀴가 미끄러지지 않고 잘 멈추거나 출발할 수 있다.'),
         ('같은 나무 도막을 넓은 면과 좁은 면으로 놓고 당겼더니 움직이기 시작하는 힘이 같았다. 알 수 있는 사실과, 이 실험에서 같게 해야 하는 조건 두 가지를 쓰시오.',
          '마찰력은 <b>접촉면의 넓이와 관계없다</b>. 같게 할 조건 : <b>접촉면의 거칠기</b>, <b>물체의 무게</b>.')],
  summary=[('마찰력', '접촉면에서 운동을<br>방해하는 힘'), ('방향', '운동(하려는) 방향과<br>반대'), ('크기', '거칠수록 · 무거울수록 크다<br>넓이와는 관계없다')],
  next='쇠로 만든 무거운 배는 어떻게 물에 뜰까?',
  sect='마찰력'),

 dict(n=6, name='부력',
  hook='쇠로 만든 수만 톤짜리 배는 어떻게 물에 뜰까?',
  hook_script='쇠못은 물에 넣으면 바로 가라앉는데, 쇠로 만든 거대한 배는 물에 떠요. 물이 배를 위로 밀어 올리는 힘이 있기 때문이에요. 오늘은 그 힘, 부력을 알아봐요.',
  question='물은 물체를 어느 쪽으로, 얼마나 큰 힘으로 밀어 올릴까?',
  goals=('부력의 뜻과 방향을 설명할 수 있다.', '물속에서 부력을 측정하고 부력의 크기를 구할 수 있다.'),
  ox=[('물에 가라앉는 물체는 부력을 받지 않는다.', False),
      ('부력은 위쪽으로 작용한다.', True),
      ('물에 잠긴 부피가 클수록 부력이 크다.', True),
      ('완전히 잠긴 물체를 더 깊이 넣으면 부력이 계속 커진다.', False)],
  items={
   'predict-drop': dict(type='predict', title='예상하기 · 부력을 받는 것은?', guide='물에 넣은 나무와 돌이 부력을 받는지 카드마다 골라 보세요.',
                        scene_title='예상하기 · 부력을 받는 것은?', h1='누가 부력을 받을까?',
                        script='물에 뜨는 나무와 가라앉는 돌, 각각 부력을 받을까요? 먼저 예상한 다음 시뮬레이션으로 확인해 봐요. 정답은 둘 다 부력을 받아요.',
                        options=['받는다', '안 받는다'], short={'받는다': '받는다', '안 받는다': '안 받는다'},
                        cards=[dict(k='A', t='물에 떠 있는 나무 도막', a=['받는다']),
                               dict(k='B', t='물 바닥에 가라앉은 돌', a=['받는다'])]),
   'sim-buoy': dict(type='sim-buoy', title='실험 · 물속에서 부력 측정하기', guide='추를 물에 담그는 정도를 바꿔 보며 저울 눈금을 읽으세요. 미션을 해결하고 「제출」을 누르세요.',
                    target=dict(w=5.10, full=0.60, text='부력이 0.30 N이 되도록 추를 담가요'), ok='(v) => v.p === 50'),
   'q-b1': dict(type='choice', title='확인 문제 · (나)의 측정값', guide='(가) 잠기기 전 5 N, (다) 완전히 잠겼을 때 2 N일 때, (나) 절반만 잠겼을 때 측정값은?',
                choices=['① 2.5 N', '② 3 N', '③ 3.5 N', '④ 4 N', '⑤ 4.5 N'], a=2),
   'q-b2': dict(type='choice', title='확인 문제 · 추 2개', guide='무게 5 N인 추를 완전히 잠기게 했더니 3 N이었다. 같은 추 2개를 모두 잠기게 하면 측정값은?',
                choices=['① 3 N', '② 4 N', '③ 6 N', '④ 8 N'], a=2),
  },
  body=lambda I: [
   predict_scene(L6, 'predict-drop', I['predict-drop']),
   orig('sc-drop'),
   orig('sc-bottle'),
   mark(orig('sc-buoy'), push='sim-buoy', lv=LVSUM('left:120px;top:985px;width:900px')),
   mark(orig('6 · 부력의 크기'), qcheck=True),
   mark(orig('6 · 부력 문제 1'), push='q-b1', lv_opts=True),
   mark(orig('6 · 부력 문제 2'), push='q-b2', lv_opts=True),
   game_scene(6, '부력', 'ship'),
  ],
  write=[('수영할 때 구명조끼를 입으면 물에 잘 뜨는 까닭을 부력과 중력을 이용해 쓰시오.',
          '구명조끼는 가볍지만 부피가 커서 <b>물에 잠긴 부피가 커지므로 부력이 커진다</b>. 부력이 중력과 같아질 수 있어 몸이 물에 뜬다.'),
         ('공기 중에서 4 N, 물속에 완전히 잠기면 2.5 N인 물체가 있다. 부력의 크기와, 절반만 잠기게 했을 때 저울 눈금을 구하시오.',
          '부력 = 4 − 2.5 = <b>1.5 N</b>. 절반만 잠기면 부력 0.75 N이므로 눈금은 4 − 0.75 = <b>3.25 N</b>.')],
  summary=[('부력', '물이 물체를 위로<br>밀어 올리는 힘'), ('부력의 크기', '공기 중 무게<br>− 물속 무게'), ('잠긴 부피', '클수록 부력이 크다<br>다 잠기면 그대로')],
  next='공을 찰 때, 힘의 방향에 따라 공의 운동은 어떻게 달라질까?',
  sect='부력'),

 dict(n=7, name='힘과 운동',
  hook='공을 같은 힘으로 차도, 차는 방향에 따라 공의 움직임이 달라질까?',
  hook_script='축구공을 뒤에서 밀면 빨라지고, 앞에서 막으면 느려지고, 옆에서 차면 방향이 바뀌죠. 힘의 방향에 따라 운동이 어떻게 바뀌는지 알아봐요.',
  question='힘의 방향에 따라 물체의 운동은 어떻게 변할까?',
  goals=('힘의 방향에 따라 속력과 운동 방향이 어떻게 변하는지 설명할 수 있다.', '여러 가지 운동을 힘의 방향에 따라 분류할 수 있다.'),
  ox=[('힘이 운동 방향과 같은 방향으로 작용하면 물체는 점점 빨라진다.', True),
      ('힘이 운동 방향과 수직으로 작용하면 속력만 변한다.', False),
      ('위로 던진 공은 중력 때문에 올라가면서 느려진다.', True),
      ('일정한 빠르기로 도는 관람차에는 힘이 작용하지 않는다.', False)],
  items={
   'predict-why': dict(type='predict', title='예상하기 · 무엇이 변할까?', guide='각 운동에서 무엇이 변하는지 카드마다 골라 보세요.',
                       scene_title='예상하기 · 무엇이 변할까?', h1='무엇이 변할까?',
                       script='스키 점프, 관람차, 던진 농구공. 각각 무엇이 변할까요? 먼저 예상해 보고 실험과 카드로 확인해 봐요.',
                       options=['속력만', '방향만', '둘 다'],
                       cards=[dict(k='A', t='빗면을 내려오는 스키 점프 선수', a=['속력만']),
                              dict(k='B', t='일정한 빠르기로 도는 관람차', a=['방향만']),
                              dict(k='C', t='비스듬히 던져 올린 농구공', a=['둘 다'])]),
   'sim-motion': dict(type='sim-motion', title='실험 · 힘의 방향과 운동', guide='힘의 방향을 바꿔 보며 공의 움직임을 관찰하세요. 미션을 해결하고 「제출」을 누르세요.',
                      target=dict(text='속력은 그대로이고 운동 방향만 바뀌는 힘을 골라요'), ok="(v) => v.dir === '운동 방향과 수직'"),
   'q-t3': dict(type='choice', title='확인 문제 · 힘과 운동', guide='관람차가 일정한 빠르기로 돌 때 변하는 것은?', choices=['① 속력', '② 운동 방향', '③ 질량', '④ 아무것도 변하지 않는다'], a=1),
  },
  body=lambda I: [
   predict_scene(L7, 'predict-why', I['predict-why']),
   mark(orig('sc-motion'), push='sim-motion', lv=LVSUM('left:120px;top:985px;width:900px')),
   orig('sc-why1'),
   mark(orig('sc-why2'), qcheck=True),
   SUM7.replace('@@COPY@@', COPY),
   mark(orig('총정리 문제 3').replace('data-title="총정리 문제 3"', 'data-title="7 · 확인 문제 · 힘과 운동" data-sec="7"').replace('<div class="tag">총정리 문제</div><h1>문제로 확인하기 3</h1>', '<div class="tag">확인 문제</div><h1>문제로 확인하기</h1>'), push='q-t3', lv_opts=True),
  ],
  write=[('자전거 페달을 계속 밟을 때와 브레이크를 잡을 때, 자전거의 운동이 어떻게 변하는지 힘의 방향과 관련지어 쓰시오.',
          '페달을 밟으면 힘이 <b>운동 방향과 같아</b> 점점 빨라지고, 브레이크를 잡으면 마찰력이 <b>운동 방향과 반대</b>로 작용해 점점 느려진다.'),
         ('인공위성이 일정한 빠르기로 지구 둘레를 도는 까닭을 힘의 방향으로 설명하시오.',
          '지구의 <b>중력이 인공위성의 운동 방향과 수직</b>으로 작용해 속력은 그대로이고 <b>운동 방향만</b> 계속 바뀌기 때문이다.')],
  summary=[('나란한 방향', '같으면 빨라지고<br>반대면 느려진다'), ('수직 방향', '속력은 그대로<br>방향만 변한다'), ('비스듬한 방향', '속력과 방향이<br>모두 변한다')],
  next='가만히 떠 있는 풍선에도 힘이 작용하고 있을까?',
  sect='힘과 운동'),
 dict(n=8, name='힘의 평형 관계 · 단원 정리',
  hook='손으로 상자를 힘껏 미는데도 꼼짝하지 않는다. 힘이 작용하지 않는 걸까?',
  hook_script='무거운 상자를 온 힘을 다해 밀어 본 적 있나요? 상자는 꼼짝도 안 해요. 힘을 주는데 왜 움직이지 않을까요? 가만히 떠 있는 풍선, 책상 위의 책도 마찬가지예요. 오늘은 정지해 있는 물체에 작용하는 힘을 알아보고, 이번 단원을 정리해요.',
  question='정지해 있는 물체에는 어떤 힘이 작용하고 있을까?',
  goals=('다양한 사례에서 물체에 작용하는 두 힘의 평형 관계를 설명할 수 있다.', '두 힘이 평형을 이룰 때 물체의 운동 상태를 설명할 수 있다.'),
  ox=[('정지해 있는 물체에는 힘이 작용하지 않는다.', False),
      ('책상 위에 놓인 책에는 중력만 작용한다.', False),
      ('공중에 가만히 떠 있는 풍선의 부력과 중력은 크기가 같다.', True),
      ('두 힘이 평형을 이루면 운동하던 물체도 곧 멈춘다.', False)],
  items={
   'predict-bal': dict(type='predict', title='예상하기 · 힘이 작용할까?', guide='가만히 있는 물체에 힘이 작용하는지 카드마다 골라 보세요.',
                       scene_title='예상하기 · 힘이 작용할까?', h1='가만히 있어도 힘이 작용할까?',
                       script='책상 위에 놓인 책, 용수철에 매달려 멈춘 추, 공중에 가만히 떠 있는 풍선. 모두 움직이지 않아요. 이 물체들에 힘이 작용할까요? 먼저 예상해 보고 실험과 사례로 확인해 봐요. 정답은 모두 힘이 작용해요. 힘들이 평형을 이루고 있을 뿐이에요.',
                       options=['힘이 작용한다', '힘이 작용하지 않는다'],
                       cards=[dict(k='A', t='책상 위에 가만히 놓인 책', a=['힘이 작용한다']),
                              dict(k='B', t='용수철에 매달려 멈춰 있는 추', a=['힘이 작용한다']),
                              dict(k='C', t='공중에 가만히 떠 있는 풍선', a=['힘이 작용한다'])]),
   'q-e1': dict(type='choice', title='확인 문제 · 떠 있는 풍선', guide='공중에 가만히 떠 있는 헬륨 풍선에 작용하는 중력과 부력에 대한 설명으로 옳은 것은?',
                scene_title='확인 문제 · 떠 있는 풍선', h1='떠 있는 풍선의 힘',
                choices=['① 부력이 중력보다 크다.', '② 중력이 부력보다 크다.', '③ 두 힘의 크기가 같고 방향이 반대이다.', '④ 정지해 있으므로 힘이 작용하지 않는다.'], a=2,
                script='풍선이 공중에 가만히 떠 있을 때 풍선에 작용하는 중력과 부력을 비교해 봐요. (정답 단계) 정답은 3번이에요. 정지해 있어도 힘은 작용하고, 두 힘이 평형을 이루고 있어요.',
                explain='정지해 있어도 힘은 작용해요. 중력(아래)과 부력(위)의 <b>크기가 같고 방향이 반대</b>여서 평형을 이루고, 알짜힘이 0이라 운동 상태가 변하지 않아요.'),
   'q-e2': dict(type='choice', title='확인 문제 · 책상 위의 책', guide='책상 위에 놓인 책에 작용하는 중력과 평형을 이루는 힘은?',
                scene_title='확인 문제 · 책상 위의 책', h1='책에 작용하는 중력과 평형인 힘',
                choices=['① 책이 책상을 누르는 힘', '② 책상이 책을 떠받치는 힘', '③ 책의 질량', '④ 책과 책상 사이의 마찰력'], a=1,
                script='책에 작용하는 중력과 평형을 이루는 힘을 골라 봐요. (정답 단계) 정답은 2번, 책상이 책을 떠받치는 힘이에요. 평형인 두 힘은 반드시 한 물체에 작용해요.',
                explain='평형을 이루는 두 힘은 <b>한 물체</b>에 작용해요. 책에 작용하는 중력과 <b>책상이 책을 떠받치는 힘</b>이 짝이에요. 책이 책상을 누르는 힘은 책상에 작용하는 힘이에요.'),
   'q-e3': dict(type='numbers', title='확인 문제 · 일정한 속력', guide='수평면 위의 상자를 용수철저울로 수평하게 당겼더니 상자가 일정한 속력으로 움직였고, 저울은 6 N을 가리켰다.',
                scene_title='확인 문제 · 일정한 속력으로 끌기', h1='상자에 작용하는 마찰력은?',
                fields=[dict(label='마찰력', unit='N', a=6)],
                script='일정한 속력으로 움직이는 상자예요. 운동 상태가 변하는지 생각해 보세요. (정답 단계) 6 N이에요. 속력이 변하지 않으니 알짜힘이 0이고, 마찰력은 당기는 힘과 크기가 같아요.',
                explain='일정한 속력 → 운동 상태가 변하지 않음 → 알짜힘 0. 그래서 마찰력은 당기는 힘과 <b>크기가 같고 방향이 반대</b>인 6 N이에요.'),
   'q-t1': dict(type='choice', title='총정리 1 · 탄성력', guide='용수철이 늘어난 길이를 2배로 하면 탄성력의 크기는?', choices=['① 그대로', '② 1/2배', '③ 2배', '④ 4배'], a=2),
   'q-t2': dict(type='choice', title='총정리 2 · 마찰력', guide='마찰력의 크기와 관계가 없는 것은?', choices=['① 접촉면의 거칠기', '② 물체의 무게', '③ 접촉면의 넓이'], a=2),
  },
  js=force8.JS,
  body=lambda I: [
   predict_scene(L8, 'predict-bal', I['predict-bal']),
   SC8['norm'], SC8['bal'], SC8['cases'], SC8['keep'],
   choice_scene(L8, 'q-e1', I['q-e1']),
   choice_scene(L8, 'q-e2', I['q-e2']),
   numbers_scene(L8, 'q-e3', I['q-e3']),
   SC8['eqsum'],
   mark(orig('총정리 문제 1'), push='q-t1', lv_opts=True),
   mark(orig('총정리 문제 2'), push='q-t2', lv_opts=True),
   orig('sc-sum'),
   game_scene(8, '단원 정리', 'surv'),
  ],
  write=[('공중에 가만히 떠 있는 풍선이 위로 올라가지도 내려오지도 않는 까닭을 풍선에 작용하는 힘으로 설명하시오.',
          '풍선에는 위로 <b>부력</b>, 아래로 <b>중력</b>이 작용한다. 두 힘의 <b>크기가 같고 방향이 반대</b>여서 <b>힘의 평형</b>을 이루고, 알짜힘이 0이라 운동 상태가 변하지 않는다.'),
         ('바닥에 놓인 무거운 상자를 힘껏 밀었는데 움직이지 않았다. 수평 방향으로 상자에 작용하는 두 힘을 쓰고, 두 힘의 관계를 설명하시오.',
          '수평 방향으로 <b>미는 힘</b>과 <b>정지 마찰력</b>이 작용한다. 두 힘은 크기가 같고 방향이 반대이므로 평형을 이루어 상자가 움직이지 않는다.')],
  summary=[('힘', '모양이나 운동 상태를 바꾸는 원인<br>중력 · 탄성력 · 마찰력 · 부력'), ('힘의 평형', '크기 같고 · 방향 반대<br>알짜힘 0 → 상태 그대로'), ('힘과 운동', '나란하면 속력 · 수직이면 방향<br>비스듬하면 둘 다 변한다')],
  next='지금까지 배운 힘을 이용해, 생활을 편리하게 하는 장치를 설계해 볼까?',
  sect='힘의 평형 관계'),
]
L3, L4, L5, L6 = LESSONS[1], LESSONS[2], LESSONS[3], LESSONS[4]
L7 = LESSONS[5]
L8 = LESSONS[6]
SC8 = force8.scenes(COPY)

EXIT = "{ type: 'exit', title: '나가기 질문', guide: '오늘 수업을 정리해요. 한두 문장이면 충분해요. 다 쓰지 않아도 돼요.', fields: [{ k: 'learn', label: '오늘 새로 알게 된 것', ph: '예) 힘은 크기뿐 아니라 방향도 있어야 정확히 나타낼 수 있다.' }, { k: 'change', label: '생각이 바뀐 점', ph: '예) 처음엔 ~라고 생각했는데, 지금은 ~라고 생각해요.' }, { k: 'wonder', label: '아직 궁금한 것', ph: '예) 우주에서도 마찰력이 있을까?' }] }"
def items_js(L):
    out = ['// %d차시 「%s」에서 학생 기기로 보내는 활동과 정답 (build_lessons.py가 만듦)' % (L['n'], L['name']),
           "import { makeGrade, makeScore } from '../../items-core.js?v=%s';" % V, '',
           "export const LESSON_ID = 'force-%d';" % L['n'],
           "export const LESSON_TITLE = '힘의 작용 %d차시 · %s';" % (L['n'], L['name']), '']
    ox = [dict(t=t, a=a) for t, a in L['ox']]
    out.append('const OX = %s;' % json.dumps(ox, ensure_ascii=False))
    out.append('export const ITEMS = {')
    out.append("  'ox-pre': { type: 'ox', title: '내 생각 점검 (수업 전)', guide: '맞으면 O, 틀리면 X를 누르세요. 지금 생각 그대로 하면 돼요.', statements: OX },")
    for k, it in L['items'].items():
        d = {x: y for x, y in it.items() if x not in ('ok', 'scene_title', 'h1', 'script', 'explain')}
        js = json.dumps(d, ensure_ascii=False)
        if 'ok' in it:
            js = js[:-1] + ', "ok": ' + it['ok'] + '}'
        out.append('  %s: %s,' % (json.dumps(k), js))
    out.append("  'ox-post': { type: 'ox', title: '내 생각 점검 (수업 후)', guide: '수업을 듣고 난 지금, 다시 O 또는 X를 골라 보세요.', statements: OX },")
    out.append("  'exit': %s," % EXIT)
    out.append('};')
    out.append('export const grade = makeGrade(ITEMS);')
    out.append('export const score = makeScore(ITEMS);')
    return '\n'.join(out) + '\n'

if __name__ == '__main__':
    for L in LESSONS:
        I = L['items']
        scenes = [cover(L), join(), ox(L, False), goal(L)] + L['body'](I) + [write(L), ox(L, True), end(L)]
        # 원본 장면 번호(data-sec)는 그대로 두고, 오른쪽 위 표시에는 이 차시 이름만
        eng = engine.replace("var SECT={1:'힘의 표현',2:'힘의 평형',3:'중력',4:'탄성력',5:'마찰력',6:'부력',7:'힘과 운동'};",
                             "var SECT={%d:'%s'};" % (L['n'], L['sect']))
        assert "var SECT={%d:" % L['n'] in eng
        title = '힘의 작용 %d차시 · %s' % (L['n'], L['name'])
        h = head.replace('<title>힘의 작용 · 여러 가지 힘</title>', '<title>%s</title>\n<meta name="lesson" content="force-%d">' % (title, L['n']))
        assert 'name="lesson"' in h
        html = (h + '</style>\n</head>\n' + pre_stage + '\n\n' + '\n\n'.join(scenes) + '\n\n' + chrome + eng + safe_blocks + L.get('js', '') + start +
                '\n' + SCRIPT_TAG % V + illust_patch.SCRIPT_TAG % V + ('<script src="endcards.js?v=%s"></script>\n' % V if L['n'] >= 2 else '') + '<script src="reset.js?v=%s"></script>\n' % V + '<script type="module" src="../../live-tv.js?v=%s"></script>\n' % V + '</body>\n</html>\n')
        import solo_patch
        html = html.replace('<div class="mid mute">바람(힘)의 방향</div>', '<div class="mid mute">힘의 방향</div>')
        html = html.replace('홈통 위를 굴러가는 탁구공에 바람을 보낸다고 생각해 봅시다.', '움직이는 공에 힘을 계속 준다고 생각해 봅시다. 초록 화살표는 공의 운동 방향이고 길이는 빠르기예요.')
        html = illust_patch.apply(solo_patch.apply(html))
        pushes = re.findall(r'data-push="([^"]+)"', html)
        missing = [p for p in pushes if p not in I and p not in ('ox-pre', 'ox-post', 'exit')]
        assert not missing, (L['n'], missing)
        import cover_tags
        html = cover_tags.add(html, V)
        import force_fix
        html = force_fix.apply(html, L['n'])
        open('%s/lesson%d.html' % (OUTDIR, L['n']), 'w', encoding='utf-8').write(html)
        open('%s/force-%d.items.js' % (OUTDIR, L['n']), 'w', encoding='utf-8').write(items_js(L))
        print('%d차시 %s: 장면 %d개, 학생 활동 %s, %dKB' % (L['n'], L['name'], len(scenes), ', '.join(pushes), len(html) // 1024))

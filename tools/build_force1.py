"""g1/force/index.html 에서 1차시 「힘의 표현」 수업 화면(g1/force/lesson1.html)을 만든다.
원본의 장면·엔진·사진(base64)은 그대로 쓰고, 새 장면과 실시간 연결 고리를 더한다."""
from games_scene import game_scene, SCRIPT_TAG
import illust_patch
import re, sys

SRC, OUT = sys.argv[1], sys.argv[2]
V = sys.argv[3] if len(sys.argv) > 3 else 'dev'
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import solo_patch
s = open(SRC, encoding='utf-8').read()

COPY = '<div class="copy">© 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.</div>'

# ---------- 원본 조각 ----------
head_end = s.index('</style>')
head = s[:head_end]
body_start = s.index('<body>')
stage_open_end = s.index('<div id="stage">') + len('<div id="stage">')
pre_stage = s[body_start:stage_open_end]
tail_start = s.index('<div id="kw"></div>')
script_start = s.index('<script>', tail_start)
chrome = s[tail_start:script_start]
script = s[script_start:s.index('</script>', script_start) + len('</script>')]

sections = re.findall(r'<!-- =+[^>]*=+ -->\s*<section.*?</section>', s, flags=re.S)
def sec(pred):
    for x in sections:
        if pred(x):
            return x
    raise SystemExit('장면을 못 찾음')
by_id = lambda i: sec(lambda x: 'id="%s"' % i in x)
by_title = lambda t: sec(lambda x: 'data-title="%s"' % t in x)

cover = by_id('sc-cover')
balloon = by_id('sc-balloon')
p4 = by_id('sc-p4')
define = by_title('1 · 과학에서 말하는 힘')
arrow = by_id('sc-arrow')
unit = by_title('1 · 힘의 단위')
quiz = by_title('1 · 문제로 확인하기')

# ---------- 원본 장면 고치기 ----------
cover = cover.replace('<div class="tag">과학 1학년 · 힘의 작용</div>', '<div class="tag">과학 1학년 · 힘의 작용 · 1차시 힘의 표현 · 생각 열기</div>')
cover = cover.replace('<span style="font-size:64px;color:var(--mute)">여러 가지 힘</span>', '<span style="font-size:64px;color:var(--mute)">1차시 · 힘의 표현</span>')

# 예상하기: 카드마다 결과 칸 + 보내기
p4 = p4.replace('data-sec="1">', 'data-sec="1" data-push="predict">', 1)
for k in 'ABCD':
    p4 = re.sub(r'(<div class="big" style="font-size:32px;margin-top:12px">%s [^<]*</div>)' % k,
                r'\1<div class="lv" data-k="%s"></div>' % k, p4, count=1)
p4 = p4.replace('<h1>힘을 받으면 무엇이 변할까?</h1>', '<h1>힘을 받으면 무엇이 변할까?</h1><div class="mid mute" style="margin-top:10px">먼저 예상하고(활동지 2번 · 태블릿), 카드를 눌러 확인해요.</div>')
# 카드 글자는 '상황'만 보여 주고, 결과(무엇이 변하는지)는 눌러서 확인할 때 나온다
for old, sit, res in [('A 알루미늄 캔이 찌그러진다.', 'A 알루미늄 캔을 세게 쥔다.', '알루미늄 캔이 찌그러진다.'),
                      ('B 골프공의 빠르기가 빨라진다.', 'B 정지한 골프공을 친다.', '골프공의 빠르기가 빨라진다.'),
                      ('C 야구공의 빠르기가 감소한다.', 'C 날아오는 야구공을 받는다.', '야구공의 빠르기가 감소한다.'),
                      ('D 배구공의 모양이 변한다.', 'D 날아오는 배구공을 받아친다.', '배구공의 모양이 변한다.')]:
    i = p4.index(old); j = p4.index('<div class="mid acc" style="margin-top:8px">', i)
    p4 = p4[:i] + sit + p4[i + len(old):j] + '<div style="margin-top:6px;font-weight:600;font-size:28px">' + res + '</div><div class="acc" style="margin-top:2px;font-size:28px;font-weight:600">' + p4[j + len('<div class="mid acc" style="margin-top:8px">'):]
# 카드 위 그림 = 힘을 받기 전 장면 (아래 움직임과 같은 함수·같은 구도·같은 크기, index.html 의 an4a0~an4d0)
for alt, key in [('알루미늄 캔을 쥐는 손', 'an4a0'), ('골프공을 치는 장면', 'an4b0'), ('포수가 공을 받는 장면', 'an4c0'), ('배구공을 치는 선수', 'an4d0')]:
    p4, n = re.subn(r'<img\b[^>]*alt="%s"[^>]*>' % alt, '<svg id="%s" viewBox="0 0 400 220" width="100%%" height="200" role="img" aria-label="%s: 힘을 받기 전" style="display:block;border-radius:12px;background:#fff"></svg>' % (key, alt), p4)
    assert n == 1, alt
p4 = p4.replace('top:250px;width:1680px;display:grid', 'top:300px;width:1680px;display:grid').replace('height:740px;', 'height:690px;')

define = define.replace('data-sec="1">', 'data-sec="1" data-qcheck>', 1)
# 운동 상태 시뮬레이션: 빠르기·운동 방향이 바뀌는 것을 공의 다중 섬광 사진처럼 눈으로 확인
define = define.replace('<section class="scene s-light"', '<section class="scene s-light" id="sc-define"', 1)
_i = define.index('<div class="abs card st" data-s="3" style="left:120px;top:560px;width:800px">')
_j = define.index('<div class="copy">')
define = define[:_i] + """<div class="abs card st" data-s="3" style="left:120px;top:470px;width:520px;height:520px">
    <div class="mute mid">운동 상태란?</div>
    <div class="big" style="margin-top:10px">빠르기 + 운동 방향</div>
    <div class="mid" style="margin-top:26px;line-height:1.6">빠르기만 바뀌어도,<br>방향만 바뀌어도<br><b>운동 상태가 변한 것</b>이에요.</div>
    <div class="mid mute" style="margin-top:22px;line-height:1.5;font-size:26px">예) 공을 차면 빠르기와 방향이 바뀐다.<br>캔을 세게 쥐면 모양이 바뀐다.</div>
  </div>
  <div class="abs card nonav" style="left:680px;top:470px;width:1120px;height:520px;padding:20px 28px">
    <div style="display:flex;gap:8px" id="msBtns">
      <button class="btn ghost" style="font-size:26px;padding:8px 18px" data-m="0">힘 없음</button><button class="btn ghost" style="font-size:26px;padding:8px 18px" data-m="1">뒤에서 툭 밀기</button><button class="btn ghost" style="font-size:26px;padding:8px 18px" data-m="2">앞에서 툭 막기</button><button class="btn ghost" style="font-size:26px;padding:8px 18px" data-m="3">옆에서 툭 치기</button><button class="btn ghost" style="font-size:26px;padding:8px 18px" data-m="4">비스듬히 세게 차기</button>
    </div>
    <svg id="msSvg" viewBox="0 0 1064 320" width="1064" height="320" style="margin-top:12px;background:#fff;border-radius:14px"></svg>
    <div id="msOut" class="mid" style="margin-top:12px;min-height:44px;display:flex;gap:14px;flex-wrap:wrap;align-items:center"><span class="mute">힘은 공에 닿는 <b>짧은 순간에만</b> 작용해요. 점 사이 간격 = 빠르기</span></div>
  </div>
  """ + define[_j:]
define = define.replace('빠르기만 바뀌어도, 방향만 바뀌어도 운동 상태가 변한 거예요.', '빠르기만 바뀌어도, 방향만 바뀌어도 운동 상태가 변한 거예요. 시뮬레이션으로 확인해 볼까요? 점 사이 간격이 넓어지면 빨라진 것, 좁아지면 느려진 것, 줄이 꺾이면 방향이 바뀐 거예요.')
MS_JS = r"""
/* 1b. 운동 상태 시뮬레이션 */
(function(){
  var sv=document.getElementById('msSvg'); if(!sv)return;
  var CT=0.12, V0=190, X0=40, Y0=235, HIT=430, rf=0, t0=0, mode=-1, pts=[], ball=null, done=false, hitT=-1;
  /* [빠르기 배율, 방향 변화(도, 위쪽+), 힘 방향(도), 빠르기 글, 방향 글] */
  var M=[[1,0,null,'그대로','그대로'],[1.9,0,0,'빨라짐','그대로'],[0.4,0,180,'느려짐','그대로'],[1,38,90,'그대로','바뀜'],[1.7,34,58,'빨라짐','바뀜']];
  function ar(x1,y1,x2,y2,c,w){var a=Math.atan2(y2-y1,x2-x1),h=16;return '<line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-Math.cos(a)*h*.8)+'" y2="'+(y2-Math.sin(a)*h*.8)+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/><polygon points="'+x2+','+y2+' '+(x2-h*Math.cos(a-.45))+','+(y2-h*Math.sin(a-.45))+' '+(x2-h*Math.cos(a+.45))+','+(y2-h*Math.sin(a+.45))+'" fill="'+c+'"/>'}
  function draw(){
    var s='<line x1="0" y1="'+(Y0+26)+'" x2="1064" y2="'+(Y0+26)+'" stroke="#e5e5ea" stroke-width="2" stroke-dasharray="8 8"/>';
    pts.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#2F7CF6" opacity=".35"/>'});
    if(ball){
      var t=performance.now()/1000-t0;
      if(hitT>=0&&M[mode][2]!=null){var on=t-hitT<CT+0.25,op=on?1:.35;s+='<g opacity="'+op+'">';var fa=M[mode][2]*Math.PI/180,hz=Math.abs(Math.sin(fa))<.1,fx=HIT,fy=hz?Y0-48:Y0,L=hz?100:62,gp=hz?18:22,bx=fx-Math.cos(fa)*(L+gp),by=fy+Math.sin(fa)*(L+gp);
        s+=ar(bx,by,bx+Math.cos(fa)*L,by-Math.sin(fa)*L,'#FF3B30',8)+'<text x="'+(hz?bx+Math.cos(fa)*L/2:bx-24)+'" y="'+(hz?by-16:by-26)+'" font-size="26" font-weight="700" fill="#FF3B30" text-anchor="middle">'+(on?'힘':'힘(순간)')+'</text></g>'}
      s+='<circle cx="'+ball.x+'" cy="'+ball.y+'" r="16" fill="#2F7CF6"/>';
      var sp=Math.hypot(ball.vx,ball.vy),k=0.42;
      s+=ar(ball.x+ball.vx/sp*22,ball.y+ball.vy/sp*22,ball.x+ball.vx/sp*22+ball.vx*k,ball.y+ball.vy/sp*22+ball.vy*k,'#28A745',5);
    }
    sv.innerHTML=s;
  }
  function out(){var m=M[mode],ch=m[3]!=='그대로'||m[4]!=='그대로';
    document.getElementById('msOut').innerHTML='<span>빠르기 <b style="color:'+(m[3]==='그대로'?'#8e8e93':'#FF3B30')+'">'+m[3]+'</b></span><span>운동 방향 <b style="color:'+(m[4]==='그대로'?'#8e8e93':'#FF3B30')+'">'+m[4]+'</b></span><span>→ 운동 상태 <b style="color:'+(ch?'#FF3B30':'#2F7CF6')+'">'+(ch?'변했어요':'변하지 않았어요')+'</b></span>'+(m[2]!=null?'<span class="mute" style="font-size:24px">힘을 받은 뒤로는 점 간격이 다시 일정해요</span>':'')}
  function loop(){
    var t=performance.now()/1000-t0;
    var dt=1/60; /* 섬광 간격 0.2초 */
    while(ball.t+dt<=t){ball.t+=dt;ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
      if(hitT<0&&ball.x>=HIT){hitT=ball.t;var m=M[mode],a=-m[1]*Math.PI/180,v=V0*m[0];ball.tx=v*Math.cos(a);ball.ty=v*Math.sin(a);ball.ax=(ball.tx-ball.vx)/CT;ball.ay=(ball.ty-ball.vy)/CT}
      if(hitT>=0&&ball.ax!=null){if(ball.t-hitT<CT){ball.vx+=ball.ax*dt;ball.vy+=ball.ay*dt}else{ball.vx=ball.tx;ball.vy=ball.ty;ball.ax=null;out()}}
      if(ball.t-ball.last>=0.2-1e-9){ball.last=ball.t;pts.push([ball.x,ball.y])}}
    draw();
    if(ball.x<1040&&ball.y>20&&t<9)rf=requestAnimationFrame(loop);else rf=0;
  }
  function run(m){cancelAnimationFrame(rf);mode=m;pts=[[X0,Y0]];hitT=-1;ball={x:X0,y:Y0,vx:V0,vy:0,t:0,last:0};t0=performance.now()/1000;
    document.getElementById('msOut').innerHTML='<span class="mute">공이 움직이는 중… 점 사이 간격과 줄의 방향을 보세요.</span>';
    Array.prototype.forEach.call(document.querySelectorAll('#msBtns .btn'),function(b){b.classList.toggle('sel',+b.dataset.m===m)});rf=requestAnimationFrame(loop)}
  document.getElementById('msBtns').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(b){run(+b.dataset.m);b.blur()}});
  reg('sc-define',{enter:function(){pts=[];ball=null;draw()},leave:function(){cancelAnimationFrame(rf);rf=0}});
})();
"""


arrow = arrow.replace('data-sec="1">', 'data-sec="1" data-push="sim-arrow">', 1)
arrow = arrow.replace(COPY, '<div class="abs lv" data-k="sum" style="left:1200px;top:930px;width:600px"></div>\n  ' + COPY, 1)

quiz = quiz.replace('data-sec="1">', 'data-sec="1" data-push="q-basic">', 1).replace('<div class="tag">확인 문제</div>', '<div class="tag">확인 문제 · 기본 (활동지 5번)</div>')
n = [0]
def addlv(m):
    i = n[0]; n[0] += 1
    return m.group(0).replace('</div>', '<span class="lv" style="position:absolute;right:150px;top:0;font-size:28px;color:var(--mute)" data-i="%d"></span></div>' % i, 1)
quiz = re.sub(r'<div class="opt sm">.*?</div>', addlv, quiz)

# ---------- 새 장면 ----------
def ox_rows(prefix):
    st = ['힘이 작용하면 물체의 모양만 변한다.', '움직이는 방향만 바뀌어도 물체에 힘이 작용한 것이다.',
          '힘은 크기만 알면 충분히 나타낼 수 있다.', '크기가 같은 힘이면 어디에, 어느 쪽으로 작용해도 효과가 같다.']
    ans = ['X', 'O', 'X', 'X']
    rows = ''
    for i, t in enumerate(st):
        rows += ('<div class="card" style="padding:22px 36px;margin-bottom:18px"><div class="mid" style="display:flex;gap:18px;align-items:baseline">'
                 '<b style="color:var(--acc)">%d</b><span style="flex:1">%s</span>%s</div><div class="lv" data-i="%d"></div></div>') % (
            i + 1, t, ('<span class="qa acc" style="font-size:40px">%s</span>' % ans[i]) if prefix == 'post' else '', i)
    return rows

NEW_JOIN = '''<!-- ============ 입장 ============ -->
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
  ''' + COPY + '''
  <div class="script">태블릿을 켜고 QR을 찍거나 주소로 들어오세요. 입장 코드 4자리와 학번을 넣으면 돼요. 수업 중에 궁금한 게 생기면 손들기 어려워도 「질문하기」로 보내 주세요. 이름은 화면에 안 나와요.</div>
</section>
'''

NEW_OX_PRE = '''<!-- ============ 내 생각 점검 (수업 전) ============ -->
<section class="scene s-light" id="sc-ox-pre" data-title="내 생각 점검 · 수업 전" data-push="ox-pre">
  <div class="head"><div class="tag">0 내 생각 점검 · 수업 전 (활동지 0번)</div><h1>O일까, X일까?</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">''' + ox_rows('pre') + '''</div>
  ''' + COPY + '''
  <div class="script">오늘 배울 내용을 미리 생각해 봐요. 정답을 맞히는 게 목적이 아니에요. 지금 생각 그대로 태블릿에서 O, X를 골라 주세요. 활동지 0번 「수업 전」 칸에도 표시해요. 수업 끝에 똑같은 문장을 다시 풀어 볼 거예요.</div>
</section>
'''

NEW_GOAL = '''<!-- ============ 오늘의 질문 ============ -->
<section class="scene s-gray" id="sc-goal" data-title="오늘의 질문 · 학습 목표">
  <div class="head"><div class="tag">오늘의 질문</div><h1>오늘 수업이 끝나면 이것을 알 수 있어요</h1></div>
  <div class="abs card" style="left:120px;top:290px;width:1680px;padding:40px 48px">
    <div class="big" style="font-size:52px">눈에 보이지 않는 <span class="acc">힘</span>을 어떻게 그림으로 나타낼까?</div>
  </div>
  <div class="abs card st" data-s="1" style="left:120px;top:520px;width:820px"><div class="mute mid">학습 목표 1</div><div class="big" style="margin-top:10px">과학에서 말하는 힘의 뜻을 설명할 수 있다.</div></div>
  <div class="abs card st" data-s="2" style="left:980px;top:520px;width:820px"><div class="mute mid">학습 목표 2</div><div class="big" style="margin-top:10px">힘의 작용점, 방향, 크기를 화살표로 나타낼 수 있다.</div></div>
  ''' + COPY + '''
  <div class="script">풍선도, 번지점프 하는 사람도 힘을 받았죠. 그런데 힘은 눈에 보이지 않아요. 오늘은 보이지 않는 힘을 그림으로 나타내는 방법을 배워요. (1단계) 첫째, 과학에서 힘이 무엇인지 설명할 수 있어요. (2단계) 둘째, 힘을 화살표로 그릴 수 있어요.</div>
</section>
'''

NEW_DRAW = '''<!-- ============ 그려 보기 ============ -->
<section class="scene s-light" id="sc-draw" data-title="1 · 그려 보기" data-sec="1" data-qcheck>
  <div class="head"><div class="tag">1 힘의 표현 · 활동지 4번</div><h1>활동지에 먼저 그려 보세요</h1></div>
  <svg id="drSvg" class="abs" style="left:120px;top:250px" width="1000" height="720" viewBox="0 0 1000 720"></svg>
  <div class="abs card" style="left:1200px;top:260px;width:600px">
    <div class="mid">공의 작용점에서 시작해서 그려요.<br><span class="mute">모눈 1칸 = 1 N</span></div>
    <div class="big" style="margin-top:24px"><span style="color:var(--f1)">(1)</span> 오른쪽으로 5 N</div>
    <div class="big" style="margin-top:10px"><span style="color:var(--f2)">(2)</span> 위쪽으로 3 N</div>
  </div>
  <div class="abs card st" data-s="3" style="left:1200px;top:640px;width:600px">
    <div class="mid">표지 그림의 화살표를 바르게 고친다면?</div>
    <div class="mid acc" style="margin-top:10px">시작점은 작용점에, 길이는 힘의 크기에 맞게!</div>
  </div>
  ''' + COPY + '''
  <div class="script">활동지 4번에 먼저 그려 보세요. 화살표는 공의 작용점에서 시작해요. (1단계) 오른쪽으로 5 N은 오른쪽으로 다섯 칸. (2단계) 위쪽으로 3 N은 위로 세 칸이에요. 두 화살표 길이를 비교해 보세요. (3단계) 처음 표지에서 본 이상한 그림, 이제 무엇을 고쳐야 할지 알겠죠? 시작점은 작용점에, 길이는 힘의 크기에 맞게 그려요.</div>
</section>
'''

NEW_APPLY = '''<!-- ============ 적용 문제 ============ -->
<section class="scene s-dark" id="sc-apply" data-title="1 · 적용 문제" data-sec="1" data-push="q-apply">
  <div class="head"><div class="tag">확인 문제 · 적용 (활동지 5번)</div><h1>몇 N일까?</h1></div>
  <div class="abs" style="left:120px;top:250px;width:1680px;font-size:38px;line-height:1.5">1칸이 1 N인 모눈에 힘 A는 2칸, 힘 B는 6칸 길이의 화살표로 그렸다.<br>B의 크기는 몇 N이고, A의 몇 배인가?</div>
  <svg id="apSvg" class="abs" style="left:120px;top:420px" width="1000" height="420" viewBox="0 0 1000 420"></svg>
  <div class="abs card" style="left:1200px;top:430px;width:600px">
    <div class="mid" style="line-height:2">B = <b class="qa acc">6 N</b><br>A의 <b class="qa acc">3 배</b></div>
    <div class="lv" data-i="0"></div><div class="lv" data-i="1"></div>
  </div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  ''' + COPY + '''
  <div class="script">화살표의 길이가 힘의 크기예요. 1칸이 1 N이니까 B는 6칸, 6 N이에요. A는 2 N이니까 B는 A의 3배. 화살표가 3배 길면 힘도 3배 큽니다.</div>
</section>
'''

NEW_WRITE = '''<!-- ============ 서술 · 도전 ============ -->
<section class="scene s-gray" id="sc-write" data-title="1 · 서술 · 도전" data-sec="1">
  <div class="head"><div class="tag">확인 문제 · 서술 · 도전 (활동지 5번)</div><h1>활동지에 써 보세요</h1></div>
  <div class="abs card" style="left:120px;top:270px;width:820px;height:640px">
    <div class="mute mid">서술</div>
    <div class="mid" style="margin-top:10px">축구공을 발로 찼을 때 공에 나타나는 변화 두 가지를 「힘의 뜻」과 관련지어 쓰시오.</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)">공이 순간 찌그러져 <b>모양</b>이 변하고, 멈춰 있던 공이 날아가 <b>운동 상태</b>(빠르기와 방향)가 변한다. 힘은 물체의 모양이나 운동 상태를 변하게 하는 원인이기 때문이다.</div>
  </div>
  <div class="abs card" style="left:980px;top:270px;width:820px;height:640px">
    <div class="mute mid">도전</div>
    <div class="mid" style="margin-top:10px">같은 크기의 힘으로 문을 밀 때, 손잡이 쪽과 경첩 쪽 중 어디를 미는 것이 문을 열기 쉬울까? 「작용점」을 넣어 이유를 쓰시오.</div>
    <div class="mid qa" style="margin-top:28px;color:var(--acc)"><b>손잡이 쪽</b>. 힘의 크기가 같아도 <b>작용점</b>이 달라지면 힘의 효과가 달라진다. 경첩에서 먼 손잡이 쪽에 작용점이 있으면 문이 더 쉽게 돌아간다.</div>
  </div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">예시 답 보기</button></div>
  ''' + COPY + '''
  <div class="script">서술과 도전 문제는 활동지에 직접 써요. 시간을 2~3분 줄게요. (예시 답) 축구공은 모양도 변하고 운동 상태도 변해요. 문은 같은 힘이라도 작용점이 경첩에서 멀수록 잘 열려요. 힘을 나타낼 때 작용점이 왜 중요한지 보여 주는 예예요.</div>
</section>
'''

NEW_OX_POST = '''<!-- ============ 내 생각 점검 (수업 후) ============ -->
<section class="scene s-light" id="sc-ox-post" data-title="내 생각 점검 · 수업 후" data-push="ox-post">
  <div class="head"><div class="tag">0 내 생각 점검 · 수업 후 (활동지 0번)</div><h1>이제 다시 풀어 볼까요?</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px">''' + ox_rows('post') + '''</div>
  <div class="abs nonav" style="left:1560px;top:150px"><button class="btn ansbtn">정답 보기</button></div>
  ''' + COPY + '''
  <div class="script">수업 처음에 풀었던 문장을 다시 풀어 봐요. 태블릿으로 제출하고, 활동지 「수업 후」 칸에도 표시해요. (결과 보기를 누르면 수업 전과 비교돼요.) 정답은 1번 X, 2번 O, 3번 X, 4번 X. 힘은 모양이나 운동 상태를 바꾸고, 크기뿐 아니라 방향과 작용점까지 알아야 제대로 나타낼 수 있어요.</div>
</section>
'''

NEW_END = '''<!-- ============ 정리 ============ -->
<section class="scene s-black" id="sc-end" data-title="정리 · 다음 시간 궁금증" data-qcheck data-push="exit">
  <div class="head"><div class="tag">정리</div><h1>오늘 배운 것</h1></div>
  <div class="abs" style="left:120px;top:270px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">
    <div class="card st" data-s="1"><div class="mute mid">힘이란</div><canvas class="endc" data-w="472" data-h="260" style="display:block;margin:0 auto;background:rgba(255,255,255,.05)"></canvas><div class="big" style="margin-top:10px">모양이나 운동 상태를 변하게 하는 원인</div></div>
    <div class="card st" data-s="2"><div class="mute mid">화살표로</div><canvas class="endc" data-w="472" data-h="260" style="display:block;margin:0 auto;background:rgba(255,255,255,.05)"></canvas><div class="big" style="margin-top:10px">시작점 = 작용점<br>방향 = 힘의 방향<br>길이 = 힘의 크기</div></div>
    <div class="card st" data-s="3"><div class="mute mid">단위</div><canvas class="endc" data-w="472" data-h="260" style="display:block;margin:0 auto;background:rgba(255,255,255,.05)"></canvas><div class="big" style="margin-top:10px">N (뉴턴)</div></div>
  </div>
  <div class="abs card st" data-s="4" style="left:120px;top:690px;width:1680px;padding:34px 44px">
    <div class="mute mid">다음 시간 궁금증</div>
    <div class="big" style="margin-top:8px;color:#FFD60A">두 사람이 상자를 같은 방향으로 당기면 힘은 어떻게 될까?</div>
  </div>
  <div class="abs mid mute st" data-s="5" style="left:120px;top:930px">태블릿으로 「나가기 질문」을 보내요. 태블릿이 없으면 활동지 맨 아래에 써서 내요.</div>
  <div class="abs lv" data-k="exit" style="left:120px;top:270px;width:1680px;background:#1d1d1f;border-radius:20px;padding:18px 24px;z-index:3"></div>
  ''' + COPY + '''
  <div class="script">오늘 배운 세 가지를 정리해요. 힘은 모양이나 운동 상태를 바꾸는 원인, 힘은 화살표로 나타내고, 단위는 뉴턴. (4단계) 다음 시간에는 두 사람이 같은 방향으로 당기면 힘이 어떻게 되는지 알아봐요. (5단계) 나가기 질문을 쓰고 잘라서 내 주세요.</div>
</section>
'''

scenes = [cover, NEW_JOIN, NEW_OX_PRE, balloon, NEW_GOAL, p4, define, arrow, unit, NEW_DRAW, quiz, NEW_APPLY, game_scene(1, '힘의 표현', 'goal'), NEW_WRITE, NEW_OX_POST, NEW_END]

# ---------- 스크립트: 엔진 + 필요한 시뮬레이션만 ----------
def block(name):
    m = re.search(r'^/\* %s.*?(?=^/\* [0-9A-Za-z]|^/\* -+ 시작)' % re.escape(name), script, flags=re.S | re.M)
    if not m:
        raise SystemExit('블록 없음: ' + name)
    return m.group(0)

engine = script[:script.index('/* 0. 풍선 */')]
engine = engine.replace("var SECT={1:'힘의 표현',2:'힘의 평형',3:'중력',4:'탄성력',5:'마찰력',6:'부력',7:'힘과 운동'};", "var SECT={1:'힘의 표현'};")
assert "var SECT={1:'힘의 표현'};" in engine
engine = engine.replace("function ui(){\n", "function ui(){\n  (window.LESSON&&window.LESSON.onChange||[]).forEach(function(f){try{f(cur,step)}catch(e){console.error(e)}});\n", 1)
assert 'LESSON.onChange' in engine
engine = engine.replace("(i<3?'시작':'정리')", "(i<5?'시작':'정리')")

keep = ''.join(block(n) for n in ['0. 풍선', '1. 힘 화살표', '0b. 표지 힘 그림', '7c. 모션 그래픽 모음', '9. 정답 보기'])

new_js = r'''
/* 1b. 그려 보기 · 적용 문제 모눈 */
(function(){
  function grid(w,h,c){var g='';for(var x=0;x<=w;x+=c)g+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="'+h+'" stroke="var(--mute)" stroke-opacity=".22"/>';for(var y=0;y<=h;y+=c)g+='<line x1="0" y1="'+y+'" x2="'+w+'" y2="'+y+'" stroke="var(--mute)" stroke-opacity=".22"/>';return g}
  var dv=$('#drSvg'),st=0,u1=0,u2=0,rf=0;
  function dd(){var C=60,cx=360,cy=420,s=grid(1000,720,C);
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="46" fill="#fff" stroke="#C4391B" stroke-width="4"/>';
    if(u1>0)s+=AR(cx,cy,cx+5*C*u1,cy,R,10)+(u1>.95?TX(cx+5*C+20,cy+12,'5 N',R,36,'start'):'');
    if(u2>0)s+=AR(cx,cy,cx,cy-3*C*u2,B,10)+(u2>.95?TX(cx+20,cy-3*C-10,'3 N',B,36,'start'):'');
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="11" fill="'+G+'"/>'+TX(cx,cy+90,'작용점',G,28);
    dv.innerHTML=s}
  function an(){var go=false,t1=st>=1?1:0,t2=st>=2?1:0;
    if(Math.abs(u1-t1)>.01){u1+=(t1-u1)*.12;go=true}else u1=t1;
    if(Math.abs(u2-t2)>.01){u2+=(t2-u2)*.12;go=true}else u2=t2;
    dd();rf=go?requestAnimationFrame(an):0}
  reg('sc-draw',{enter:function(){st=0;u1=u2=0;dd()},step:function(s,inst){st=s;if(inst){u1=s>=1?1:0;u2=s>=2?1:0;dd();return}if(!rf)rf=requestAnimationFrame(an)},leave:function(){cancelAnimationFrame(rf);rf=0}});
  var av=$('#apSvg');
  reg('sc-apply',{enter:function(){var C=50,s=grid(1000,420,C);
    s+='<circle cx="100" cy="125" r="9" fill="'+G+'"/>'+AR(100,125,100+2*C,125,R,10)+TX(70,135,'A',R,36,'end');
    s+='<circle cx="100" cy="275" r="9" fill="'+G+'"/>'+AR(100,275,100+6*C,275,B,10)+TX(70,285,'B',B,36,'end');
    av.innerHTML=s}});
})();
'''

start = script[script.index('/* ---------- 시작'):]
start = start.replace('var m=location.hash', "window.LESSON={show:show,next:next,prev:prev,scenes:scenes,title:title,onChange:[],get cur(){return cur},get step(){return step}};\nvar m=location.hash")
assert 'window.LESSON=' in start
new_script = engine + keep + new_js + start

# ---------- 합치기 ----------
title_fix = head.replace('<title>힘의 작용 · 여러 가지 힘</title>', '<title>힘의 작용 1차시 · 힘의 표현</title>\n<meta name="lesson" content="force-1">')
out = (title_fix + '</style>\n</head>\n' + pre_stage + '\n\n' + '\n\n'.join(scenes) + '\n\n' + chrome + new_script +
       '\n' + SCRIPT_TAG % V + illust_patch.SCRIPT_TAG % V + '<script src="endcards.js?v=%s"></script>\n' % V + '<script src="reset.js?v=%s"></script>\n' % V + '<script type="module" src="../../live-tv.js?v=%s"></script>\n</body>\n</html>\n' % V)
out = out.replace('/* ---------- 시작', MS_JS + '\n/* ---------- 시작', 1)
out = illust_patch.apply(solo_patch.apply(out))
import cover_tags
out = cover_tags.add(out, V)
import force_fix
out = force_fix.apply(out, 1)
open(OUT, 'w', encoding='utf-8').write(out)
print('장면', len(scenes), '개 ·', round(len(out) / 1024), 'KB')

"""힘의 작용 8차시 「힘의 평형 관계 · 단원 정리」(동아 지도서 11/15차시)의 새 장면과 시뮬레이션.
build_lessons.py 가 불러 쓴다. 그림은 모두 코드(SVG)로 새로 그린다. 출판사 그림은 쓰지 않는다."""

def _s(t, copy):
    return t.replace('@@COPY@@', copy)

# ---------- 장면 1 · 책상이 책을 떠받치는 힘 (단계별로 하나씩) ----------
NORM = '''<!-- ============ 8. 책상이 떠받치는 힘 ============ -->
<section class="scene s-light" id="sc-norm" data-title="8 · 책은 왜 떨어지지 않을까?" data-sec="8">
  <div class="head"><div class="tag">8 힘의 평형 관계 · 생각하기</div><h1>책은 왜 떨어지지 않을까?</h1></div>
  <svg id="normSvg" class="abs" style="left:120px;top:250px" width="1000" height="700" viewBox="0 0 1000 700"></svg>
  <div class="abs card" style="left:1180px;top:250px;width:620px;padding:30px 38px">
    <div class="mute mid">책상 위에 책이 가만히 놓여 있어요</div>
    <div class="big" style="margin-top:8px">책에 작용하는 힘은 무엇일까?</div>
  </div>
  <div class="abs card st" data-s="1" style="left:1180px;top:470px;width:620px;padding:26px 38px">
    <div class="mid"><b style="color:var(--f1)">중력</b> — 지구가 책을 아래로 끌어당겨요.</div>
  </div>
  <div class="abs card st" data-s="2" style="left:1180px;top:620px;width:620px;padding:26px 38px">
    <div class="mid">그런데 책은 왜 아래로 떨어지지 않을까? 책상이 책을 <b style="color:var(--f2)">위로 떠받치고</b> 있어요.</div>
  </div>
  <div class="abs card st" data-s="3" style="left:1180px;top:810px;width:620px;padding:26px 38px">
    <div class="mid">두 힘은 크기가 같고 · 방향이 반대 · 한 직선 위 → <b class="acc">힘의 평형</b>이라서 책은 계속 정지해 있어요.</div>
  </div>
  @@COPY@@
  <div class="script">책상 위에 책이 놓여 있어요. 책에 작용하는 힘은 무엇일까요? (1단계) 지구가 끌어당기는 중력이 아래로 작용해요. (2단계) 그런데 책은 떨어지지 않죠? 책상이 책을 위로 떠받치는 힘이 작용하기 때문이에요. 이 힘도 책이 받는 힘이에요. (3단계) 두 힘의 크기가 같고 방향이 반대이고 한 직선 위에 있어서 힘의 평형이에요. 그래서 책의 운동 상태가 변하지 않고 정지해 있어요. 가만히 있다고 힘이 없는 것이 아니에요.</div>
</section>
'''

# ---------- 장면 2 · 힘의 평형 만들기 (헬륨 풍선 + 스포이트) ----------
BAL = '''<!-- ============ 8. 힘의 평형 만들기 ============ -->
<section class="scene s-dark" id="sc-bal2" data-title="8 · 해 보기 힘의 평형 만들기" data-sec="8">
  <div class="head"><div class="tag">8 힘의 평형 관계 · 해 보기</div><h1>풍선을 공중에 가만히 떠 있게 만들어 볼까?</h1></div>
  <svg id="bal2Svg" class="abs" style="left:120px;top:250px" width="1060" height="700" viewBox="0 0 1060 700"></svg>
  <div class="abs card nonav" style="left:1240px;top:250px;width:560px;padding:26px 36px">
    <div class="mid" style="font-weight:600">스포이트 속 물의 양 <span id="bal2WO" style="float:right">0 mL</span></div>
    <input id="bal2W" type="range" min="0" max="6" step="1" value="0" style="margin:18px 0 20px" aria-label="스포이트 속 물의 양">
    <div class="seg"><button class="btn" id="bal2Go">풍선 놓기</button><button class="btn ghost" id="bal2Reset">처음으로</button></div>
  </div>
  <div class="abs card" style="left:1240px;top:520px;width:560px;height:440px;padding:22px 32px">
    <div class="mute" style="font-size:26px">결과 모음</div>
    <div id="bal2Res" style="font-size:30px;line-height:1.5;margin-top:6px"></div>
  </div>
  @@COPY@@
  <div class="script">헬륨 풍선에 스포이트를 매달았어요. 스포이트 속 물의 양을 바꾸면 풍선과 스포이트에 작용하는 중력이 달라져요. 물의 양을 정하고 「풍선 놓기」를 누르세요. 풍선이 위로 올라가는지, 내려오는지, 가만히 떠 있는지 보세요. 물의 양을 바꿔 가며 여러 번 해 보고 결과 모음에서 비교해요. 풍선이 가만히 떠 있을 때 풍선에 작용하는 두 힘의 크기를 비교해 보세요. 안전 알림: 실제 실험에서 헬륨 기체는 선생님만 풍선에 넣어요. 헬륨 기체를 마시면 위험해요.</div>
</section>
'''

# ---------- 장면 3 · 두 힘이 평형을 이루는 여러 가지 예 (눌러 보며 하나씩 쌓기) ----------
CASES = '''<!-- ============ 8. 두 힘이 평형을 이루는 예 ============ -->
<section class="scene s-gray" id="sc-cases" data-title="8 · 두 힘이 평형을 이루는 예" data-sec="8">
  <div class="head"><div class="tag">8 힘의 평형 관계 · 사례 살펴보기</div><h1>두 힘이 평형을 이루는 여러 가지 예</h1></div>
  <div class="abs nonav" style="left:120px;top:250px;width:560px">
    <div class="pick" data-case="0" style="margin-bottom:12px;padding:16px 28px"><div class="big" style="font-size:34px">① 책상 위의 책</div></div>
    <div class="pick" data-case="1" style="margin-bottom:12px;padding:16px 28px"><div class="big" style="font-size:34px">② 물에 떠 있는 오리 인형</div></div>
    <div class="pick" data-case="2" style="margin-bottom:12px;padding:16px 28px"><div class="big" style="font-size:34px">③ 용수철에 매달린 추</div></div>
    <div class="pick" data-case="3" style="margin-bottom:12px;padding:16px 28px"><div class="big" style="font-size:34px">④ 당겼지만 안 움직이는 상자</div></div>
    <div class="pick" data-case="4" style="margin-bottom:12px;padding:16px 28px"><div class="big" style="font-size:34px">⑤ 일정한 속력으로 끌리는 상자</div></div>
    <div class="mute" style="font-size:26px;margin-top:6px">하나씩 눌러서 평형인 두 힘을 찾아봐요.</div>
  </div>
  <svg id="caseSvg" class="abs" style="left:720px;top:236px;background:#fff;border-radius:18px" width="1080" height="420" viewBox="0 0 1080 420"></svg>
  <div class="abs card" style="left:720px;top:676px;width:1080px;height:320px;padding:18px 32px">
    <div class="mute" style="font-size:26px">찾은 평형 모음 (한 물체에 작용하는 두 힘)</div>
    <div id="caseTbl" style="font-size:29px;line-height:1.52;margin-top:4px"></div>
  </div>
  @@COPY@@
  <div class="script">여러 가지 상황에서 물체에 작용하는 두 힘을 찾아봐요. 왼쪽 사례를 눌러 보세요. 누를 때마다 그림에 힘 화살표가 나타나고, 아래 모음에 하나씩 쌓여요. 오리 인형은 부력과 중력, 용수철에 매달린 추는 탄성력과 중력이에요. 상자를 당기는 경우에는 당기는 힘과 마찰력이 평형이에요. 움직이지 않을 때는 정지 마찰력, 일정한 속력으로 움직일 때는 운동 마찰력이에요. 상자에는 위아래로 중력과 떠받치는 힘도 작용하고 있고, 이 두 힘도 서로 평형이에요.</div>
</section>
'''

# ---------- 장면 4 · 평형이면 운동 상태는 변하지 않는다 ----------
KEEP = '''<!-- ============ 8. 평형이면 운동 상태 ============ -->
<section class="scene s-dark" id="sc-keep" data-title="8 · 힘의 평형일 때 운동 상태" data-sec="8">
  <div class="head"><div class="tag">8 힘의 평형 관계 · 실험</div><h1>두 힘이 평형이면 운동 상태는 어떻게 될까?</h1></div>
  <svg id="keepSvg" class="abs" style="left:120px;top:250px" width="1100" height="620" viewBox="0 0 1100 620"></svg>
  <div class="abs card nonav" style="left:1280px;top:250px;width:520px;padding:26px 34px">
    <div class="mid mute">상자의 처음 상태 · 두 힘</div>
    <div class="seg" id="kBtns" style="margin-top:12px;flex-direction:column;align-items:stretch">
      <button class="btn ghost" data-m="rest" style="font-size:28px;padding:12px 18px">정지 · 두 힘이 평형</button>
      <button class="btn ghost" data-m="move" style="font-size:28px;padding:12px 18px">운동 · 두 힘이 평형</button>
      <button class="btn ghost" data-m="net" style="font-size:28px;padding:12px 18px">정지 · 두 힘이 평형 아님</button>
    </div>
  </div>
  <div class="abs card" style="left:1280px;top:600px;width:520px;height:390px;padding:18px 30px">
    <div class="mute" style="font-size:26px">결과 모음</div>
    <div id="keepRes" style="font-size:27px;line-height:1.45;margin-top:2px"></div>
  </div>
  <div class="abs mid mute" style="left:120px;top:890px;width:1100px">점은 0.5초마다 찍은 상자의 위치예요. 점 사이가 일정하면 빠르기가 변하지 않아요.</div>
  @@COPY@@
  <div class="script">상자를 줄로 끌어요. 세 가지 상황을 눌러 비교해 봅시다. 첫째, 정지해 있던 상자에 평형인 두 힘이 작용하면? 둘째, 움직이던 상자에 평형인 두 힘이 작용하면? 셋째, 두 힘이 평형이 아니면? 점 사이의 간격으로 빠르기가 변하는지 확인해요. 결과가 아래에 쌓이니까 마지막에 세 가지를 비교해 보세요. 정리하면, 힘의 평형이면 정지한 물체는 계속 정지하고, 운동하던 물체는 같은 빠르기로 계속 운동해요.</div>
</section>
'''

# ---------- 정리 · 힘의 평형 (카드마다 움직이는 그림, 누를 때마다 하나씩) ----------
def _eq_card(step, t, body):
    return ('<div class="card st" data-s="%d" style="padding:22px 26px"><canvas class="endc" data-w="472" data-h="260" '
            'style="display:block;margin:0 auto 12px;border-radius:12px;background:rgba(255,255,255,.05)"></canvas>'
            '<div class="mute mid">%s</div><div class="big" style="margin-top:6px;font-size:36px">%s</div></div>') % (step, t, body)

EQSUM = '''<!-- ============ 8. 정리 · 힘의 평형 ============ -->
<section class="scene s-black" id="sc-eqsum" data-title="8 · 정리 · 힘의 평형" data-sec="8">
  <div class="head"><div class="tag">정리</div><h1>힘의 평형 정리 <span class="mute" style="font-size:.5em">누를 때마다 하나씩</span></h1></div>
  <div class="abs" style="left:120px;top:250px;width:1680px;display:grid;grid-template-columns:repeat(3,1fr);gap:28px">''' + \
    _eq_card(1, '힘의 평형 조건', '크기가 <span style="white-space:nowrap"><span class="blank bk" data-s="1"><i class="no">32</i><b class="ans">같고</b></span></span><br>방향이 <span style="white-space:nowrap"><span class="blank bk" data-s="1"><i class="no">33</i><b class="ans">반대</b></span></span><br>한 <span style="white-space:nowrap"><span class="blank bk" data-s="1"><i class="no">34</i><b class="ans">직선</b></span> 위</span>') + \
    _eq_card(2, '평형일 때 운동 상태', '가만히 있던 물체는<br>계속 <span style="white-space:nowrap"><span class="blank bk" data-s="2"><i class="no">35</i><b class="ans">정지</b></span></span><br>움직이던 물체는<br>같은 <span style="white-space:nowrap"><span class="blank bk" data-s="2"><i class="no">36</i><b class="ans">빠르기</b></span>로</span> 계속') + \
    _eq_card(3, '평형인 두 힘의 예', '중력 ↔ 떠받치는 힘 · 부력<br>당기는 힘 ↔ 마찰력') + '''</div>
  @@COPY@@
  <div class="script">힘의 평형을 정리해요. (1단계) 두 힘이 평형을 이루려면 크기가 같고, 방향이 반대이고, 한 직선 위에 있어야 해요. 알짜힘은 0이에요. (2단계) 평형이면 운동 상태가 변하지 않아요. 정지해 있던 물체는 계속 정지하고, 운동하던 물체는 같은 빠르기로 계속 운동해요. (3단계) 책에 작용하는 중력과 떠받치는 힘, 풍선의 중력과 부력, 일정한 속력으로 끌리는 상자의 당기는 힘과 마찰력이 평형인 두 힘의 예예요.</div>
</section>
'''


def scenes(copy):
    return dict(norm=_s(NORM, copy), bal=_s(BAL, copy), cases=_s(CASES, copy), keep=_s(KEEP, copy), eqsum=_s(EQSUM, copy))


JS = r"""
/* 8. 힘의 평형 관계 · 공통 화살표 (머리 길이 ≈ max(10, 굵기×2.3), 선 길이의 42 % 이하) */
function A2(x1,y1,x2,y2,c,w){w=w||7;var L=Math.hypot(x2-x1,y2-y1);if(L<4)return '';
  var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.42,Math.max(10,w*2.3)),hw=h*.5,bx=x2-ux*h,by=y2-uy*h;
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+c+'" stroke-width="'+w+'"/>'+
   '<polygon points="'+x2+','+y2+' '+(bx-uy*hw)+','+(by+ux*hw)+' '+(bx+uy*hw)+','+(by-ux*hw)+'" fill="'+c+'"/>'}
var C_G='#D93025',C_F='#1A66D9',C_V='#1E8E3E';

/* 8-1. 책상이 책을 떠받치는 힘 */
(function(){
  var sv=$('#normSvg');
  function draw(){
    var s='<rect x="100" y="520" width="800" height="30" rx="6" fill="#A0703F"/><rect x="140" y="550" width="30" height="130" fill="#8A5D33"/><rect x="830" y="550" width="30" height="130" fill="#8A5D33"/>';
    s+='<rect x="380" y="432" width="240" height="88" rx="6" fill="#2F6FB0"/><rect x="408" y="440" width="204" height="72" rx="3" fill="#F2F2F2"/><rect x="380" y="432" width="28" height="88" rx="6" fill="#24588F"/>';
    s+='<line x1="426" y1="462" x2="590" y2="462" stroke="#c9ced6" stroke-width="3"/><line x1="426" y1="486" x2="570" y2="486" stroke="#c9ced6" stroke-width="3"/>';
    s+='<circle cx="500" cy="476" r="6" fill="#1d1d1f"/>';
    s+='<g class="st" data-s="1">'+A2(500,476,500,646,C_G,9)+TX(528,640,'중력',C_G,34,'start')+'</g>';
    s+='<g class="st" data-s="2">'+A2(500,476,500,306,C_F,9)+TX(528,330,'책상이 책을 떠받치는 힘',C_F,32,'start')+'</g>';
    sv.innerHTML=s}
  reg('sc-norm',{enter:draw});
})();

/* 8-2. 힘의 평형 만들기 · 헬륨 풍선 + 스포이트 (실제 힘으로 계산: 부력 0.049 N 일정, 중력 = 풍선·스포이트 0.0196 N + 물 0.0098 N/mL) */
(function(){
  var sv=$('#bal2Svg'),sl=$('#bal2W'),go=$('#bal2Go'),rs=$('#bal2Reset'),out=$('#bal2Res'),vo=$('#bal2WO');
  var FB=0.049,W0=0.0196,DW=0.0098,CD=0.02,PX=240,FS=3061,CY0=300,FLOOR=690,CEIL=14,TUBE=268;
  var y=CY0,v=0,rf=0,t=0,run=false,show=false,rows={},ml=0,lt=0;
  function Wt(m){return Math.round((W0+DW*m)*1e6)/1e6}
  function draw(){
    var cx=480,cy=y,s='';
    s+='<rect x="0" y="0" width="1060" height="'+CEIL+'" fill="#3a3a3c"/><rect x="0" y="'+FLOOR+'" width="1060" height="10" fill="#3a3a3c"/>';
    s+='<defs><radialGradient id="bg2" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#FF9AA2"/><stop offset=".6" stop-color="#F0505E"/><stop offset="1" stop-color="#C3283A"/></radialGradient></defs>';
    /* 풍선 */
    s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="78" ry="96" fill="url(#bg2)"/><ellipse cx="'+(cx-28)+'" cy="'+(cy-40)+'" rx="14" ry="26" fill="#fff" opacity=".35" transform="rotate(25 '+(cx-28)+' '+(cy-40)+')"/>';
    s+='<polygon points="'+cx+','+(cy+94)+' '+(cx-9)+','+(cy+106)+' '+(cx+9)+','+(cy+106)+'" fill="#C3283A"/>';
    s+='<line x1="'+cx+'" y1="'+(cy+106)+'" x2="'+cx+'" y2="'+(cy+124)+'" stroke="#d1d1d6" stroke-width="3"/>';
    /* 스포이트: 고무 부분(위) + 유리관(아래, 물이 아래부터 찬다) */
    s+='<ellipse cx="'+cx+'" cy="'+(cy+138)+'" rx="22" ry="17" fill="#F2C94C"/>';
    var tt=cy+152,th=TUBE-152;
    s+='<rect x="'+(cx-11)+'" y="'+tt+'" width="22" height="'+th+'" rx="5" fill="rgba(210,235,255,.18)" stroke="#9fb3c8" stroke-width="2.5"/>';
    if(ml>0)s+='<rect x="'+(cx-9)+'" y="'+(cy+TUBE-5-ml*(th-10)/6)+'" width="18" height="'+(ml*(th-10)/6)+'" fill="#4DA3FF" opacity=".9"/>';
    for(var i=1;i<=5;i++)s+='<line x1="'+(cx+11)+'" y1="'+(cy+TUBE-5-i*(th-10)/6)+'" x2="'+(cx+19)+'" y2="'+(cy+TUBE-5-i*(th-10)/6)+'" stroke="#9fb3c8" stroke-width="2"/>';
    s+=TX(cx-34,cy+TUBE-30,'스포이트','#a1a1a6',24,'end')+TX(cx-92,cy-80,'헬륨 풍선','#a1a1a6',24,'end');
    if(show){
      var w=Wt(ml),net=Math.round((FB-w)*1e6)/1e6;
      s+='<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#1d1d1f" stroke="#fff" stroke-width="2"/>';
      s+=A2(cx,cy,cx,cy-FB*FS,C_F,8)+TX(cx+22,cy-FB*FS+34,'부력',C_F,32,'start');
      s+=A2(cx,cy,cx,cy+w*FS,C_G,8)+TX(cx+22,cy+w*FS-8,'중력',C_G,32,'start');
      if(Math.abs(v)>0.03)s+=A2(cx+190,cy,cx+190,cy-v*PX*.5,C_V,7)+TX(cx+210,cy+8,'속도',C_V,28,'start');
    }
    sv.innerHTML=s}
  function rowsHtml(){var ks=Object.keys(rows).map(Number).sort(function(a,b){return a-b}),h='',hov=false;
    ks.forEach(function(k){var r=rows[k];if(r.k==='hov')hov=true;
      var q=r.t.split('|');h+='<div style="margin-bottom:6px;'+(r.k==='hov'?'color:#34C759;font-weight:700':'')+'">물 '+k+' mL → '+q[0]+(q[1]?' <span style="font-size:24px;opacity:.85">('+q[1]+')</span>':'')+'</div>'});
    if(hov)h+='<div style="margin-top:8px;color:#FFD60A;font-size:28px">떠 있을 때: 부력 = 중력 → 알짜힘 0 → 운동 상태가 변하지 않아요.</div>';
    out.innerHTML=h}
  function end(kind,text){run=false;go.disabled=false;sl.disabled=false;rows[ml]={k:kind,t:text};rowsHtml()}
  function frame(ts){
    var dt=Math.min(.04,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    var w=Wt(ml),net=FB-w,m=w/9.8+0.0003,n=6,h=dt/n;
    for(var i=0;i<n;i++){var a=(net-CD*v)/m;v+=a*h;y-=v*PX*h}
    var hitC=y-96<=CEIL,hitF=y+TUBE>=FLOOR;
    if(hitC){y=CEIL+96;v=0;draw();return end('up','위로 올라가요|부력 > 중력')}
    if(hitF){y=FLOOR-TUBE;v=0;draw();return end('down','아래로 내려가요|부력 < 중력')}
    draw();
    if(Math.abs(net)<1e-6&&t>=3.2){return end('hov','제자리에 떠 있어요|부력 = 중력')}
    if(t>8){return end(net>0?'up':'down','계속 움직여요|')}
    rf=requestAnimationFrame(frame)}
  function reset(){cancelAnimationFrame(rf);run=false;show=false;y=CY0;v=0;t=0;go.disabled=false;sl.disabled=false;draw()}
  sl.addEventListener('input',function(){ml=+sl.value;vo.textContent=ml+' mL';if(!run){show=false;y=CY0;v=0;draw()}});
  go.addEventListener('click',function(){if(run)return;ml=+sl.value;y=CY0;v=0;t=0;lt=0;show=true;run=true;go.disabled=true;sl.disabled=true;rf=requestAnimationFrame(frame)});
  rs.addEventListener('click',reset);
  reg('sc-bal2',{enter:function(){rows={};out.innerHTML='';sl.value=0;ml=0;vo.textContent='0 mL';reset()},leave:function(){cancelAnimationFrame(rf);run=false}});
})();

/* 8-3. 두 힘이 평형을 이루는 예 · 눌러 보며 아래에 쌓기 */
(function(){
  var sv=$('#caseSvg'),tb=$('#caseTbl'),btns=$$('#sc-cases [data-case]'),seen=[];
  var NAME=['책상 위의 책','물에 떠 있는 오리 인형','용수철에 매달린 추','당겼지만 움직이지 않는 상자','일정한 속력으로 끌리는 상자'];
  var PAIR=['중력 ↔ 책상이 떠받치는 힘','중력 ↔ 부력','중력 ↔ 용수철의 탄성력','당기는 힘 ↔ 정지 마찰력','당기는 힘 ↔ 운동 마찰력'];
  function T(x,y,t,c,s,a){return TX(x,y,t,c,s||30,a)}
  function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="6" fill="#1d1d1f"/>'}
  function title(t){return TX(40,52,t,'#4b5563',30,'start')}
  function floor(y){return '<rect x="60" y="'+y+'" width="960" height="14" rx="3" fill="#8A5D33"/>'}
  function boxDraw(x,y){return '<rect x="'+(x-100)+'" y="'+(y-100)+'" width="200" height="100" rx="8" fill="#E8B878"/><rect x="'+(x-100)+'" y="'+(y-100)+'" width="200" height="14" rx="6" fill="#d19d5c"/>'}
  var DRAW=[
    function(){var s=title('① 책상 위의 책');
      s+='<rect x="300" y="250" width="480" height="24" rx="5" fill="#A0703F"/><rect x="330" y="274" width="24" height="120" fill="#8A5D33"/><rect x="726" y="274" width="24" height="120" fill="#8A5D33"/>';
      s+='<rect x="440" y="190" width="200" height="60" rx="5" fill="#2F6FB0"/><rect x="464" y="196" width="170" height="48" rx="3" fill="#F2F2F2"/><rect x="440" y="190" width="24" height="60" rx="5" fill="#24588F"/>'+dot(540,220);
      s+=A2(540,220,540,100,C_F,8)+T(560,128,'떠받치는 힘',C_F)+A2(540,220,540,340,C_G,8)+T(560,350,'중력',C_G);return s},
    function(){var s=title('② 물에 떠 있는 오리 인형');
      s+='<rect x="260" y="250" width="560" height="150" fill="#BFE3F4"/><path d="M260 250 q35 -9 70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0 t70 0" stroke="#7CC3E3" stroke-width="4" fill="none"/>';
      s+='<g transform="translate(540 246)"><path d="M-50 -6 Q-52 26 0 26 Q50 26 54 -8 Q26 -4 8 -22 Q-26 -26 -50 -6 Z" fill="#FFD23F"/><circle cx="28" cy="-36" r="21" fill="#FFD23F"/><path d="M44 -36 L64 -31 L44 -26 Z" fill="#F28C28"/><circle cx="34" cy="-41" r="3" fill="#1d1d1f"/></g>';
      s+='<rect x="260" y="250" width="560" height="150" fill="rgba(120,190,225,.32)"/>'+dot(540,236);
      s+=A2(540,236,540,110,C_F,8)+T(560,138,'부력',C_F)+A2(540,236,540,362,C_G,8)+T(560,376,'중력',C_G);return s},
    function(){var s=title('③ 용수철에 매달린 추');
      s+='<rect x="400" y="64" width="280" height="14" rx="3" fill="#6B7280"/>';
      var p='M540 78 L540 98';for(var i=1;i<=8;i++)p+=' L'+(540+(i%2?20:-20))+' '+(98+i*10);p+=' L540 188 L540 204';
      s+='<path d="'+p+'" stroke="#9CA3AF" stroke-width="5" fill="none" stroke-linejoin="round"/>';
      s+='<rect x="490" y="204" width="100" height="80" rx="8" fill="#6B7280"/><text x="540" y="262" fill="#fff" font-size="30" font-weight="700" text-anchor="middle">추</text>'+dot(540,244);
      s+=A2(540,244,540,126,C_F,8)+T(580,160,'탄성력',C_F)+A2(540,244,540,362,C_G,8)+T(580,372,'중력',C_G);return s},
    function(){return pull(false)},
    function(){return pull(true)}
  ];
  function pull(mv){var s=title(mv?'⑤ 일정한 속력으로 끌리는 상자':'④ 당겼지만 움직이지 않는 상자');
    s+=floor(276);s+=boxDraw(480,276);
    s+='<line x1="580" y1="226" x2="860" y2="226" stroke="#6b7280" stroke-width="3"/><rect x="860" y="206" width="150" height="40" rx="8" fill="#6B7280"/><text x="935" y="234" fill="#fff" font-size="24" font-weight="700" text-anchor="middle">용수철저울</text>';
    s+=dot(480,226);
    s+=A2(580,226,740,226,C_F,9)+T(660,200,'당기는 힘',C_F,28);
    s+=A2(480,290,320,290,C_F,9)+T(400,332,mv?'운동 마찰력':'정지 마찰력',C_F,28);
    s+='<g opacity=".85">'+A2(480,226,480,124,C_F,5)+A2(480,226,480,328,C_G,5)+'</g>';
    s+=T(462,132,'떠받치는 힘',C_F,22,'end')+T(500,372,'중력',C_G,22,'start');
    s+=T(60,404,'※ 위아래의 중력과 떠받치는 힘도 서로 평형이에요. 여기서는 수평 방향의 두 힘을 찾아요.','#6e6e73',22,'start');
    if(mv){s+='<line x1="600" y1="150" x2="720" y2="150" stroke="#8E8E93" stroke-width="4" stroke-dasharray="9 7"/>'+A2(716,150,770,150,'#8E8E93',4)+T(790,158,'운동 방향','#6e6e73',24,'start')}
    return s}
  function renderTbl(){var h='';seen.forEach(function(i,k){h+='<div>'+(k+1)+'. '+NAME[i]+' : <b style="color:#0066cc">'+PAIR[i]+'</b></div>'});tb.innerHTML=h}
  btns.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.case;
    btns.forEach(function(x){x.classList.toggle('sel',x===b)});sv.innerHTML=DRAW[i]();
    if(seen.indexOf(i)<0){seen.push(i);renderTbl()}})});
  reg('sc-cases',{enter:function(){seen=[];btns.forEach(function(x){x.classList.remove('sel')});sv.innerHTML='<text x="540" y="214" fill="#9a9aa0" font-size="34" font-weight="600" text-anchor="middle">왼쪽 사례를 눌러 보세요</text>';tb.innerHTML=''}});
})();

/* 8-4. 평형이면 운동 상태가 변하지 않는다 · 점은 0.5초마다 (1 m = 200 px) */
(function(){
  var sv=$('#keepSvg'),res=$('#keepRes'),mode='',rf=0,P=null,rows={};
  var X0=160,GY=470,PXM=200,M=2,FRIC=5;
  var INFO={rest:'계속 정지 (점이 한 곳에 겹쳐요)',move:'같은 빠르기로 계속 운동',net:'점점 빨라져요 (점 사이가 넓어져요)'};
  var NAMEK={rest:'정지 · 평형',move:'운동 · 평형',net:'정지 · 평형 아님'};
  function draw(){var s='<rect x="0" y="'+GY+'" width="1100" height="16" rx="3" fill="#3a3a3c"/>';
    if(!P){s+=TX(550,300,'오른쪽에서 처음 상태를 눌러 보세요',MU,34);sv.innerHTML=s;return}
    var b=P.b,pull=P.pull;
    P.pts.forEach(function(p){s+='<circle cx="'+p+'" cy="'+(GY-55)+'" r="10" fill="#FF9F43" opacity=".5"/>'});
    s+='<rect x="'+(b.x-80)+'" y="'+(GY-110)+'" width="160" height="110" rx="8" fill="#E8B878"/><rect x="'+(b.x-80)+'" y="'+(GY-110)+'" width="160" height="12" rx="6" fill="#d19d5c"/>';
    s+='<circle cx="'+b.x+'" cy="'+(GY-55)+'" r="6" fill="#1d1d1f"/>';
    s+=A2(b.x+80,GY-55,b.x+80+pull*24,GY-55,C_F,8)+TX(b.x+80+pull*12,GY-84,'당기는 힘',C_F,26);
    s+=A2(b.x,GY-2,b.x-FRIC*24,GY-2,C_F,8)+TX(b.x-FRIC*12,GY+44,'마찰력',C_F,26);
    s+='<g opacity=".85">'+A2(b.x,GY-55,b.x,GY-175,C_F,5)+A2(b.x,GY-55,b.x,GY+60,C_G,5)+'</g>';
    if(b.v>2)s+=A2(b.x,GY-215,b.x+b.v*.9,GY-215,C_V,8)+TX(b.x-6,GY-228,'속도',C_V,26,'end');
    sv.innerHTML=s}
  function rowsHtml(){var h='';['rest','move','net'].forEach(function(k){if(rows[k])h+='<div style="margin-bottom:8px"><b style="color:#FFD60A">'+NAMEK[k]+'</b><br>'+rows[k]+'</div>'});res.innerHTML=h}
  function loop(ts){var dt=Math.min(.05,(ts-(P.lt||ts))/1000);P.lt=ts;var b=P.b,n=8,h=dt/n;
    for(var i=0;i<n;i++){var a=(P.pull-FRIC)/M*PXM;if(P.mode==='rest'||P.mode==='move'){a=0}b.v+=a*h;b.x+=b.v*h;b.t+=h}
    if(b.t-P.last>=.5-1e-9){P.last=b.t;P.pts.push(b.x)}
    draw();
    if(b.t>=6||b.x>1000){rows[P.mode]=INFO[P.mode];rowsHtml();return}
    rf=requestAnimationFrame(loop)}
  $('#kBtns').addEventListener('click',function(e){var bt=e.target.closest('button');if(!bt)return;cancelAnimationFrame(rf);mode=bt.dataset.m;
    $$('button',$('#kBtns')).forEach(function(x){x.classList.toggle('sel',x===bt)});
    P={mode:mode,pull:mode==='net'?6:5,b:{x:X0,v:mode==='move'?120:0,t:0},pts:[X0],last:0,lt:0};draw();rf=requestAnimationFrame(loop)});
  reg('sc-keep',{enter:function(){cancelAnimationFrame(rf);P=null;rows={};res.innerHTML='';$$('button',$('#kBtns')).forEach(function(x){x.classList.remove('sel')});draw()},leave:function(){cancelAnimationFrame(rf)}});
})();
"""

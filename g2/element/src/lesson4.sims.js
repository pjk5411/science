/* 물질의 구성 4차시 「원자의 구조」 · 장면 그림과 실험 연결
   실험: el4-core.js 의 EL4.createBuild · createGate. 글씨 도구는 EL1.
   과학 약속: 전자는 고리 없이 퍼져 움직이게 그린다. 원자핵·알갱이 크기는 과장이라고 밝힌다. 표지에는 원자 속(답)을 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.15):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-atom','#buCv','#buLog','#buRe',function(){return EL4.createBuild()});
bindLab('sc-gate','#gaCv','#gaLog','#gaRe',function(){return EL4.createGate()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,D2R=Math.PI/180;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pulse(t){return .65+.35*Math.sin(t*3)}
function ring(c,t,x,y,r){c.save();c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=pulse(t);c.setLineDash([12,9]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.restore()}
function seg(c,x1,y1,x2,y2,col,w,dash){c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.9)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
function glow(c,x,y,r,col){var g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}


var E = EL1, K = EL4, T = E.T, bx = E.box;
/* 원소의 방 문 */
function door(c, x, y, w, h, name, col) {
  bx(c, x, y, w, h, 18, '#22344c', col, 5); bx(c, x + 22, y + 90, w - 44, h - 90, 10, '#0a121e', 'rgba(255,255,255,.3)', 2);
  T(c, name, x + w / 2, y + 62, '#fff', 40);
}
/* 정체를 알 수 없는 원자 (속을 보여 주지 않음) */
function ball(c, x, y, r, t, hue) {
  glow(c, x, y, r * 1.7, 'rgba(' + hue + ',.35)');
  var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r);
  g.addColorStop(0, '#eef6ff'); g.addColorStop(.5, 'rgb(' + hue + ')'); g.addColorStop(1, '#1b2c48');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st), b = Math.sin(t * 1.6) * 8;
  if (s === 1) { [['철', 'Fe', 300], ['금', 'Au', 820]].forEach(function (v, i) { ball(c, v[2], 330 + (i ? -b : b), 130, t, i ? '214,170,70' : '130,146,168'); pill(c, v[0] + ' 원자 · ' + v[1], v[2], 590, '#ffd60a', 42); }); return; }
  door(c, 60, 70, 420, 360, '철 방', '#9fd3ff'); door(c, 640, 70, 420, 360, '알루미늄 방', '#ffbf6b');
  ball(c, 560, 580 + b, 105, t, '150,170,200');
  T(c, '?', 560, 610 + b, '#fff', 90);
  if (s === 3) pill(c, '색·모양으로는 가릴 수 없어요', 560, 730, '#7cf29a', 38);
  if (s >= 4) pill(c, '원자 속의 무엇을 볼까?', 560, 730, '#ffd60a', 42);
});
function tagLine(c, x1, y1, x2, y2, s, col) { seg(c, x1, y1, x2, y2, col, 3); pill(c, s, x2, y2 + (y2 < y1 ? -16 : 38), col, 34); }
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), X = 480, Y = 390;
  pill(c, '리튬 원자 모형', 190, 70, '#fff', 34);
  K.atom(c, X, Y, 3, 4, 3, 300, t, { r: 30, er: 21, still: true });
  if (s <= 2) { ring(c, t, X, Y, 100); }
  if (s === 1) tagLine(c, X + 75, Y - 70, 890, 190, ok(1) ? '원자핵' : '?', '#ffd60a');
  if (s === 2) {
    bx(c, 790, 230, 300, 330, 22, '#17283c', 'rgba(255,255,255,.35)', 2); seg(c, X + 100, Y, 790, 390, '#ffd60a', 3);
    K.bead(c, 'p', 860, 310, 38); T(c, '양성자', 985, 300, '#ff9d8f', 34); T(c, '(+)', 985, 345, '#fff', 34);
    K.bead(c, 'n', 860, 470, 38); T(c, '중성자', 985, 460, '#d5dbe4', 34); T(c, '전하 없음', 985, 505, '#fff', 30);
  }
  if (s === 3) {
    var inner = 30 * 1.3 * Math.sqrt(7) + 27;
    for (var i = 0; i < 3; i++) { var q = K.epos(i, t * .25, 300, inner); ring(c, t, X + q[0], Y + q[1], 36); }
    bx(c, 830, 260, 260, 250, 22, '#17283c', 'rgba(255,255,255,.35)', 2); K.bead(c, 'e', 960, 345, 34); T(c, ok(2) ? '전자' : '?', 960, 430, '#9fd3ff', 38); T(c, '(−)', 960, 478, '#fff', 34);
  }
  if (s >= 4) { bx(c, 790, 250, 300, 290, 22, '#17283c', '#7cf29a', 4); T(c, '모형', 940, 330, '#7cf29a', 50); T(c, '실제 모습이', 940, 420, '#fff', 34); T(c, '아니에요', 940, 472, '#fff', 34); }
});
function pitch(c, x, y, w, h) {
  bx(c, x - 30, y - 30, w + 60, h + 60, 90, '#3a4658', '#8fa0ba', 4);
  for (var i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#2e8a47' : '#349a50'; c.fillRect(x + i * w / 10, y, w / 10 + 1, h); }
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.strokeRect(x + 14, y + 14, w - 28, h - 28);
  seg(c, x + w / 2, y + 14, x + w / 2, y + h - 14, 'rgba(255,255,255,.85)', 3);
  c.beginPath(); c.arc(x + w / 2, y + h / 2, h * .17, 0, TAU); c.stroke();
  c.strokeRect(x + 14, y + h * .24, w * .13, h * .52); c.strokeRect(x + w - 14 - w * .13, y + h * .24, w * .13, h * .52);
}
concept('sc-c2', '#c2Cv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s <= 2) {
    pitch(c, 110, 150, 900, 450);
    if (s === 2) { c.fillStyle = 'rgba(8,14,26,.72)'; c.beginPath(); c.roundRect(80, 120, 960, 510, 90); c.fill();
      for (var i = 0; i < 3; i++) { var q = K.epos(i, t * .5, 250, 60); K.bead(c, 'e', 560 + q[0] * 1.8, 375 + q[1] * .9, 9); }
      T(c, '대부분 빈 곳', 560, 300, '#9fd3ff', 60); }
    c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(560, 375, 8, 0, TAU); c.fill(); ring(c, t, 560, 375, 38);
    pill(c, '원자를 경기장 크기로 늘린다면', 560, 80, '#fff', 38);
    pill(c, s === 1 ? '가운데 점 = 개미 한 마리쯤' : '전자가 있는 넓은 곳은 거의 비어 있어요', 560, 720, '#ffd60a', 38);
    return;
  }
  /* 질량 견주기: 양팔저울 비유 */
  var tl = .2;
  c.save(); c.translate(560, 300); c.fillStyle = '#8fa0ba'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-60, 330); c.lineTo(60, 330); c.closePath(); c.fill(); c.restore();
  var lx = 560 - 350 * Math.cos(tl), ly = 300 + 350 * Math.sin(tl), rx = 560 + 350 * Math.cos(tl), ry = 300 - 350 * Math.sin(tl);
  seg(c, lx, ly, rx, ry, '#d9e2f0', 14); dot(c, 560, 300, 18, '#ffd60a');
  [[lx, ly], [rx, ry]].forEach(function (p, i) { seg(c, p[0], p[1], p[0] - 110, p[1] + 180, '#d9e2f0', 4); seg(c, p[0], p[1], p[0] + 110, p[1] + 180, '#d9e2f0', 4); bx(c, p[0] - 140, p[1] + 180, 280, 24, 12, '#c9d2de', '#66707e', 3);
    if (i === 0) K.nucleus(c, p[0], p[1] + 115, 3, 4, 26); else for (var j = 0; j < 3; j++) K.bead(c, 'e', p[0] - 56 + j * 56, p[1] + 160, 18); });
  pill(c, '원자핵', lx, ly + 270, '#ff9d8f', 40); pill(c, '전자 모두', rx, ry + 270, '#9fd3ff', 40);
  pill(c, s === 3 ? '질량은 원자핵에 몰려 있어요' : '전자는 아주 가벼워요', 560, 110, s === 3 ? '#ffd60a' : '#7cf29a', 40);
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s === 1) {
    pill(c, '붕소 원자', 560, 70, '#fff', 40); K.atom(c, 560, 320, 5, 0, 5, 220, t, { r: 24, er: 18, still: true });
    T(c, '(+1) × 5  =  +5', 300, 600, '#ff9d8f', 44); T(c, '(−1) × 5  =  −5', 820, 600, '#9fd3ff', 44);
    pill(c, ok(3) ? '합하면 0 → 중성' : '합하면 0', 560, 710, '#ffd60a', 48); return;
  }
  if (s === 2) {
    [[3, '리튬', 200], [5, '붕소', 560], [8, '산소', 920]].forEach(function (v) { K.atom(c, v[2], 310, v[0], 0, v[0], 170, t, { r: 16, er: 13, still: true }); pill(c, v[1], v[2], 100, '#fff', 40); if (ok(4)) T(c, '양성자 ' + v[0] + '개', v[2], 560, '#ff9d8f', 40); });
    pill(c, ok(4) ? '양성자 수가 다르면 다른 원소' : '무엇이 다를까?', 560, 690, '#ffd60a', 44); return;
  }
  if (s === 3) {
    K.atom(c, 290, 330, 3, 0, 2, 210, t, { r: 28, er: 19, still: true }); K.atom(c, 830, 330, 9, 0, 10, 210, t, { r: 18, er: 15, still: true });
    var u = (t % 3) / 3; arrow(c, 500, 330, 620, 330, '#ffd60a', 9); K.bead(c, 'e', 430 + u * 260, 250 - Math.sin(u * Math.PI) * 80, 22);
    pill(c, '리튬 · 양성자 3', 290, 620, '#fff', 36); pill(c, '플루오린 · 양성자 9', 830, 620, '#fff', 36);
    pill(c, '전자가 옮겨 가도 원소는 그대로', 560, 720, '#7cf29a', 40); return;
  }
  [[7, '질소 원자', 300], [11, '나트륨 원자', 820]].forEach(function (v) { K.atom(c, v[2], 330, v[0], 0, v[0], 240, t, { r: 19, er: 15, still: true }); pill(c, v[1], v[2], 70, '#fff', 40); T(c, '양성자 ' + v[0] + '개', v[2], 640, '#ff9d8f', 44); T(c, '전자 ' + v[0] + '개', v[2], 705, '#9fd3ff', 40); });
});

/* 표지: 속이 보이지 않는 원자들 (원자핵·전하·수는 그리지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#132a45'); g.addColorStop(1, '#070d18'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[1420, 370, 200, '130,146,168'], [1100, 200, 70, '214,170,70'], [1780, 170, 56, '200,120,90'], [1760, 610, 90, '214,170,70'], [1100, 610, 56, '120,170,140'], [800, 670, 34, '130,146,168'], [380, 650, 44, '200,120,90']].forEach(function (v, i) {
    ball(c, v[0] + Math.cos(t * .4 + i * 1.3) * 14, v[1] + Math.sin(t * .6 + i * 1.9) * 16, v[2], t, v[3]);
  });
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); K.atom(c, 160, 150, 3, 4, 3, 125, t, { r: 17, er: 12 }); T(c, '가운데 원자핵', 385, 120, '#ff9d8f', 28, 'center', 800, 200); T(c, '주위에 전자', 385, 190, '#9fd3ff', 28, 'center', 800, 200); },
  function (c, w, h, t) { endBg(c, w, h); for (var i = 0; i < 5; i++) { K.bead(c, 'p', 80 + i * 84, 85, 30); K.bead(c, 'e', 80 + i * 84, 175 + Math.sin(t * 2 + i) * 5, 24); } T(c, '+5 와 −5 → 합 0', 248, 262, '#ffd60a', 38, 'center', 800, 470); },
  function (c, w, h, t) { endBg(c, w, h); K.atom(c, 122, 125, 3, 0, 3, 100, t, { r: 15, er: 10 }); K.atom(c, 374, 125, 8, 0, 8, 100, t, { r: 11, er: 9 }); T(c, '≠', 248, 150, '#ff8a75', 60); T(c, '양성자 3', 122, 270, '#fff', 30); T(c, '양성자 8', 374, 270, '#fff', 30); }
];
}catch(e){console.error(e)}
runScenes();

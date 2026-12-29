/* 물질의 구성 6차시 「닮은 원소 찾기」 · 장면 그림과 실험 연결
   실험: el6-core.js 의 EL6.createKin · createWater. 글씨 도구는 EL1, 표는 EL5.
   과학 약속: 같은 족 원소는 성질이 비슷하다(수소는 예외). 1족 물 반응의 원리·반응성 비교는 다루지 않는다. 표지에는 답(족·수소·화살표)을 그리지 않는다.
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
bindLab('sc-kin','#knCv','#knLog','#knRe',function(){return EL6.createKin()});
bindLab('sc-water','#waCv','#waLog','#waRe',function(){return EL6.createWater()});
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



var E = EL1, P = EL5, K = EL6, T = E.T, bx = E.box;
function lit(st, k) { return st === k ? 1 : .32; }
function flask(c, x, y, t) { /* 비행선: 둥근 몸통·꼬리날개·객실 */
  var g = c.createLinearGradient(0, y - 90, 0, y + 90); g.addColorStop(0, '#eef3f9'); g.addColorStop(1, '#7d8ea6');
  c.fillStyle = '#b4453a'; c.beginPath(); c.moveTo(x - 150, y); c.lineTo(x - 245, y - 82); c.quadraticCurveTo(x - 215, y - 20, x - 205, y); c.quadraticCurveTo(x - 215, y + 20, x - 245, y + 82); c.closePath(); c.fill();
  c.fillStyle = g; c.beginPath(); c.moveTo(x - 215, y); c.bezierCurveTo(x - 140, y - 75, x + 40, y - 112, x + 160, y - 70); c.bezierCurveTo(x + 235, y - 40, x + 235, y + 40, x + 160, y + 70); c.bezierCurveTo(x + 40, y + 112, x - 140, y + 75, x - 215, y); c.fill();
  c.strokeStyle = 'rgba(40,60,90,.35)'; c.lineWidth = 2; [-46, 0, 46].forEach(function (d) { c.beginPath(); c.moveTo(x - 212, y); c.quadraticCurveTo(x, y + d * 2.1, x + 205, y + d * .55); c.stroke(); });
  bx(c, x - 40, y + 90, 110, 30, 12, '#33445c', '#cfd8e3', 2); [0, 1, 2].forEach(function (i) { bx(c, x - 26 + i * 30, y + 97, 20, 13, 3, '#ffe9a0'); });
}
function neon(c, x, y, k, t) { /* 네온 광고판: 유리관 */
  function path() { c.beginPath(); c.moveTo(x - 90 * k, y + 20 * k); c.bezierCurveTo(x - 90 * k, y - 90 * k, x - 10 * k, y - 80 * k, x, y - 25 * k); c.bezierCurveTo(x + 10 * k, y - 80 * k, x + 90 * k, y - 90 * k, x + 90 * k, y + 20 * k); c.quadraticCurveTo(x + 60 * k, y + 75 * k, x, y + 105 * k); c.quadraticCurveTo(x - 60 * k, y + 75 * k, x - 90 * k, y + 20 * k); }
  c.save(); c.lineJoin = 'round'; c.shadowColor = '#ff5b2e'; c.shadowBlur = 36 + 8 * Math.sin(t * 3); c.strokeStyle = '#ff6a3d'; c.lineWidth = 15 * k; path(); c.stroke(); c.shadowBlur = 0; c.strokeStyle = '#ffd9c4'; c.lineWidth = 4 * k; path(); c.stroke(); c.restore();
}
function weld(c, x, y, t) { /* 용접: 노즐에서 나온 아르곤이 불꽃 둘레를 감쌈 */
  bx(c, x - 190, y + 80, 380, 46, 6, '#8793a5', '#cfd8e3', 3);
  var g = c.createRadialGradient(x, y + 62, 4, x, y + 62, 120); g.addColorStop(0, 'rgba(150,120,255,.45)'); g.addColorStop(1, 'rgba(150,120,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 30, y - 20); c.quadraticCurveTo(x - 140, y + 40, x - 130, y + 80); c.lineTo(x + 130, y + 80); c.quadraticCurveTo(x + 140, y + 40, x + 30, y - 20); c.fill();
  bx(c, x - 32, y - 130, 64, 110, 12, '#45566e', '#cfd8e3', 3); bx(c, x - 5, y - 20, 10, 46, 3, '#d9dee6');
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y + 62, 12 + 3 * Math.sin(t * 19), 0, TAU); c.fill(); c.strokeStyle = '#ffe27a'; c.lineWidth = 3; for (var i = 0; i < 8; i++) { var a = 3.4 + i * .37 + Math.sin(t * 9 + i) * .1, r = 26 + ((t * 90 + i * 23) % 40); c.beginPath(); c.moveTo(x + Math.cos(a) * r, y + 68 + Math.sin(a) * r * .7); c.lineTo(x + Math.cos(a) * (r + 14), y + 68 + Math.sin(a) * (r + 14) * .7); c.stroke(); }
}
function jar(c, x, y, k) { /* 석유 속 금속 조각 */
  c.save(); bx(c, x - 80 * k, y - 120 * k, 160 * k, 36 * k, 8, '#3d4a5e', '#cfd8e3', 3);
  bx(c, x - 90 * k, y - 84 * k, 180 * k, 224 * k, 26 * k, 'rgba(190,220,255,.12)', 'rgba(220,240,255,.8)', 4); bx(c, x - 84 * k, y - 40 * k, 168 * k, 174 * k, 20 * k, 'rgba(232,196,96,.5)');
  K.lump(c, x - 30 * k, y + 108 * k, 34 * k, 'Na', .15); K.lump(c, x + 34 * k, y + 112 * k, 30 * k, 'Na', .25); c.restore();
}
var G1 = { x: 80, y: 130, cw: 56, ch: 62 };
function mini20(c, hi, col) { P.table(c, { x: G1.x, y: G1.y, cw: G1.cw, ch: G1.ch, max: 20, num: false, col: function (z) { return hi(z) ? [col, '#fff', '#10233b'] : null; } }); }
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  c.save(); c.globalAlpha = s === 4 ? 1 : lit(s, 1); flask(c, 330, 190 + Math.sin(t) * 8, t); c.globalAlpha = s === 4 ? 1 : lit(s, 2); neon(c, 820, 190, 1.1, t); c.globalAlpha = s === 4 ? 1 : lit(s, 3); jar(c, 560, 520, 1.15); c.restore();
  pill(c, s === 1 ? '하늘에 뜨는 비행선' : s === 2 ? '빛나는 광고판' : s === 3 ? '기름 속에 담긴 금속' : '어떤 원소끼리 닮았을까?', 560, 732, '#ffd60a', 38);
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), i;
  [['Li', '리튬'], ['Na', '나트륨'], ['K', '칼륨']].forEach(function (v, j) { var x = 200 + j * 360; K.lump(c, x, 190, 90, v[0], s === 1 ? .6 + .4 * pulse(t) : .5); pill(c, v[1], x, 345, '#fff', 36);
    if (s === 2) { bx(c, x - 120, 450, 240, 150, 20, 'rgba(80,160,230,.5)', '#bfe0ff', 3); K.lump(c, x + Math.sin(t * 2 + j) * 40, 452, 30, v[0], .5); for (i = 0; i < 8; i++) { var p = (t + i * .125) % 1; c.strokeStyle = 'rgba(255,255,255,' + (1 - p) + ')'; c.lineWidth = 3; c.beginPath(); c.arc(x + Math.sin(t * 2 + j) * 40 + Math.sin(i * 2.4) * 42, 470 - p * 90, 5 + i % 3 * 2, 0, TAU); c.stroke(); } } });
  if (s === 1) pill(c, '칼로 잘리는 은백색 금속', 560, 500, '#ffd60a', 38);
  if (s === 2) pill(c, ok(1) ? '물에 떠서 수소 기체 발생' : '물에 떠서 기체 발생', 560, 700, '#ffd60a', 38);
  if (s >= 3) { c.save(); c.translate(0, 290); P.table(c, { x: G1.x + 20, y: 110, cw: 52, ch: 58, max: 20, num: false, col: function (z) { if (z === 3 || z === 11 || z === 19) return ['#ffd60a', '#fff', '#10233b']; if (z === 1 && s >= 4) return ['#8a2f2a', '#fff', '#fff']; return null; } }); c.restore(); }
  if (s === 3) pill(c, ok(2) ? '셋 다 왼쪽 끝 세로줄, 1족' : '셋 다 같은 세로줄', 560, 728, '#ffd60a', 36);
  if (s >= 4) pill(c, '수소(H)는 같은 칸이지만 성질이 달라요', 560, 728, '#ff9d8f', 36);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s <= 2) { mini20(c, function (z) { return z === 2 || z === 10 || z === 18; }, '#9fd3ff'); ['헬륨', '네온', '아르곤'].forEach(function (n, i) { pill(c, n, 220 + i * 340, 540, '#9fd3ff', 36); });
    pill(c, s === 1 ? (ok(3) ? '거의 반응하지 않는 기체' : '색이 없는 기체') : (ok(4) ? '오른쪽 끝 세로줄, 18족' : '같은 세로줄'), 560, 680, '#ffd60a', 40); return; }
  if (s === 3) { flask(c, 580, 330 + Math.sin(t) * 10, t); pill(c, '헬륨: 가볍고 타지 않아 비행선에', 560, 650, '#ffd60a', 40); }
  if (s === 4) { neon(c, 560, 330, 2, t); pill(c, '네온: 전류가 흐르면 빛나서 광고판에', 560, 650, '#ffd60a', 40); }
  if (s >= 5) { weld(c, 560, 340, t); pill(c, '아르곤: 뜨거운 금속을 산소로부터 보호', 560, 650, '#ffd60a', 40); }
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), o = { x: 29, y: 110, cw: 59, ch: 58, gap: 10, num: false };
  o.col = function (z, q) {
    if (q.g === 1 && z > 1) return s >= 3 && (z === 37 || z === 55) ? ['#ffd60a', '#fff', '#10233b'] : ['#9a5522', '#ffb27a', '#fff'];
    if (q.g === 18) return s >= 3 && (z === 36 || z === 54) ? ['#ffd60a', '#fff', '#10233b'] : ['#24648f', '#9fd3ff', '#fff'];
    if (s === 2 && z === 17) return ['#1f7a44', '#7cf29a', '#fff'];
    return null; };
  P.table(c, o);
  if (s === 1) pill(c, '같은 세로줄 = 닮은 성질', 560, 710, '#ffd60a', 40);
  if (s === 2) { pill(c, '나트륨(1족)과 염소(17족)는', 560, 682, '#7cf29a', 34); pill(c, '다른 세로줄이라 성질이 달라요', 560, 738, '#7cf29a', 36); }
  if (s >= 3) pill(c, ok(5) ? '루비듐·세슘·크립톤·제논도 예측' : '아직 안 해 본 원소는?', 560, 710, '#ffd60a', 38);
  T(c, '1족', 58, 90, '#ffb27a', 28); T(c, '18족', 1061, 90, '#9fd3ff', 28);
});

/* 표지: 비행선 · 네온 광고판 · 기름 속 금속 (이름·족·성질은 쓰지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#152a4a'); g.addColorStop(1, '#060a14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (var i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,255,255,' + (.2 + .4 * Math.abs(Math.sin(t + i))) + ')'; c.beginPath(); c.arc(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920), ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*700), 1.8, 0, TAU); c.fill(); }
  c.save(); c.translate(1340 + Math.sin(t * .35) * 40, 230 + Math.sin(t * .8) * 12); c.scale(1.15, 1.15); flask(c, 0, 0, t); c.restore();
  neon(c, 1130, 560, 1.1, t); jar(c, 1600, 550, 1.25);
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); bx(c, 40, 140, w - 80, 110, 18, 'rgba(80,160,230,.5)', '#bfe0ff', 3); ['Li', 'Na', 'K'].forEach(function (k, i) { var x = w * (i + .8) / 3.6 + Math.sin(t * 2 + i) * 14; K.lump(c, x, 140, 30, k, .5); for (var j = 0; j < 4; j++) { var p = (t + j * .25) % 1; c.strokeStyle = 'rgba(255,255,255,' + (1 - p) + ')'; c.lineWidth = 2.5; c.beginPath(); c.arc(x - 24 + j * 16, 150 - p * 90, 5, 0, TAU); c.stroke(); } }); T(c, '물 + 1족 → 수소 발생', w / 2, 290, '#ffd60a', 32, 'center', 800, w - 20); },
  function (c, w, h, t) { endBg(c, w, h); neon(c, w / 2, 120, .9, t); T(c, '18족: 거의 반응 안 함', w / 2, 290, '#ffd60a', 32, 'center', 800, w - 20); },
  function (c, w, h, t) { endBg(c, w, h); var r = Math.floor(t / 1.6) % 2 === 0; P.table(c, { x: (w - 18 * 25) / 2, y: 40, cw: 25, ch: 46, max: 20, sym: false, col: function (z) { var q = P.pos(z); return (r ? q.g === 1 && z > 1 : q.g === 18) ? ['#ffd60a', '#fff', '#000'] : ['#2b4263', 'rgba(255,255,255,.4)', '#fff']; } }); T(c, '같은 세로줄 = 닮은 성질', w / 2, 290, '#ffd60a', 32, 'center', 800, w - 20); }
];
}catch(e){console.error(e)}
runScenes();

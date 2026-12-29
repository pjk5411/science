/* 빛과 파동 10차시 「소리를 과학의 말로」 · 장면 그림과 실험 연결
   실험: lt10-core.js 의 LT10.createBars · createScore (소리·모양은 LT9).
   과학 약속: 매질은 제자리에서 진동, 표지·도입·예상 화면에는 답을 그리지 않음.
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
bindLab('sc-bars','#brCv','#brLog','#brRe',function(){return LT10.createBars()});
bindLab('sc-score','#scCv2','#scLog','#scRe',function(){return LT10.createScore()});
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

function bg(c, w, h, a, b) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a || '#0c1824'); g.addColorStop(1, b || a || '#0c1824'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function arcs(c, x, y, t, a0, a1, R, col, n) { c.save(); c.strokeStyle = col; c.lineWidth = 6; for (var i = 0; i < n; i++) { var r = ((t * 90 + i * R / n) % R) + 14; c.globalAlpha = Math.max(0, 1 - r / (R + 14)); c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); } c.restore(); }
function wv(c, x0, x1, mid, A, cyc, ins, ph, col, lw) { c.strokeStyle = col || '#59c8ff'; c.lineWidth = lw || 6; c.lineJoin = 'round'; c.beginPath(); for (var x = x0; x <= x1; x += 2) { var y = mid - A * LT9.shape(ins || 'fork', cyc * (x - x0) / (x1 - x0) - (ph || 0)); if (x > x0) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
function endBg(c, w, h) { c.fillStyle = '#05070c'; c.fillRect(0, 0, w, h); }
function bars(c, x, y, t) { [200, 172, 148, 120].forEach(function (h, i) { c.fillStyle = '#d7deea'; rr(c, x + i * 90, y - h / 2, 66, h, 14); c.fill(); }); var k = Math.floor(t * 1.5) % 4; dot(c, x + k * 90 + 33, y - 130 + Math.abs(Math.sin(t * 9)) * 16, 18, '#ffd60a'); }
function lab2(c, s, x, y, col) { pill(c, s, x, y, col, 34); }
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s === 1) { c.fillStyle = '#b4553f'; c.fillRect(430, 320, 260, 180); c.beginPath(); c.ellipse(560, 500, 130, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#efe3c8'; c.beginPath(); c.ellipse(560, 320, 130, 34 + 8 * Math.sin(t * 14), 0, 0, TAU); c.fill(); arcs(c, 560, 310, t, 3.6, 5.8, 300, '#ff8a75', 4); lab2(c, '"커요" → 무엇이?', 560, 110, '#ff8a75'); return; }
  if (s === 2) { bars(c, 390, 420, t); lab2(c, '"높아요" → 무엇이?', 560, 140, '#9fd3ff'); return; }
  if (s === 3) { wv(c, 120, 1000, 300, 80, 3, 'rec', t * .4, '#7cf29a'); wv(c, 120, 1000, 520, 80, 3, 'vio', t * .4, '#ffd60a'); lab2(c, '같은 음, 다른 소리', 560, 130, '#7cf29a'); return; }
  c.fillStyle = '#05100c'; rr(c, 80, 190, 960, 420, 22); c.fill(); wv(c, 120, 1000, 400, 120, 4, 'rec', t * .5, '#7cf29a'); lab2(c, '파동의 모습으로 말해요', 560, 130, '#ffd60a');
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s === 1 || s === 3) { wv(c, 100, 1020, 230, 45, 3, 'fork', t * .4, '#59c8ff'); wv(c, 100, 1020, 530, 130, 3, 'fork', t * .4, '#ff8a75'); lab2(c, '작은 소리', 190, 130, '#59c8ff'); lab2(c, '큰 소리', 190, 710, '#ff8a75'); if (s === 1) lab2(c, ok(1) ? '진폭이 달라요' : '위아래 폭이 달라요', 790, 710, '#ffd60a'); else lab2(c, '높이는 그대로!', 850, 710, '#ffd60a'); return; }
  if (s === 2) { wv(c, 100, 1020, 250, 90, 2, 'fork', t * .4, '#59c8ff'); wv(c, 100, 1020, 530, 90, 5, 'fork', t, '#7cf29a'); lab2(c, '낮은 소리', 190, 120, '#59c8ff'); lab2(c, '높은 소리', 190, 700, '#7cf29a'); lab2(c, ok(2) ? '진동수가 달라요' : '되풀이 횟수가 달라요', 790, 700, '#ffd60a'); return; }
  bars(c, 150, 420, t); [0, 1, 2, 3, 4].forEach(function (i) { var h = 300 - i * 45; c.fillStyle = '#c79a6b'; rr(c, 640 + i * 75, 250, 56, h, 10); c.fill(); }); lab2(c, '실로폰 막대', 330, 640, '#cfe0ff'); lab2(c, '팬 플루트 관', 820, 640, '#cfe0ff');
});
var SPEAK_A = new Image(); SPEAK_A.src = '../../assets/img/student-speak-a.png';
var SPEAK_B = new Image(); SPEAK_B.src = '../../assets/img/student-speak-b.png';
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s <= 2) { [[260, 440, '낮은 소리', '#59c8ff'], [540, 220, '높은 소리', '#7cf29a']].forEach(function (v) { wv(c, 80, 1040, v[0], 80, 960 / v[1], 'fork', 0, v[3]); var a = 80 + v[1] / 4, b = a + v[1], y = v[0] - 104; seg(c, a, y, b, y, '#fff', 5); seg(c, a, y - 12, a, y + 12, '#fff', 5); seg(c, b, y - 12, b, y + 12, '#fff', 5); pill(c, v[2], 940, v[0] - 100, v[3], 30); }); pill(c, s === 2 && ok(3) ? '파장이 짧아요' : '마루 사이 거리', 560, 710, '#ffd60a', 36); return; }
  if (s === 3) { wv(c, 250, 1040, 260, 90, 3, 'rec', t * .3, '#7cf29a'); wv(c, 250, 1040, 510, 90, 3, 'vio', t * .3, '#ffd60a'); pill(c, '리코더', 140, 270, '#cfe0ff', 32); pill(c, '바이올린', 140, 520, '#cfe0ff', 32); pill(c, ok(4) ? '파형이 달라요' : '생긴 모양이 달라요', 560, 690, '#ffd60a', 36); return; }
  /* 말하는 두 학생(2026-12-29 AI 일러스트 상반신): 위 A=오른쪽을 봄 321×520·입 (150,152) · 아래 B=왼쪽을 봄 386×520·입 (205,175). 서로 마주 보며 저마다 다른 목소리 모양을 내요 */
  var hs = 250 / 520;
  if (SPEAK_A.complete && SPEAK_A.naturalWidth) c.drawImage(SPEAK_A, 140 - 150 * hs, 250 - 152 * hs, 321 * hs, 250); else { dot(c, 140, 250, 50, '#e0b48c'); c.fillStyle = '#4f6d9a'; rr(c, 74, 284, 132, 90, 30); c.fill(); }
  wv(c, 250, 1040, 250, 80, 3.5, 'rec', t * .4, '#59c8ff');
  if (SPEAK_B.complete && SPEAK_B.naturalWidth) c.drawImage(SPEAK_B, 965 - 205 * hs, 540 - 175 * hs, 386 * hs, 250); else { dot(c, 965, 540, 50, '#e0b48c'); c.fillStyle = '#7a4f6d'; rr(c, 899, 574, 132, 90, 30); c.fill(); }
  wv(c, 90, 930, 540, 80, 3.5, 'vio', t * .4, '#ff8a75');
  pill(c, '목소리마다 다른 모양', 620, 110, '#ffd60a', 34);
});
COVER = function (c, W, H, t) {
  bg(c, W, H, '#0d1f33', '#05100c');
  wv(c, 1000, 1920, 280, 100, 2.5, 'fork', t * .3, '#59c8ff', 6); wv(c, 1000, 1920, 540, 60, 6, 'rec', t * .6, '#7cf29a', 6);
  for (var i = 0; i < 6; i++) { c.fillStyle = 'rgba(215,222,234,.85)'; var h = 130 - i * 14; rr(c, 1140 + i * 100, 700 - h, 66, h, 12); c.fill(); }
};
END = [
  function (c, w, h, t) { endBg(c, w, h); wv(c, 20, w - 20, h / 4 + 8, 18, 3, 'fork', t * .4, '#59c8ff', 4); wv(c, 20, w - 20, h * 3 / 4 - 8, 48, 3, 'fork', t * .4, '#ff8a75', 4); },
  function (c, w, h, t) { endBg(c, w, h); wv(c, 20, w - 20, h / 4 + 8, 32, 2, 'fork', t * .4, '#59c8ff', 4); wv(c, 20, w - 20, h * 3 / 4 - 8, 32, 5, 'fork', t, '#7cf29a', 4); },
  function (c, w, h, t) { endBg(c, w, h); wv(c, 20, w - 20, h / 4 + 8, 36, 3, 'rec', t * .4, '#59c8ff', 4); wv(c, 20, w - 20, h * 3 / 4 - 8, 36, 3, 'vio', t * .4, '#ffd60a', 4); }
];
}catch(e){console.error(e)}
runScenes();

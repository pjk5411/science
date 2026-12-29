/* 빛과 파동 8차시 「파동이 실어 나르는 것」 · 장면 그림과 실험 연결
   실험: lt8-core.js 의 LT8.createFloat · createEcho.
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
bindLab('sc-float','#flCv','#flLog','#flRe',function(){return LT8.createFloat()});
bindLab('sc-echo','#ecCv','#ecLog','#ecRe',function(){return LT8.createEcho()});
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

var G8 = LT8;
function bg(c, w, h, a, b) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a || '#0c1824'); g.addColorStop(1, b || '#0c1824'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function arcs(c, x, y, t, a0, a1, R, col, n) { c.save(); c.strokeStyle = col; c.lineWidth = 6; for (var i = 0; i < n; i++) { var r = ((t * 90 + i * R / n) % R) + 14; c.globalAlpha = Math.max(0, 1 - r / (R + 14)); c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); } c.restore(); }
function house(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#d8c9b0'; c.fillRect(-60, -100, 120, 100); c.fillStyle = '#b4553f'; c.beginPath(); c.moveTo(-76, -98); c.lineTo(0, -170); c.lineTo(76, -98); c.closePath(); c.fill(); c.fillStyle = '#4f6d9a'; c.fillRect(-42, -74, 34, 34); c.fillRect(10, -50, 30, 50); c.restore(); }
function phone(c, x, y) { c.fillStyle = '#1b2433'; rr(c, x - 48, y - 90, 96, 180, 18); c.fill(); c.strokeStyle = '#8fb4ff'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#59c8ff'; rr(c, x - 36, y - 70, 72, 130, 8); c.fill(); }
function cliff(c, x, y, t) { c.fillStyle = '#6b5a48'; c.beginPath(); c.moveTo(x, y - 250); c.lineTo(x + 420, y - 260); c.lineTo(x + 420, y + 200); c.lineTo(x - 20, y + 200); c.lineTo(x + 66, y + 40); c.quadraticCurveTo(x + 130, y - 30, x + 40, y - 90); c.closePath(); c.fill(); }
function surf(c, W, y, x1, t) { c.fillStyle = '#12456e'; c.beginPath(); c.moveTo(0, W); c.lineTo(0, y); for (var x = 0; x <= x1; x += 8) c.lineTo(x, y - 44 * Math.sin(TAU * (x / 230 - t * .7))); c.lineTo(x1, W); c.closePath(); c.fill(); }
function bowl(c, x, y, warm) { c.fillStyle = warm ? '#e2793f' : '#c9a46a'; c.beginPath(); c.ellipse(x, y, 90, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#e8edf5'; c.beginPath(); c.moveTo(x - 96, y); c.quadraticCurveTo(x - 70, y + 90, x, y + 90); c.quadraticCurveTo(x + 70, y + 90, x + 96, y); c.closePath(); c.fill(); }
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s === 1) { bg(c, W, H, '#101c2c', '#101c2c'); c.fillStyle = '#6b4f37'; c.fillRect(0, 520, W, H - 520); arcs(c, 80, 620, t, -1.4, .1, 900, '#c79a6b', 5); [520, 800].forEach(function (x, i) { house(c, x + Math.sin(t * 14 + i) * 7, 520, 1.3); }); pill(c, '건물이 흔들려요', 660, 180, '#ff8a75', 42); return; }
  if (s === 2) { bg(c, W, H, '#123049', '#0c1824'); surf(c, H, 470, 800, t); cliff(c, 700, 440, t); pill(c, '파도와 바위', 420, 180, '#9fd3ff', 42); return; }
  bg(c, W, H);
  if (s === 3) { phone(c, 200, 400); phone(c, 920, 400); arcs(c, 200, 400, t, -.7, .7, 640, '#7cf29a', 6); pill(c, '멀리 있는 친구의 말', 560, 160, '#7cf29a', 42); return; }
  arcs(c, 560, 400, t, 0, TAU, 440, '#59c8ff', 5); txt8(c, '?', 560, 450, '#ffd60a', 150); pill(c, '무엇을 실어 나를까?', 560, 110, '#ffd60a', 42);
});
function txt8(c, s, x, y, col, px) { c.font = '900 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s === 1) { var yb = 400 - 44 * Math.sin(TAU * (760 / 230 - t * .7)); surf(c, H, 400, W, t); G8.boat(c, 760, yb - 20, 1.6); arrow(c, 180, 250, 560, 250, '#ff8a75', 9); pill(c, ok(1) ? '에너지 전달' : '무엇을 전달?', 370, 200, '#ff8a75', 40); return; }
  if (s === 2) { surf(c, H, 500, 330, t); cliff(c, 250, 440, t); c.fillStyle = '#6b4f37'; c.fillRect(700, 540, 420, 220); arcs(c, 700, 660, t, -1.7, -.2, 340, '#c79a6b', 4); house(c, 900 + Math.sin(t * 14) * 7, 540, 1.2); pill(c, '파도', 190, 180, '#9fd3ff', 34); pill(c, '지진파', 900, 180, '#c79a6b', 34); return; }
  if (s === 3) { c.fillStyle = '#3a4458'; rr(c, 150, 170, 820, 450, 24); c.fill(); c.fillStyle = '#111a27'; rr(c, 190, 210, 600, 370, 14); c.fill(); c.fillStyle = '#566179'; rr(c, 820, 210, 110, 370, 14); c.fill();
    c.strokeStyle = 'rgba(255,214,10,.8)'; c.lineWidth = 5; for (var i = 0; i < 4; i++) { c.beginPath(); for (var y = 220; y <= 440; y += 5) { var x = 280 + i * 140 + 22 * Math.sin(y / 26 - t * 6 + i); if (y > 220) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
    bowl(c, 490, 470, true); pill(c, ok(2) ? '전자기파(마이크로파)' : '? (마이크로파)', 560, 110, '#ffd60a', 38); return; }
  [[300, 30, '살살'], [700, 85, '세게']].forEach(function (v, k) { var y = 180 + k * 300; c.strokeStyle = '#59c8ff'; c.lineWidth = 7; c.beginPath(); for (var x = 80; x <= 800; x += 4) { var yy = y - v[1] * Math.sin(TAU * (x / 240 - t * .7)); if (x > 80) c.lineTo(x, yy); else c.moveTo(x, yy); } c.stroke(); G8.boat(c, 910, y - v[1] * Math.sin(TAU * (910 / 240 - t * .7)), 1.2); pill(c, v[2], 1040, y + 10, '#7cf29a', 34); });
});
var SPEAK_A = new Image(); SPEAK_A.src = '../../assets/img/student-speak-a.png';
var SPEAK_B = new Image(); SPEAK_B.src = '../../assets/img/student-speak-b.png';
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s === 1) { c.strokeStyle = '#26405e'; c.lineWidth = 2; for (var gy = 200; gy <= 560; gy += 60) seg(c, 80, gy, 1040, gy, '#26405e', 2); c.strokeStyle = '#ff8a75'; c.lineWidth = 5; c.beginPath(); for (var x = 80; x <= 1040; x += 3) { var u = x - 80, a = u < 260 ? 8 : u < 420 ? 60 : u < 700 ? 150 * Math.exp(-(u - 420) / 260) + 12 : 30 * Math.exp(-(u - 700) / 200) + 6; var y = 380 + a * Math.sin(u / 7 - t * 8) * (0.7 + .3 * Math.sin(u / 31)); if (x > 80) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); pill(c, '지진계에 기록된 지진파', 560, 110, '#ff8a75', 38); pill(c, ok(3) ? '정보를 알아내요' : '무엇을 알아낼까?', 560, 660, '#ffd60a', 38); return; }
  if (s === 2) { c.strokeStyle = '#59c8ff'; c.lineWidth = 6; [[250, 260], [500, 70]].forEach(function (v) { c.beginPath(); for (var x = 80; x <= 1040; x += 3) { var y = v[0] - 70 * Math.sin(TAU * (x / v[1] - t * .5)); if (x > 80) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }); pill(c, '들을 수 있는 소리', 560, 140, '#cfe0ff', 34); pill(c, ok(4) ? '초음파: 진동수가 훨씬 커요' : '진동수가 훨씬 큰 소리', 560, 640, '#7cf29a', 34); return; }
  if (s === 3) { c.fillStyle = '#0f4266'; c.fillRect(40, 250, 500, 420); G8.boat(c, 290, 240, 1.3); arcs(c, 290, 270, t, .9, 2.25, 330, '#59c8ff', 4); [[240, 500], [300, 520], [340, 490]].forEach(function (p) { c.fillStyle = '#cfe8ff'; c.beginPath(); c.ellipse(p[0], p[1], 24, 12, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(p[0] + 22, p[1]); c.lineTo(p[0] + 40, p[1] - 12); c.lineTo(p[0] + 40, p[1] + 12); c.closePath(); c.fill(); });
    c.fillStyle = '#05070c'; rr(c, 600, 250, 470, 420, 18); c.fill(); c.save(); c.translate(835, 290); c.fillStyle = '#1b2b3f'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 350, .95, 2.19); c.closePath(); c.fill(); c.fillStyle = 'rgba(215,230,245,.8)'; c.beginPath(); c.arc(30, 190, 46, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-40, 250, 72, 46, -.4, 0, TAU); c.fill(); c.restore(); pill(c, '어군 탐지기', 290, 130, '#9fd3ff', 36); pill(c, '몸속 진단 화면', 835, 130, '#ffd60a', 36); return; }
  phone(c, 180, 250); phone(c, 940, 250); arcs(c, 180, 250, t, -.5, .5, 660, '#7cf29a', 6); pill(c, '휴대 전화: 전파', 560, 130, '#7cf29a', 34);
  /* 말하는 두 학생(2026-12-29 AI 일러스트 상반신): 왼쪽 A=오른쪽을 봄 321×520·입 (150,152) · 오른쪽 B=왼쪽을 봄 386×520·입 (205,175). 입을 살짝 벌리고 서로 마주 보며 말해요 */
  var hs = 300 / 520;
  if (SPEAK_A.complete && SPEAK_A.naturalWidth) c.drawImage(SPEAK_A, 180 - 150 * hs, 400, 321 * hs, 300); else { dot(c, 180, 540, 52, '#e0b48c'); c.fillStyle = '#4f6d9a'; rr(c, 110, 598, 140, 90, 30); c.fill(); }
  if (SPEAK_B.complete && SPEAK_B.naturalWidth) c.drawImage(SPEAK_B, 940 - 205 * hs, 400, 386 * hs, 300); else { dot(c, 940, 540, 52, '#e0b48c'); c.fillStyle = '#7a4f6d'; rr(c, 870, 598, 140, 90, 30); c.fill(); }
  arcs(c, 180, 400 + 152 * hs, t, -.6, .6, 620, '#59c8ff', 6); arcs(c, 940, 400 + 175 * hs, t, Math.PI - .6, Math.PI + .6, 620, '#59c8ff', 6); pill(c, '말: 소리', 560, 450, '#59c8ff', 34);
});
COVER = function (c, W, H, t) {
  bg(c, W, H, '#0d2b45', '#04121f'); c.fillStyle = '#0f3f63'; c.fillRect(0, 300, W, H - 300); seg(c, 0, 300, W, 300, '#9fd3ff', 4);
  G8.boat(c, 1380, 290 + Math.sin(t * 2) * 5, 2.2); arcs(c, 1380, 340, t, .85, 2.3, 420, '#59c8ff', 5);
  c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.moveTo(0, H); for (var x = 0; x <= W; x += 20) c.lineTo(x, 720 + 40 * Math.sin(x / 190)); c.lineTo(W, H); c.closePath(); c.fill();
};
function endBg(c, w, h) { c.fillStyle = '#05070c'; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); var y = function (x) { return h / 2 + 20 - 26 * Math.sin(TAU * (x / 130 - t * .7)); }; c.strokeStyle = '#59c8ff'; c.lineWidth = 5; c.beginPath(); for (var x = 20; x <= w - 20; x += 4) { if (x > 20) c.lineTo(x, y(x)); else c.moveTo(x, y(x)); } c.stroke(); G8.boat(c, w * .72, y(w * .72) - 6, .8); },
  function (c, w, h, t) { endBg(c, w, h); phone(c, 70, h / 2); arcs(c, 70, h / 2, t, -.6, .6, w - 140, '#7cf29a', 5); },
  function (c, w, h, t) { endBg(c, w, h); for (var i = 0; i < 40; i++) dot(c, 24 + (i % 8) * 22 + 6 * Math.sin(TAU * ((i % 8) / 5 - t * .7)), 60 + Math.floor(i / 8) * 34, 5, '#cfd8e8'); arrow(c, 220, h / 2 - 40, w - 30, h / 2 - 40, '#ffd60a', 5); pill(c, '전자기파', (220 + w) / 2, h / 2 + 10, '#ffd60a', 24); pill(c, '소리', 110, h - 24, '#cfd8e8', 24); }
];
}catch(e){console.error(e)}
runScenes();

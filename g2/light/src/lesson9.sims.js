/* 빛과 파동 9차시 「소리를 눈으로 보기」 · 장면 그림과 실험 연결
   실험: lt9-core.js 의 LT9.createCount · createScope.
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
bindLab('sc-count','#ctCv','#ctLog','#ctRe',function(){return LT9.createCount()});
bindLab('sc-scope','#spCv','#spLog','#spRe',function(){return LT9.createScope()});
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
function drum(c, x, y, t) { var v = Math.sin(t * 16) * 12; c.fillStyle = '#b4553f'; c.fillRect(x - 130, y, 260, 150); c.beginPath(); c.ellipse(x, y + 150, 130, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#efe3c8'; c.beginPath(); c.moveTo(x - 130, y); c.quadraticCurveTo(x, y - 34 + v * 3, x + 130, y); c.quadraticCurveTo(x, y + 34 + v * 3, x - 130, y); c.fill(); }
function strg(c, x0, x1, y, t, A) { c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; [1, -1].forEach(function (s) { c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + s * A * 2, x1, y); c.stroke(); }); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + Math.sin(t * 22) * A * 2, x1, y); c.stroke(); seg(c, x0, y - 40, x0, y + 40, '#8a6a45', 16); seg(c, x1, y - 40, x1, y + 40, '#8a6a45', 16); }
function ear(c, x, y) { c.strokeStyle = '#e0b48c'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, 70, -2.3, 1.2); c.quadraticCurveTo(x - 10, y + 120, x - 36, y + 92); c.stroke(); c.lineWidth = 10; c.beginPath(); c.arc(x - 4, y, 34, -2, 1); c.stroke(); c.lineCap = 'butt'; }
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s === 1) { drum(c, 560, 340, t); arcs(c, 560, 330, t, 3.6, 5.8, 300, '#ff8a75', 4); pill(c, '북의 가죽이 떨려요', 560, 110, '#ff8a75', 42); return; }
  if (s === 2) { strg(c, 150, 970, 400, t, 40); pill(c, '기타 줄이 떨려요', 560, 150, '#9fd3ff', 42); return; }
  if (s === 3) { strg(c, 80, 360, 420, t, 30); arcs(c, 220, 420, t, -.8, .8, 640, '#7cf29a', 7); ear(c, 940, 400); pill(c, '공기를 타고 귀까지', 560, 120, '#7cf29a', 42); return; }
  c.fillStyle = '#566179'; rr(c, 130, 320, 90, 150, 44); c.fill(); seg(c, 175, 470, 175, 560, '#566179', 18); c.fillStyle = '#05100c'; rr(c, 380, 220, 680, 380, 20); c.fill(); wv(c, 410, 1030, 410, 110, 4, 'rec', t * .8, '#7cf29a'); arrow(c, 250, 390, 360, 390, '#ffd60a', 9); pill(c, '떨림을 선으로', 560, 120, '#ffd60a', 42);
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); bg(c, W, H);
  if (s >= 4) { seg(c, 120, 420, 1000, 420, '#26405e', 8); c.fillStyle = 'rgba(124,242,154,.4)'; rr(c, 180, 390, 760, 60, 20); c.fill(); pill(c, '20 Hz', 180, 520, '#7cf29a', 40); pill(c, '20,000 Hz', 940, 520, '#7cf29a', 40); pill(c, '사람이 듣는 범위(대략)', 560, 260, '#fff', 40); pill(c, '낮은 소리', 180, 360, '#cfe0ff', 30); pill(c, '높은 소리', 940, 360, '#cfe0ff', 30); return; }
  var f = s === 3 ? 4 : 2, p = (t / 4) % 1, x0 = 300, x1 = 1040;
  var y = 390 - 150 * Math.sin(TAU * f * p); dot(c, 160, y, 34, '#ff8a3d'); seg(c, x0, 390, x1, 390, '#8a7a2a', 3); wv(c, x0, x1, 390, 150, f, 'fork', 0);
  dot(c, x0 + (x1 - x0) * p, y, 14, '#fff'); seg(c, x0, 600, x1, 600, '#cfe0ff', 4); pill(c, '0', x0, 660, '#cfe0ff', 32); pill(c, '1초', x1, 660, '#cfe0ff', 32);
  pill(c, s === 1 ? (ok(1) ? '진동수 = 1초에 ' + f + '번' : '1초에 ' + f + '번') : s === 2 ? (ok(2) ? f + ' Hz (헤르츠)' : f + ' Hz') : '1초에 4번 = 4 Hz', 560, 110, '#ffd60a', 44);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); bg(c, W, H); c.fillStyle = '#05100c'; rr(c, 60, 60, 1000, 640, 22); c.fill();
  var M = 380; c.save(); c.setLineDash([12, 9]); seg(c, 90, M, 1030, M, '#ffd60a', 2); c.restore();
  if (s === 1) { wv(c, 130, 990, M, 170, 3, 'fork', 0, '#7cf29a'); arrow(c, 130, 640, 990, 640, '#cfe0ff', 6); pill(c, '시간', 560, 690, '#cfe0ff', 30); arrow(c, 100, 600, 100, 150, '#ff8a75', 6); pill(c, '떨림의 크기', 220, 120, '#ff8a75', 30); return; }
  if (s === 2) { wv(c, 130, 990, M, 200, 2, 'fork', 0, '#7cf29a'); var px = 130 + 860 / 8; arrow(c, px, M - 8, px, M - 196, '#9fd3ff', 8); pill(c, ok(3) ? '진폭' : '?', px + 80, M - 90, '#9fd3ff', 40); return; }
  if (s === 3) { wv(c, 130, 990, 240, 90, 2, 'fork', 0, '#7cf29a'); wv(c, 130, 990, 530, 90, 4, 'fork', 0, '#59c8ff'); pill(c, '2번 되풀이', 920, 130, '#7cf29a', 30); pill(c, '4번: 진동수가 더 커요', 850, 670, '#59c8ff', 30); return; }
  [['fork', 190], ['rec', 380], ['vio', 570]].forEach(function (v) { wv(c, 320, 990, v[1], 72, 3, v[0], t * .3, '#7cf29a', 5); pill(c, { fork: '소리굽쇠', rec: '리코더', vio: '바이올린' }[v[0]], 190, v[1] + 10, '#cfe0ff', 30); }); pill(c, ok(4) ? '파형이 서로 달라요' : '모양이 서로 달라요', 560, 690, '#ffd60a', 32);
});
COVER = function (c, W, H, t) {
  bg(c, W, H, '#05100c', '#0c1824'); c.strokeStyle = 'rgba(124,242,154,.14)'; c.lineWidth = 2; for (var x = 0; x <= W; x += 120) seg(c, x, 0, x, H, 'rgba(124,242,154,.12)', 2);
  wv(c, 960, 1920, 260, 90, 3, 'fork', t * .35, '#7cf29a', 6); wv(c, 960, 1920, 470, 70, 5, 'rec', t * .5, '#59c8ff', 6); wv(c, 960, 1920, 660, 60, 4, 'vio', t * .45, '#ffd60a', 6);
};
END = [
  function (c, w, h, t) { endBg(c, w, h); var y = h / 2 - 60 * Math.sin(TAU * t); dot(c, 70, y, 22, '#ff8a3d'); wv(c, 130, w - 20, h / 2, 60, 2, 'fork', 0); pill(c, 'Hz', w - 60, 36, '#ffd60a', 26); },
  function (c, w, h, t) { endBg(c, w, h); wv(c, 20, w - 20, h / 2, 70, 3, 'fork', t * .4, '#7cf29a'); var x = 20 + (w - 40) / 12; },
  function (c, w, h, t) { endBg(c, w, h); wv(c, 20, w - 20, h / 4 + 10, 40, 3, 'rec', t * .4, '#59c8ff', 4); wv(c, 20, w - 20, h * 3 / 4 - 10, 40, 3, 'vio', t * .4, '#ffd60a', 4); }
];
}catch(e){console.error(e)}
runScenes();

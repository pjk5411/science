/* 식물과 에너지 2차시 「광합성에 영향을 미치는 환경요인」 · 장면 그림과 실험 연결
   실험: pl2-core.js 의 PL2.createLight · createCdo · createTemp. 그림 도구는 PL1.
   과학 약속: 그래프는 경향만 보여 주는 예시 모형. 가장 좋은 온도를 숫자로 못 박지 않는다. 정답 낱말은 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-light','#liCv','#liLog','#liRe',function(){return PL2.createLight()});
bindLab('sc-cdo','#cdCv','#cdLog','#cdRe',function(){return PL2.createCdo()});
bindLab('sc-temp','#tpCv','#tpLog','#tpRe',function(){return PL2.createTemp()});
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



var P = PL1, T = P.T, bx = P.box;
/* 가시박 잎: 다섯 갈래로 얕게 갈라진 넓은 잎 */
function vleaf(c, x, y, r, a, col) {
  c.save(); c.translate(x, y); c.rotate(a); c.beginPath();
  var pts = [[0, -1.05], [.36, -.5], [.98, -.42], [.66, .08], [.82, .66], [.24, .52], [0, .3], [-.24, .52], [-.82, .66], [-.66, .08], [-.98, -.42], [-.36, -.5]];
  pts.forEach(function (p, i) { var q = pts[(i + 1) % pts.length]; if (!i) c.moveTo(p[0] * r, p[1] * r); c.quadraticCurveTo((p[0] + q[0]) * .53 * r, (p[1] + q[1]) * .53 * r, q[0] * r, q[1] * r); });
  c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(20,60,20,.6)'; c.lineWidth = 1.5; c.stroke();
  c.strokeStyle = 'rgba(230,255,190,.55)'; [[0, -.85], [.75, -.34], [.6, .48], [-.6, .48], [-.75, -.34]].forEach(function (p) { c.beginPath(); c.moveTo(0, .1 * r); c.lineTo(p[0] * r, p[1] * r); c.stroke(); });
  c.restore();
}
function vines(c, cx, base, amt, t) {
  var r = P.rnd(31), n = Math.round(190 * amt), i;
  for (i = 0; i < 190; i++) {
    var u = r(), w = r() - .5, s = 17 + r() * 14, a = (r() - .5) * 1.6, col = ['#8dbf3f', '#a8d255', '#76a832'][i % 3];
    var y = base - 355 + u * u * 300 + (i % 11 === 0 ? 30 : 0), half = 70 + 130 * Math.min(1, u * 1.5), x = cx + w * 2 * half;
    if (i < n) vleaf(c, x, y + Math.sin(t * 1.2 + i) * 1.5, s, a, col);
  }
}
function sky(c, W, H) { c.fillStyle = P.lg(c, 0, 0, 0, H, [[0, '#2f6595'], [.8, '#8fbcd8'], [1, '#b9d6e4']]); c.fillRect(0, 0, W, H); c.fillStyle = P.lg(c, 0, 610, 0, H, [[0, '#7da35a'], [.15, '#4f7a3c'], [1, '#2c4524']]); c.fillRect(0, 610, W, H - 610); }
var lkT = null;
concept('sc-look', '#lkCv', function (c, W, H, s, t) {
  if (s < 2) lkT = null; else if (lkT === null) lkT = t;
  sky(c, W, H); P.sun(c, 1020, 96, 48, t);
  P.willow(c, 290, 640, .82, t); P.willow(c, 810, 640, .82, t);
  if (s >= 2) vines(c, 810, 640, Math.min(1, (t - lkT) / 2.4 + .02), t);
  pill(c, '버드나무', 290, 706, '#fff', 36); pill(c, s >= 2 ? '가시박에 덮인 버드나무' : '버드나무', 810, 706, '#ffd60a', 36);
  if (s === 1) { ring(c, t, 290, 440, 215); ring(c, t, 810, 440, 215); }
  if (s >= 3) { c.fillStyle = 'rgba(8,12,20,.9)'; c.beginPath(); c.arc(550, 160, 68, 0, TAU); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); T(c, '?', 550, 190, '#ffd60a', 88); }
});
/* 개념 그래프: 모양만 (값 없음) */
function graph(c, x, y, w, h, kind, prog, xl, col, t) {
  bx(c, x, y, w, h, 20, 'rgba(8,14,22,.85)', 'rgba(255,255,255,.3)', 2);
  var gx = x + 66, gy = y + 66, gw = w - 100, gh = h - 148;
  seg(c, gx, gy - 8, gx, gy + gh, '#cfe0ff', 4); seg(c, gx, gy + gh, gx + gw + 8, gy + gh, '#cfe0ff', 4);
  T(c, '광합성량', x + 30, y + 42, '#cfe0ff', 28, 'left', 700); T(c, xl, gx + gw / 2, y + h - 26, '#ffd60a', 32, 'center', 800, w - 40);
  function f(u) { return kind === 'sat' ? (u >= .6 ? 1 : 1 - Math.pow((.6 - u) / .6, 2)) : (u <= .68 ? .12 + .88 * Math.pow(u / .68, 1.2) : Math.max(0, 1 - Math.pow((u - .68) / .3, 1.5))); }
  c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
  for (var i = 0; i <= 60 * prog; i++) { var u = i / 60; c[i ? 'lineTo' : 'moveTo'](gx + u * gw, gy + gh - f(u) * gh * .9); } c.stroke();
  if (prog >= 1) { var p = (t * .22) % 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(gx + p * gw, gy + gh - f(p) * gh * .9, 10, 0, TAU); c.fill(); }
}
function grow(t) { return Math.min(1, t / 1.6); }
concept('sc-c1', '#c1Cv', function (c, W, H, s, t, ok) {
  /* 잰 방법: 같은 시간 동안의 산소 */
  bx(c, 24, 22, 1072, 230, 20, 'rgba(255,255,255,.05)', s === 1 ? '#ffd60a' : 'rgba(255,255,255,.25)', s === 1 ? 4 : 2);
  P.leaf(c, 60, 190, 230, 150, -.3, { shadow: true });
  for (var i = 0; i < 6; i++) { var f = (t * .25 + i / 6) % 1, x = 290 + f * 220, y = 130 - Math.sin(f * 3.14) * 50 + (i % 2) * 24; c.fillStyle = '#e5675a'; c.beginPath(); c.arc(x - 9, y, 12, 0, TAU); c.arc(x + 9, y, 12, 0, TAU); c.fill(); }
  bx(c, 560, 56, 500, 164, 18, '#10202e', '#7e93ad', 3);
  T(c, '같은 시간(5분) 동안', 810, 108, '#cfe0ff', 34); T(c, '늘어난 ' + (ok(1) ? '산소' : '?') + ' 농도', 810, 178, '#8effb4', 48, 'center', 900);
  if (s >= 2) graph(c, 24, 276, 522, 460, 'sat', s === 2 ? grow(t) : 1, '빛의 세기 →', '#ffd60a', t);
  if (s >= 3) graph(c, 574, 276, 522, 460, 'sat', s === 3 ? grow(t) : 1, (ok(3) ? '이산화 탄소' : '?') + ' 농도 →', '#7cc4ff', t);
});
function gauge(c, x, y, v, name, t, hi) {
  bx(c, x - 150, y - 150, 300, 300, 24, 'rgba(8,14,22,.85)', hi ? '#ffd60a' : 'rgba(255,255,255,.3)', hi ? 4 : 2);
  c.lineWidth = 26; c.lineCap = 'round'; c.strokeStyle = '#2b3b52'; c.beginPath(); c.arc(x, y + 6, 96, Math.PI * .8, Math.PI * 2.2); c.stroke();
  c.strokeStyle = '#7cf29a'; c.beginPath(); c.arc(x, y + 6, 96, Math.PI * .8, Math.PI * (.8 + 1.4 * v)); c.stroke();
  T(c, name, x, y + 118, '#fff', 30, 'center', 800, 280);
}
concept('sc-c2', '#c2Cv', function (c, W, H, s, t, ok) {
  if (s < 3) {
    graph(c, 60, 40, 1000, 680, 'temp', s === 1 ? grow(t) : s ? 1 : 0, '온도 →', '#ff8a6a', t);
    if (s >= 1) T(c, ok(4) ? '급격하게 감소' : '?', 940, 210, '#ff9d8f', 36);
    if (s >= 2) T(c, '꺾이는 온도는 식물마다 달라요', 560, 110, '#ffd60a', 32);
  } else {
    var v = .8 + .03 * Math.sin(t * 2);
    gauge(c, 190, 200, v, '빛의 세기', t, s === 3); gauge(c, 550, 200, .22 + .02 * Math.sin(t * 3), '이산화 탄소', t, s === 3); gauge(c, 910, 200, v, '온도', t, s === 3);
    T(c, '부족해요', 550, 216, '#ff9d8f', 30); T(c, '알맞음', 190, 216, '#7cf29a', 30); T(c, '알맞음', 910, 216, '#7cf29a', 30);
    seg(c, 550, 370, 550, 438, '#fff', 10); seg(c, 530, 418, 550, 442, '#fff', 10); seg(c, 570, 418, 550, 442, '#fff', 10);
    P.leaf(c, 260, 640, 300, 190, -.18, { shadow: true });
    bx(c, 610, 490, 440, 180, 20, '#10202e', '#7e93ad', 3); T(c, '광합성량', 830, 544, '#cfe0ff', 34);
    bx(c, 640, 580, 380, 44, 22, '#27364d'); bx(c, 640, 580, 100 + 6 * Math.sin(t * 3), 44, 22, '#ff9d8f'); T(c, '적어요', 830, 658, '#ff9d8f', 30);
  }
});

/* 표지: 식물을 층층이 기르는 온실 (값·화살표·결과는 그리지 않음) */
function tray(c, x, y, w, t, seed) {
  var r = P.rnd(seed), i, k;
  var g = c.createLinearGradient(0, y - 150, 0, y); g.addColorStop(0, 'rgba(235,150,255,.34)'); g.addColorStop(1, 'rgba(235,150,255,0)');
  c.fillStyle = g; c.fillRect(x, y - 150, w, 150);
  bx(c, x, y - 166, w, 18, 7, '#cdd6e2'); for (i = x + 22; i < x + w - 10; i += 38) { c.fillStyle = i % 76 < 38 ? '#ff7a9a' : '#8aa8ff'; c.beginPath(); c.arc(i, y - 148, 7, 0, Math.PI); c.fill(); }
  for (i = x + 55; i < x + w - 30; i += 104) for (k = 0; k < 6; k++) { var a = -Math.PI / 2 + (k - 2.5) * .46 + Math.sin(t * .9 + i + k) * .03; P.leaf(c, i + (r() - .5) * 8, y, 58 + r() * 30, 42 + r() * 18, a, { shadow: true }); }
  bx(c, x, y - 4, w, 38, 8, P.lg(c, 0, y - 4, 0, y + 34, [[0, '#e7edf3'], [1, '#8c98a8']]));
}
COVER = function (c, W, H, t) {
  c.fillStyle = P.lg(c, 0, 0, 0, H, [[0, '#101a33'], [.7, '#1d2b46'], [1, '#0d1424']]); c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(190,215,255,.13)'; c.lineWidth = 5; for (var i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 240, 0); c.lineTo(i * 240, 730); c.stroke(); }
  [1050, 1860].forEach(function (x) { bx(c, x, 90, 20, 620, 4, '#6d7a8e'); });
  tray(c, 1070, 270, 790, t, 3); tray(c, 1070, 480, 790, t, 9); tray(c, 1070, 690, 790, t, 17);
  tray(c, 90, 690, 870, t, 25);
  bx(c, 0, 724, W, H - 724, 0, '#0d1424');
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function mini(c, w, h, t, kind, name, col) { endBg(c, w, h); graph(c, 14, 8, w - 28, h - 16, kind, Math.min(1, t / 1.6), name, col, t); }
END = [
  function (c, w, h, t) { mini(c, w, h, t, 'sat', '빛의 세기 →', '#ffd60a'); },
  function (c, w, h, t) { mini(c, w, h, t, 'sat', '이산화 탄소 농도 →', '#7cc4ff'); },
  function (c, w, h, t) { mini(c, w, h, t, 'temp', '온도 →', '#ff8a6a'); }
];
}catch(e){console.error(e)}
runScenes();

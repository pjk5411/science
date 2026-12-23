/* 빛과 파동 3차시 「거울 속 모습」 · 장면 그림과 실험 연결
   실험: lt3-core.js 의 LT3.createGlass · createRays.
   과학 약속: 각은 법선 기준, 눈에서 빛이 나가는 그림 없음, 표지·도입·예상 화면에는 빛의 길(답)을 그리지 않음.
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
bindLab('sc-glass','#gsCv','#gsLog','#gsRe',function(){return LT3.createGlass()});
bindLab('sc-rays','#ryCv','#ryLog','#ryRe',function(){return LT3.createRays()});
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

var L = LT2, R = LT3;
function apple(c, x, y, r, a) {
  c.save(); c.globalAlpha = a == null ? 1 : a;
  var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.15); g.addColorStop(0, '#ffb0a0'); g.addColorStop(.45, '#e2402f'); g.addColorStop(1, '#8c1810');
  c.fillStyle = g; c.beginPath(); c.moveTo(x, y - r * .66); c.bezierCurveTo(x + r * .9, y - r * 1.15, x + r * 1.35, y + r * .1, x + r * .55, y + r * .86); c.bezierCurveTo(x + r * .3, y + r * 1.04, x + r * .15, y + r * .9, x, y + r * .9); c.bezierCurveTo(x - r * .15, y + r * .9, x - r * .3, y + r * 1.04, x - r * .55, y + r * .86); c.bezierCurveTo(x - r * 1.35, y + r * .1, x - r * .9, y - r * 1.15, x, y - r * .66); c.fill();
  seg(c, x, y - r * .62, x + r * .12, y - r * 1.15, '#5a3a1c', r * .11);
  c.fillStyle = '#4fae5a'; c.beginPath(); c.moveTo(x + r * .1, y - r * .95); c.quadraticCurveTo(x + r * .55, y - r * 1.45, x + r * .9, y - r * 1.05); c.quadraticCurveTo(x + r * .5, y - r * .75, x + r * .1, y - r * .95); c.fill();
  c.restore();
}
/* 앞에서 본 거울과 사과: k 0(거울 가까이) ~ 1(멀리). 원근은 눈에서의 거리로 계산 */
function mirrorRoom(c, x, y, w, h, k, bare) {
  c.save(); c.translate(x, y); c.scale(w / 900, h / 640);
  if (!bare) { c.fillStyle = '#24314a'; c.fillRect(0, 0, 900, 470); c.fillStyle = '#6a4c34'; c.fillRect(0, 470, 900, 170); }
  c.fillStyle = '#9a744c'; rr(c, 130, 40, 640, 440, 22); c.fill();
  c.save(); rr(c, 152, 62, 596, 396, 12); c.clip();
  var g = c.createLinearGradient(152, 62, 748, 458); g.addColorStop(0, '#5f7a99'); g.addColorStop(1, '#31465f'); c.fillStyle = g; c.fillRect(152, 62, 596, 396);
  c.fillStyle = '#7b5c41'; c.beginPath(); c.moveTo(152, 458); c.lineTo(300, 330); c.lineTo(600, 330); c.lineTo(748, 458); c.closePath(); c.fill();
  var far = 1 + .45 * k; apple(c, 450 + 30 / far, 330 + 80 / far - 46 / far, 52 / far, 1);
  c.globalAlpha = .14; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(200, 62); c.lineTo(330, 62); c.lineTo(190, 458); c.lineTo(152, 458); c.lineTo(152, 200); c.closePath(); c.fill();
  c.restore();
  var near = 1 - .32 * k; apple(c, 450 + 130 * near, 500 + 40 * near - 40 * k, 74 * near, 1);
  c.restore();
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  mirrorRoom(c, 0, 40, 1120, 720, .35, false);
  if (s === 1) pill(c, '거울 앞의 사과', 560, 90, '#ffd60a', 40);
  if (s === 2) { pill(c, '거울 면에서 손이 막혀요', 560, 90, '#9fd3ff', 40); ring(c, t, 585, 370, 90); }
  if (s === 3) { pill(c, '거울 속에 보이는 모습 = 상', 560, 90, '#7cf29a', 40); ring(c, t, 585, 370, 90); }
  if (s >= 4) { pill(c, '상은 어디에 있을까?', 560, 90, '#ff8a75', 42); pill(c, '?', 700, 340, '#ffd60a', 70); }
});

var MX = 560;
function mirrorV(c, y0, y1) { c.fillStyle = '#bfe0ef'; c.fillRect(MX - 6, y0, 12, y1 - y0); pill(c, '거울', MX, y0 - 22, '#bfe6ff', 30); }
/* 깃발 모양 물체 (dir 1: 깃발이 오른쪽) — 상은 거울 대칭 */
function flag(c, x, y, dir, a) { c.save(); c.globalAlpha = a; seg(c, x, y, x, y - 170, '#d9c49a', 12); c.fillStyle = '#e2503f'; c.beginPath(); c.moveTo(x, y - 170); c.quadraticCurveTo(x + dir * 60, y - 185, x + dir * 110, y - 135); c.quadraticCurveTo(x + dir * 60, y - 120, x, y - 105); c.closePath(); c.fill(); dot(c, x, y, 14, '#8a6a45'); c.restore(); }
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  R.grid(c, 40, 160, 1080, 660, 50, MX); mirrorV(c, 156, 690);
  flag(c, 260, 500, 1, 1); flag(c, 860, 500, -1, .55);
  pill(c, '물체', 260, 560, '#fff', 32); pill(c, '상', 860, 560, '#9fd3ff', 32);
  if (s === 1) { ring(c, t, 315, 415, 120); ring(c, t, 805, 415, 120); pill(c, ok(1) ? '크기가 같아요' : '?가 같아요', 560, 58, '#ffd60a', 40); }
  if (s === 2 || s >= 4) { [[260, MX], [MX, 860]].forEach(function (v) { seg(c, v[0] + 6, 610, v[1] - 6, 610, '#7cf29a', 6); seg(c, v[0], 592, v[0], 628, '#7cf29a', 4); seg(c, v[1], 592, v[1], 628, '#7cf29a', 4); pill(c, '6칸', (v[0] + v[1]) / 2, 650, '#7cf29a', 32); }); if (s === 2) pill(c, ok(2) ? '거울까지 거리가 같아요' : '거울까지 ?가 같아요', 560, 58, '#7cf29a', 40); }
  if (s === 3) { [[330, 370], [260, 500]].forEach(function (p) { seg(c, p[0], p[1], 2 * MX - p[0], p[1], '#ffd60a', 4, [12, 10]); dot(c, p[0], p[1], 10, '#ffd60a'); dot(c, 2 * MX - p[0], p[1], 10, '#ffd60a'); }); pill(c, ok(3) ? '거울을 가운데 둔 대칭' : '거울을 가운데 둔 ?', 560, 58, '#9fd3ff', 40); }
  if (s >= 4) pill(c, '상은 거울 뒤에 있는 것처럼 보여요', 560, 58, '#ff8a75', 40);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), O = { x: 300, y: 200 }, E = { x: 240, y: 600 }, E2 = { x: 390, y: 640 }, I = { x: 2 * MX - 300, y: 200 };
  function hit(e) { return I.y + (e.y - I.y) * (I.x - MX) / (I.x - e.x); }
  mirrorV(c, 80, 720);
  if (s === 1) { for (var i = 0; i < 10; i++) { var a = i * TAU / 10 + .2; L.beam(c, O.x + Math.cos(a) * 46, O.y + Math.sin(a) * 46, O.x + Math.cos(a) * 150, O.y + Math.sin(a) * 150, .9, t); } }
  [E, E2].forEach(function (e) { var h = hit(e); if (s >= 2) L.beam(c, O.x, O.y, MX, h, 1, t); if (s >= 2) { var ux = MX - I.x, uy = h - I.y, k = (s >= 3 ? 1 : .3); L.beam(c, MX, h, MX + (e.x - MX) * k, h + (e.y - h) * k, 1, t); } if (s >= 4) seg(c, MX, h, I.x, I.y, '#9fd3ff', 5, [13, 11]); });
  if (s >= 3) { R.topEye(c, E.x, E.y, Math.atan2(hit(E) - E.y, MX - E.x), 30); R.topEye(c, E2.x, E2.y, Math.atan2(hit(E2) - E2.y, MX - E2.x), 30); pill(c, '눈', 160, 610, '#fff', 30); }
  if (s >= 4) { R.candle(c, I.x, I.y + 48, 110, true, .5); ring(c, t, I.x, I.y, 74); pill(c, ok(4) ? '연장선이 만나는 곳 = 상' : '?이 만나는 곳 = 상', 850, 330, '#9fd3ff', 34); }
  R.candle(c, O.x, O.y + 48, 110, true); pill(c, '물체', 140, 210, '#ffd60a', 32);
});

/* 표지: 거울 앞의 사과가 천천히 멀어졌다 가까워짐 */
COVER = function (c, W, H, t) {
  c.fillStyle = '#24314a'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a4c34'; c.fillRect(0, 80 + 470 * 640 / 640, W, H);
  var sh = c.createLinearGradient(0, 0, 1100, 0); sh.addColorStop(0, 'rgba(5,8,18,.75)'); sh.addColorStop(1, 'rgba(5,8,18,0)'); c.fillStyle = sh; c.fillRect(0, 0, 1100, H);
  mirrorRoom(c, 960, 80, 900, 640, .5 - .5 * Math.cos(t * .7), true);
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function mv(c) { c.fillStyle = '#bfe0ef'; c.fillRect(244, 24, 8, 252); }
END = [
  function (c, w, h, t) { endBg(c, w, h); mv(c); var d = 90 + 45 * Math.sin(t); R.candle(c, 248 - d, 220, 120, true); R.candle(c, 248 + d, 220, 120, true, .5); seg(c, 248 - d, 248, 248 + d, 248, '#7cf29a', 4, [8, 7]); },
  function (c, w, h, t) { endBg(c, w, h); mv(c); c.save(); c.translate(0, -30); var d = 130 + 20 * Math.sin(t); flag(c, 248 - d, 270, 1, 1); flag(c, 248 + d, 270, -1, .55); c.restore(); },
  function (c, w, h, t) { endBg(c, w, h); mv(c); var O = { x: 120, y: 80 }, E = { x: 90, y: 232 }, I = { x: 376, y: 80 }, hy = I.y + (E.y - I.y) * (I.x - 248) / (I.x - E.x); L.beam(c, O.x, O.y, 248, hy, 1, t); L.beam(c, 248, hy, E.x, E.y, 1, t); seg(c, 248, hy, I.x, I.y, '#9fd3ff', 4, [9, 8]); R.candle(c, O.x, O.y + 30, 66, true); R.candle(c, I.x, I.y + 30, 66, true, .5); R.topEye(c, E.x - 14, E.y + 6, -.45, 20); }
];
}catch(e){console.error(e)}
runScenes();

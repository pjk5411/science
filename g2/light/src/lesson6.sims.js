/* 빛과 파동 6차시 「빛의 합성」 · 장면 그림과 실험 연결
   실험: lt6-core.js 의 LT6.createMix · createScreen.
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
bindLab('sc-mix','#mxCv','#mxLog','#mxRe',function(){return LT6.createMix()});
bindLab('sc-screen','#scCv','#scLog','#scRe',function(){return LT6.createScreen()});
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

var G6 = LT6;
function lights(c, list) { c.save(); c.globalCompositeOperation = 'lighter'; list.forEach(function (v) { dot(c, v[0], v[1], v[3], v[2]); }); c.restore(); }
function balloon(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r * .82, r, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.stroke(); seg(c, x, y + r, x - r * .2, y + r * 1.8, '#c9d2e0', 3); }
function monitor(c, x, y, w, h, t) {
  c.fillStyle = '#59647a'; rr(c, x - 16, y - 16, w + 32, h + 32, 24); c.fill(); c.fillRect(x + w / 2 - 30, y + h + 16, 60, 50); rr(c, x + w / 2 - 130, y + h + 60, 260, 22, 10); c.fill();
  c.fillStyle = '#162236'; c.fillRect(x, y, w, h);
  var k = h / 420, b = Math.sin(t) * 8 * k;
  balloon(c, x + w * .5, y + h * .4 + b, 90 * k, '#ffff00'); balloon(c, x + w * .22, y + h * .52 - b, 68 * k, '#ff0000'); balloon(c, x + w * .78, y + h * .5 + b * .6, 72 * k, '#00ffff');
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s === 3 || s >= 4) {
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    if (s === 3) { var d = 190 + 40 * Math.sin(t * .8); lights(c, [[560 - d, 400, '#ff0000', 150], [560 + d, 400, '#00ff00', 150]]); pill(c, '한곳에 비추면?', 560, 100, '#7cf29a', 42); }
    else { monitor(c, 190, 140, 740, 440, t); pill(c, '색마다 전구가 있을까?', 560, 80, '#ffd60a', 42); }
    return;
  }
  monitor(c, 190, 140, 740, 440, t);
  pill(c, s === 1 ? '수많은 색' : '화면은 스스로 빛을 내요', 560, 80, s === 1 ? '#ff8a75' : '#9fd3ff', 42);
});
/* 개념 「빛의 합성」: 두 빛씩 하나씩 겹쳐 보고 마지막에 세 빛 (선생님 요청 2026-12-30: 처음부터 겹쳐 있지 말고 겹치는 모습을 하나씩)
   단계: ① 따로 ②③④ 두 빛씩 ⑤ 세 빛 ⑥ 밝아짐. 떨어짐 → 겹침 → 잠시 멈춤 → 다시 떨어짐을 반복하고, 색 이름은 겹친 뒤에만 보인다. */
var MR = 170;
var MIX2 = { 2: [['#ff0000', '빨간색'], ['#00ff00', '초록색'], '노란색', '#ffe600'], 3: [['#00ff00', '초록색'], ['#0000ff', '파란색'], '청록색', '#38f5f5'], 4: [['#0000ff', '파란색'], ['#ff0000', '빨간색'], '자홍색', '#ff5cf0'] };
function meet(t) { var u = t % 8, p = u < .8 ? 0 : u < 2.6 ? (u - .8) / 1.8 : u < 6.8 ? 1 : 1 - (u - 6.8) / 1.2; return p * p * (3 - 2 * p); }
function fade(c, p, fn) { if (p <= 0) return; c.save(); c.globalAlpha = Math.min(1, p); fn(); c.restore(); }
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  if (s === 1) { [[220, 360, '#ff0000', '빨간색'], [560, 360, '#00ff00', '초록색'], [900, 360, '#0000ff', '파란색']].forEach(function (v) { dot(c, v[0], v[1], 140, v[2]); pill(c, v[3], v[0], 570, '#fff', 34); }); pill(c, ok(1) ? '빛의 삼원색' : '빛의 ?', 560, 100, '#ffd60a', 44); return; }
  if (MIX2[s]) {
    var m = MIX2[s], p = meet(t), d = 185 - 95 * p, y = 390;
    lights(c, [[560 - d, y, m[0][0], MR], [560 + d, y, m[1][0], MR]]);
    pill(c, m[0][1], 560 - d, 625, '#fff', 34); pill(c, m[1][1], 560 + d, 625, '#fff', 34);
    fade(c, (p - .9) * 10, function () { seg(c, 560, 180, 560, 320, '#fff', 4, [10, 8]); dot(c, 560, 320, 8, '#111'); pill(c, m[2], 560, 160, m[3], 46); });
    pill(c, ok(2) ? '빛의 합성' : '빛의 ?', 150, 80, '#9fd3ff', 40); return;
  }
  var q = s === 5 ? meet(t) : 1, e = 180 - 70 * q, y0 = 275 + 35 * q, by = y0 + e * (1.7 - .08 * q);
  lights(c, [[560 - e, y0, '#ff0000', MR], [560 + e, y0, '#00ff00', MR], [560, by, '#0000ff', MR]]);
  if (s === 5) {
    fade(c, 1 - q * 2.5, function () { pill(c, '빨간색', 560 - e, y0, '#fff', 34); pill(c, '초록색', 560 + e, y0, '#fff', 34); pill(c, '파란색', 560, by, '#fff', 34); });
    fade(c, (q - .9) * 10, function () { pill(c, '노란색', 560, y0 - 62, '#ffe600', 32); pill(c, '청록색', 678, y0 + 138, '#38f5f5', 32); pill(c, '자홍색', 442, y0 + 138, '#ff5cf0', 32); ring(c, t, 560, y0 + 62, 46); seg(c, 910, 150, 600, y0 + 40, '#fff', 3, [10, 8]); pill(c, '흰색', 935, 135, '#fff', 44); });
    return;
  }
  pill(c, '빛은 더할수록 밝아져요', 560, 80, '#7cf29a', 40);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s === 1) { monitor(c, 100, 140, 600, 380, 0); var px = 400, py = 292; c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(px - 24, py - 24, 48, 48); seg(c, px + 24, py - 24, 770, 160, '#fff', 2); seg(c, px + 24, py + 24, 770, 520, '#fff', 2);
    for (var i = 0; i < 4; i++) for (var j = 0; j < 5; j++) G6.pixel(c, 770 + i * 76, 160 + j * 72, 74, 70, 100, 100, 0); pill(c, ok(3) ? '화소' : '?', 920, 580, '#ffd60a', 40); return; }
  if (s === 2) { G6.pixel(c, 360, 140, 400, 470, 100, 100, 100); ['빨간색', '초록색', '파란색'].forEach(function (n, i) { pill(c, n, 360 + 400 * (.195 + i * .31), 670, '#fff', 30); }); return; }
  if (s === 3) { var g = Math.round(50 + 50 * Math.sin(t * .8)); G6.pixel(c, 90, 170, 340, 400, 100, g, 0); c.fillStyle = G6.rgb(100, g, 0); rr(c, 700, 200, 340, 340, 30); c.fill(); arrow(c, 480, 370, 650, 370, '#fff', 8); pill(c, '초록색 ' + (ok(4) ? '밝기' : '?') + '를 바꾸면', 560, 90, '#ffd60a', 38); pill(c, '눈에 보이는 색', 870, 620, '#fff', 30); return; }
  var n = 14; for (var a = 0; a < n; a++) for (var b = 0; b < 8; b++) G6.pixel(c, 70 + a * 38, 180 + b * 46, 36, 44, 100, 100, 0);
  c.fillStyle = '#ffff00'; rr(c, 700, 180, 340, 368, 20); c.fill(); pill(c, '가까이에서', 336, 620, '#fff', 32); pill(c, '눈에는 노란색', 870, 620, '#ffd60a', 32);
});
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0a1020'); g.addColorStop(1, '#27324c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  monitor(c, 1000, 120, 800, 480, t);
};
function endBg(c, w, h) { c.fillStyle = '#05070c'; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); [['#ff0000', 90], ['#00ff00', 248], ['#0000ff', 406]].forEach(function (v, i) { dot(c, v[1], 150, 62 + 8 * Math.sin(t * 2 + i * 2), v[0]); }); },
  function (c, w, h, t) { endBg(c, w, h); var d = 52 + 40 * (.5 - .5 * Math.cos(t)); lights(c, [[248 - d, 120, '#ff0000', 90], [248 + d, 120, '#00ff00', 90], [248, 120 + d * 1.4, '#0000ff', 90]]); },
  function (c, w, h, t) { endBg(c, w, h); var k = Math.floor(t / 1.6) % 3, v = [[100, 100, 0], [0, 100, 100], [100, 0, 100]][k]; G6.pixel(c, 50, 60, 170, 180, v[0], v[1], v[2]); c.fillStyle = G6.rgb(v[0], v[1], v[2]); rr(c, 290, 70, 160, 160, 18); c.fill(); arrow(c, 232, 150, 278, 150, '#fff', 5); }
];
}catch(e){console.error(e)}
runScenes();

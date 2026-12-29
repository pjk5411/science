/* 빛과 파동 7차시 「파동의 발생과 전달」 · 장면 그림과 실험 연결
   실험: lt7-core.js 의 LT7.createRope · createMeasure.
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
bindLab('sc-rope','#rpCv','#rpLog','#rpRe',function(){return LT7.createRope()});
bindLab('sc-meas','#msCv','#msLog','#msRe',function(){return LT7.createMeasure()});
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

var G7 = LT7;
/* 위에서 본 물결: 동그라미가 퍼져 나감 */
function ripples(c, x, y, t, R, n) {
  c.save();
  for (var i = 0; i < n; i++) { var r = ((t * 60 + i * R / n) % R) + 8, a = 1 - r / (R + 8); c.strokeStyle = 'rgba(150,215,255,' + (a * .9).toFixed(3) + ')'; c.lineWidth = 3 + 7 * a; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  c.restore();
}
function pond(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b3050'); g.addColorStop(1, '#092238'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
function drop(c, x, y) { c.fillStyle = '#bfe8ff'; c.beginPath(); c.moveTo(x, y - 34); c.bezierCurveTo(x + 8, y - 16, x + 20, y - 6, x + 20, y + 6); c.arc(x, y + 6, 20, 0, Math.PI); c.bezierCurveTo(x - 20, y - 6, x - 8, y - 16, x, y - 34); c.fill(); }
/* 옆에서 본 파동 */
function wave(c, x0, x1, mid, A, L, t, col, lw) { c.strokeStyle = col || '#59c8ff'; c.lineWidth = lw || 7; c.lineJoin = 'round'; c.beginPath(); for (var x = x0; x <= x1; x += 4) { var y = mid - A * Math.sin(TAU * ((x - x0) / L - t)); if (x > x0) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s === 1) {
    c.fillStyle = '#101c2c'; c.fillRect(0, 0, W, H);
    var sh = function (d) { return Math.sin(t * 9 - d * .02) * 6 * Math.max(0, Math.sin(t * 1.6 - d * .006)); };
    c.fillStyle = '#6b4f37'; c.fillRect(0, 470, W, H - 470);
    ripples(c, 150, 600, t * 3, 900, 5);
    [430, 720, 960].forEach(function (x) { var dx = sh(x); c.fillStyle = '#d8c9b0'; c.fillRect(x - 60 + dx, 370, 120, 100); c.fillStyle = '#b4553f'; c.beginPath(); c.moveTo(x - 76 + dx, 372); c.lineTo(x + dx, 300); c.lineTo(x + 76 + dx, 372); c.closePath(); c.fill(); });
    pill(c, '지진이 일어난 곳', 160, 660, '#ffd60a', 32); pill(c, '먼 마을도 흔들려요', 720, 200, '#ff8a75', 40); return;
  }
  pond(c, W, H); ripples(c, 560, 400, t, 480, 5);
  if (s === 2) { drop(c, 560, 120 + (t * 260) % 240); pill(c, '물결이 퍼져요', 560, 80, '#9fd3ff', 42); }
  if (s === 3) pill(c, '퍼져 가는 것은 무엇?', 560, 80, '#7cf29a', 42);
  if (s >= 4) { var y = 400 + Math.sin(t * 4) * 4; dot(c, 790, y, 26, '#ff8a3d'); ring(c, t, 790, 400, 42); pill(c, '표시를 지켜봐요', 560, 80, '#ffd60a', 42); }
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
  if (s === 1) { pond(c, W, H); ripples(c, 560, 400, t, 480, 5); dot(c, 560, 400, 14, '#fff'); pill(c, ok(1) ? '파동' : '퍼지는 ?', 560, 90, '#ff8a75', 46); return; }
  if (s === 2 || s === 3) {
    var f = function (x) { return 360 + 80 * Math.sin(TAU * ((x - 100) / 420 - t * .6)); };
    if (s === 3) { c.save(); c.setLineDash([10, 9]); seg(c, 560, 180, 560, 540, '#ffd60a', 3); c.restore(); }
    G7.spring(c, 80, 1040, f, 26); G7.ribbon(c, 560, f(560), '#ff5a8a');
    arrow(c, 380, 140, 740, 140, '#9fd3ff', 7); pill(c, '파동이 가는 방향', 560, 100, '#9fd3ff', 30);
    if (s === 2) pill(c, ok(2) ? '용수철 = 매질' : '용수철 = ?', 560, 650, '#fff', 34);
    else { arrow(c, 640, 360, 640, 280, '#ff5a8a', 6); arrow(c, 640, 360, 640, 440, '#ff5a8a', 6); pill(c, ok(3) ? '리본은 제자리에서' : '리본은 어디에서?', 560, 650, '#ffd60a', 34); }
    return;
  }
  [['물결파', '물', 190, '#59c8ff'], ['소리', '공기', 560, '#cfd8e8'], ['지진파', '땅', 930, '#c79a6b']].forEach(function (v, k) {
    c.fillStyle = '#17263a'; rr(c, v[2] - 160, 150, 320, 440, 22); c.fill();
    if (k === 0) wave(c, v[2] - 130, v[2] + 130, 340, 36, 130, t * .7, v[3]);
    else if (k === 1) for (var i = 0; i < 9; i++) for (var j = 0; j < 6; j++) dot(c, v[2] - 120 + i * 30 + 9 * Math.sin(TAU * (i / 5 - t * .7)), 270 + j * 28, 6, v[3]);
    else { c.fillStyle = '#6b4f37'; c.beginPath(); c.moveTo(v[2] - 140, 450); for (var x = -140; x <= 140; x += 5) c.lineTo(v[2] + x, 340 - 22 * Math.sin(TAU * (x / 140 - t * .7))); c.lineTo(v[2] + 140, 450); c.closePath(); c.fill(); }
    pill(c, v[0], v[2], 210, '#fff', 36); pill(c, '매질: ' + v[1], v[2], 540, '#7cf29a', 32);
  });
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), X = 100, M = 370, A = 150, L = 440; c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
  if (s >= 4) {
    var y = M - A * Math.sin(TAU * t * 2 * .5), n = Math.floor((t * .5 % 1) * 2) + 1;
    c.save(); c.setLineDash([14, 10]); seg(c, 160, M, 960, M, '#ffd60a', 3); c.restore(); seg(c, 560, M - A, 560, M + A, 'rgba(255,255,255,.3)', 4); dot(c, 560, y, 34, '#59c8ff');
    pill(c, '한 점을 느리게 본 모습', 560, 110, '#cfe0ff', 34); pill(c, '1초에 2번 진동 = 2 Hz', 560, 650, '#7cf29a', 42); return;
  }
  c.save(); c.setLineDash([14, 10]); seg(c, 60, M, 1060, M, '#ffd60a', 3); c.restore(); pill(c, '진동 중심', 150, M + 46, '#ffd60a', 26);
  wave(c, X, 1020, M, A, L, 0);
  var c1 = X + L / 4, c2 = c1 + L, tr = X + L * 3 / 4;
  dot(c, c1, M - A, 14, '#ff8a75'); dot(c, c2, M - A, 14, '#ff8a75'); dot(c, tr, M + A, 14, '#9fd3ff');
  pill(c, '마루', c1, M - A - 34, '#ff8a75', 34); pill(c, '마루', c2, M - A - 34, '#ff8a75', 34); pill(c, '골', tr, M + A + 58, '#9fd3ff', 34);
  if (s >= 2) { arrow(c, (c1 + c2) / 2, M - A - 26, c2 - 62, M - A - 26, s === 2 ? '#7cf29a' : '#5c7a68', 6); arrow(c, (c1 + c2) / 2, M - A - 26, c1 + 62, M - A - 26, s === 2 ? '#7cf29a' : '#5c7a68', 6); pill(c, ok(4) ? '파장' : '?', (c1 + c2) / 2, M - A - 62, s === 2 ? '#7cf29a' : '#9db5a8', 36); }
  if (s >= 3) { arrow(c, c2, M - A / 2, c2, M - A + 18, '#ffd60a', 6); arrow(c, c2, M - A / 2, c2, M - 4, '#ffd60a', 6); pill(c, ok(5) ? '진폭' : '?', c2 + 74, M - A / 2 + 10, '#ffd60a', 36); }
});
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#071a2e'); g.addColorStop(1, '#0d3552'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(1380, 440); c.scale(1, .56); ripples(c, 0, 0, t, 760, 6); c.restore();
  drop(c, 1380, 150 + (t * 300) % 270);
};
function endBg(c, w, h) { c.fillStyle = '#05070c'; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); ripples(c, w / 2, h / 2, t, 160, 4); dot(c, w / 2, h / 2, 9, '#fff'); },
  function (c, w, h, t) { endBg(c, w, h); wave(c, 30, w - 30, h / 2, 56, 200, t * .5); var y = h / 2 - 56 * Math.sin(TAU * ((w / 2 - 30) / 200 - t * .5)); seg(c, w / 2, 40, w / 2, h - 40, 'rgba(255,214,10,.6)', 3); dot(c, w / 2, y, 16, '#ff5a8a'); },
  function (c, w, h, t) { endBg(c, w, h); var M = h / 2 + 10; seg(c, 30, M, w - 30, M, '#8a7a2a', 3); wave(c, 40, w - 40, M, 70, 200, 0, '#59c8ff', 5); arrow(c, 190, M - 92, 286, M - 92, '#7cf29a', 5); arrow(c, 190, M - 92, 94, M - 92, '#7cf29a', 5); arrow(c, 90, M - 35, 90, M - 68, '#ffd60a', 5); arrow(c, 90, M - 35, 90, M - 3, '#ffd60a', 5); pill(c, '파장', 190, M - 102, '#7cf29a', 24); pill(c, '진폭', 140, M - 24, '#ffd60a', 24); }
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var pts=[];for(var i=0;i<=80;i++){var x=38+i*4.96;pts.push([(x/474)*w,((898-746-67*Math.sin((x-38)/190*6.2832))/287)*h])}EndFx.flow(c,pts,t,3,"#ffffff")});

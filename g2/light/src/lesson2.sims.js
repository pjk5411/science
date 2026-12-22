/* 빛과 파동 2차시 「물체가 보이는 길」 · 장면 그림과 실험 연결
   실험: lt2-core.js 의 LT2.createShade · createPath. 물 속 굴절은 굴절률 1.333 으로 계산.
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
bindLab('sc-shade','#sdCv','#sdLog','#sdRe',function(){return LT2.createShade()});
bindLab('sc-path','#ptCv','#ptLog','#ptRe',function(){return LT2.createPath()});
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

var L = LT2;
function bm(c, x1, y1, x2, y2, a, t) { L.beam(c, x1, y1, x2, y2, a, t); }

/* ---------- 도입: 캄캄한 방의 화면 ---------- */
function room(c, lit) {
  c.fillStyle = '#2b3850'; c.fillRect(0, 0, 1120, 600); c.fillStyle = '#5a4232'; c.fillRect(0, 600, 1120, 160);
  c.fillStyle = '#86603f'; rr(c, 130, 500, 860, 36, 9); c.fill(); c.fillRect(180, 532, 30, 228); c.fillRect(910, 532, 30, 228);
  L.desk(c, 330, 370, lit > .05); L.book(c, 530, 468, 1.15); L.ball(c, 760, 444, 56, false);
  c.fillStyle = 'rgba(2,4,8,' + (1 - lit) * .985 + ')'; c.fillRect(0, 0, 1120, 760);
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st), lit = s >= 3 ? (s === 3 ? Math.min(1, t / .8) : 1) : 0;
  room(c, lit); L.device(c, 910, 410);
  if (s === 1) pill(c, '불을 끈 방', W / 2, 80, '#9fd3ff', 40);
  if (s === 2) { pill(c, '책과 공이 옆에 있어요', W / 2, 80, '#ff8a75', 40); c.save(); c.strokeStyle = 'rgba(255,138,117,.8)'; c.setLineDash([12, 10]); c.lineWidth = 4; rr(c, 390, 390, 430, 110, 20); c.stroke(); c.restore(); }
  if (s === 3) pill(c, '전등을 켠 방', W / 2, 80, '#ffd60a', 40);
  if (s >= 4) { L.eye(c, 940, 170, 1.3); pill(c, '전등의 빛은 어떤 길로 눈에 올까?', 480, 80, '#7cf29a', 38); pill(c, '?', 640, 270, '#ffd60a', 70); }
});

/* ---------- 개념 1: 반사 법칙 → 거친 표면 ---------- */
function surf(x) { return 500 + 14 * Math.sin(x / 47) + 5 * Math.sin(x / 23 + 2); }
function bounce(c, x, t, showN) { /* 오른쪽 아래로 40° 기울여 들어온 빛이 그 자리의 법선에 대해 반사 */
  var y = surf(x), dx = (surf(x + 1) - surf(x - 1)) / 2, nl = Math.hypot(dx, 1), nx = dx / nl, ny = -1 / nl;
  var ix = Math.sin(.35), iy = Math.cos(.35), d = ix * nx + iy * ny, ox = ix - 2 * d * nx, oy = iy - 2 * d * ny;
  bm(c, x - ix * 320, y - iy * 320, x, y, 1); bm(c, x, y, x + ox * 260, y + oy * 260, 1, t);
  if (showN) seg(c, x, y, x + nx * 150, y + ny * 150, '#fff', 4, [10, 8]);
}
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s === 1) {
    var y = 560; c.fillStyle = '#bfe0ef'; c.fillRect(110, y, 900, 16); pill(c, '거울', 190, y + 80, '#bfe6ff', 30);
    var a = .7, mx = 560; seg(c, mx, y, mx, 140, '#fff', 4, [14, 11]);
    bm(c, mx - Math.sin(a) * 440, y - Math.cos(a) * 440, mx, y, 1); bm(c, mx, y, mx + Math.sin(a) * 440, y - Math.cos(a) * 440, 1, t);
    c.lineWidth = 7; c.strokeStyle = '#ffd60a'; c.beginPath(); c.arc(mx, y, 130, -Math.PI / 2 - a, -Math.PI / 2); c.stroke(); c.strokeStyle = '#7cf29a'; c.beginPath(); c.arc(mx, y, 150, -Math.PI / 2, -Math.PI / 2 + a); c.stroke();
    pill(c, '입사각', mx - 130, y - 190, '#ffd60a', 34); pill(c, '반사각', mx + 140, y - 210, '#7cf29a', 34);
    pill(c, ok(1) ? '반사 법칙 : 입사각 = 반사각' : '? : 입사각 = 반사각', 560, 90, '#ff8a75', 40);
    return;
  }
  c.fillStyle = '#c9b48d'; c.beginPath(); c.moveTo(0, 760); for (var x = 0; x <= 1120; x += 6) c.lineTo(x, surf(x)); c.lineTo(1120, 760); c.closePath(); c.fill();
  pill(c, '책 종이의 표면 (아주 크게)', 560, 690, '#fff', 32);
  if (s === 2) { pill(c, '크게 보면 울퉁불퉁해요', 560, 180, '#9fd3ff', 40); return; }
  if (s === 3) { bounce(c, 330, t, true); bounce(c, 700, t, true); pill(c, '자리마다 법선(점선)의 방향이 달라요', 560, 80, '#ffd60a', 36); return; }
  [250, 400, 540, 690, 840].forEach(function (x) { bounce(c, x, t, false); });
  pill(c, '여러 방향으로 반사', 560, 80, '#7cf29a', 40);
});

/* ---------- 개념 2: 보는 과정 ---------- */
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  var LA = { x: 190, y: 220 }, B = { x: 500, y: 590 }, E = { x: 920, y: 330 };
  c.fillStyle = '#1b2432'; c.fillRect(0, 650, 1120, 110);
  if (s === 1) {
    L.desk(c, 250, 330, true); bm(c, 270, 335, 880, 330, 1, t);
    pill(c, ok(2) ? '광원' : '?', 190, 560, '#ffd60a', 40); pill(c, ok(2) ? '광원 → 눈' : '? → 눈', 560, 120, '#ffd60a', 44);
    L.eye(c, E.x, E.y, 1.2); pill(c, '눈', E.x + 20, E.y + 120, '#fff', 32); return;
  }
  bm(c, LA.x, LA.y, B.x, B.y - 56, 1, t); bm(c, B.x, B.y - 56, E.x - 48, E.y, 1, t);
  L.desk(c, LA.x, LA.y - 6, true); L.ball(c, B.x, B.y, 56, false); L.eye(c, E.x, E.y, 1.2);
  pill(c, '광원', LA.x - 40, LA.y - 90, '#ffd60a', 32); pill(c, '물체', B.x + 110, B.y + 20, '#fff', 32); pill(c, '눈', E.x + 20, E.y + 120, '#fff', 32);
  if (s === 2) { ring(c, t, B.x, B.y - 56, 54); pill(c, ok(3) ? '물체에서 반사' : '물체에서 ?', 720, 110, '#9fd3ff', 42); }
  else if (s === 3) { ring(c, t, E.x - 34, E.y, 80); pill(c, '빛이 눈에 들어와요', 640, 110, '#7cf29a', 42); }
  else { seg(c, 850, 470, 680, 590, '#ff8a75', 6, [14, 10]); seg(c, 735, 500, 795, 560, '#ff5a46', 10); seg(c, 795, 500, 735, 560, '#ff5a46', 10); pill(c, '눈에서 빛이 나가지 않아요', 640, 110, '#ff8a75', 42); }
});

/* ---------- 개념 3: 안경 · 물속 조약돌 ---------- */
concept('sc-c3', '#c3Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s === 1) {
    c.fillStyle = '#1b2432'; c.fillRect(0, 650, 1120, 110);
    bm(c, 220, 240, 300, 576, 1, t); bm(c, 300, 576, 780, 362, 1, t); bm(c, 780, 362, 898, 330, 1, t);
    seg(c, 780, 362, 900, 309, 'rgba(255,255,255,.55)', 3, [10, 9]);
    L.desk(c, 220, 234, true); L.book(c, 300, 590, 1); L.lens(c, 780, 330); L.eye(c, 940, 330, 1);
    pill(c, '전등', 180, 140, '#fff', 30); pill(c, '책', 300, 670, '#fff', 30); pill(c, '안경 렌즈', 780, 480, '#9fd3ff', 30); pill(c, '눈', 955, 430, '#fff', 30);
    pill(c, ok(4) ? '안경에서 굴절' : '안경에서 ?', 620, 130, '#9fd3ff', 42); ring(c, t, 780, 362, 42); return;
  }
  var SY = 390, n = 1.333;
  var g = c.createLinearGradient(0, SY, 0, 760); g.addColorStop(0, 'rgba(70,160,235,.36)'); g.addColorStop(1, 'rgba(30,90,170,.55)'); c.fillStyle = g; c.fillRect(0, SY, 1120, 370); seg(c, 0, SY, 1120, SY, 'rgba(200,235,255,.85)', 4);
  c.fillStyle = '#6f6253'; c.fillRect(0, 690, 1120, 70);
  var P = { x: 520, y: 668 }, E = { x: 920, y: 160 };
  /* 조약돌 → 눈: 표면에서 꺾이는 점을 n·sin(물속 각) = sin(공기 각) 으로 찾음 */
  var lo = P.x, hi = E.x, q = 0;
  for (var i = 0; i < 40; i++) { q = (lo + hi) / 2; var a = (q - P.x) / Math.hypot(q - P.x, P.y - SY), b = (E.x - 46 - q) / Math.hypot(E.x - 46 - q, SY - E.y); if (n * a < b) lo = q; else hi = q; }
  /* 해 → 조약돌 */
  var S = { x: 170, y: 100 }, l2 = S.x, h2 = P.x, p = 0;
  for (var j = 0; j < 40; j++) { p = (l2 + h2) / 2; var a1 = (p - S.x) / Math.hypot(p - S.x, SY - S.y), b1 = (P.x - p) / Math.hypot(P.x - p, P.y - SY); if (a1 < n * b1) l2 = p; else h2 = p; }
  bm(c, S.x, S.y, p, SY, 1, t); bm(c, p, SY, P.x, P.y, 1, t);
  if (s >= 3) { bm(c, P.x, P.y, q, SY, 1, t); bm(c, q, SY, E.x - 46, E.y, 1, t); ring(c, t, q, SY, 44); }
  L.sun(c, S.x, S.y); L.eye(c, E.x, E.y, 1);
  var st2 = c.createRadialGradient(P.x - 14, P.y + 2, 4, P.x, P.y + 14, 52); st2.addColorStop(0, '#d8d2c6'); st2.addColorStop(1, '#8b8273'); c.fillStyle = st2; c.beginPath(); c.ellipse(P.x, P.y + 14, 52, 28, -.08, 0, TAU); c.fill();
  pill(c, '해', S.x + 110, S.y + 8, '#ffd60a', 30); pill(c, '눈', E.x + 20, E.y + 100, '#fff', 30); pill(c, '조약돌', P.x + 130, P.y + 20, '#fff', 30); pill(c, '물', 70, SY + 60, '#9fd3ff', 32);
  if (s === 2) { ring(c, t, p, SY, 44); pill(c, '꺾여 들어가 조약돌에서 반사', 610, 70, '#7cf29a', 36); }
  else pill(c, '나올 때 한 번 더 꺾여요', 560, 70, '#ffd60a', 38);
});

/* ---------- 표지: 밤의 가로등과 공 (빛의 길은 그리지 않음) ---------- */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050914'); g.addColorStop(1, '#101a2c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (var i = 0; i < 90; i++) { c.globalAlpha = .25 + .35 * Math.abs(Math.sin(t * .8 + i)); dot(c, Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1 * 1920, Math.abs(Math.sin(i * 78.233) * 24634.6345) % 1 * 430, 1.8, '#fff'); } c.globalAlpha = 1;
  c.fillStyle = '#19202d'; c.fillRect(0, 700, 1920, 380);
  var k = .92 + .08 * Math.sin(t * 1.3);
  var cone = c.createLinearGradient(0, 250, 0, 700); cone.addColorStop(0, 'rgba(255,224,140,' + .28 * k + ')'); cone.addColorStop(1, 'rgba(255,224,140,.05)');
  c.fillStyle = cone; c.beginPath(); c.moveTo(1420, 246); c.lineTo(1468, 246); c.lineTo(1700, 705); c.lineTo(1190, 705); c.closePath(); c.fill();
  var pool = c.createRadialGradient(1445, 705, 10, 1445, 705, 290); pool.addColorStop(0, 'rgba(255,224,140,.34)'); pool.addColorStop(1, 'rgba(255,224,140,0)'); c.save(); c.translate(1445, 705); c.scale(1, .2); c.translate(-1445, -705); c.fillStyle = pool; c.beginPath(); c.arc(1445, 705, 290, 0, TAU); c.fill(); c.restore();
  L.street(c, 1444, 250, true, 704);
  L.ball(c, 1520, 650, 54, false);
};

/* ---------- 정리 카드 ---------- */
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); bm(c, 130, 150, 362, 150, 1, t); L.desk(c, 130, 140, true); L.eye(c, 400, 150, .9); },
  function (c, w, h, t) { endBg(c, w, h); bm(c, 110, 80, 250, 196, 1, t); bm(c, 250, 196, 368, 110, 1, t); L.desk(c, 120, 76, true); L.ball(c, 250, 236, 40, false); L.eye(c, 405, 110, .9); },
  function (c, w, h, t) { endBg(c, w, h); c.save(); c.translate(-90, -20); c.scale(.55, .55); bm(c, 260, 500, 680, 312, 1, t); bm(c, 680, 312, 832, 280, 1, t); L.book(c, 250, 525, 1.3); L.lens(c, 680, 290); L.eye(c, 875, 280, 1.2); c.restore(); }
];
}catch(e){console.error(e)}
runScenes();

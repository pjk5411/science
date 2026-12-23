/* 빛과 파동 4차시 「거울과 렌즈」 · 장면 그림과 실험 연결
   실험: lt4-core.js 의 LT4.createSort · createLook.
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
bindLab('sc-sort','#stCv','#stLog','#stRe',function(){return LT4.createSort()});
bindLab('sc-lab','#lkbCv','#lkbLog','#lkbRe',function(){return LT4.createLook()});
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

var L = LT2, R = LT3, G4 = LT4;
var KS = ['cm', 'vm', 'cl', 'vl'];
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  [['pm', 140], ['cm', 350], ['vm', 560], ['cl', 770], ['vl', 980]].forEach(function (v, i) {
    var lens = i > 2, hi = (s === 1 && !lens) || (s === 2 && lens) || s >= 3;
    c.save(); c.globalAlpha = hi ? 1 : .28; G4.prof(c, v[0], v[1], 380, 260); c.restore();
  });
  if (s === 1) pill(c, '거울 : 반사', 350, 130, '#ffd60a', 40);
  if (s === 2) pill(c, '렌즈 : 굴절', 875, 130, '#9fd3ff', 40);
  if (s === 3) pill(c, '평평하기도, 휘어 있기도', 560, 130, '#7cf29a', 40);
  if (s >= 4) { pill(c, '모양이 다르면 모습도 다를까?', 560, 130, '#ff8a75', 40); pill(c, '?', 560, 640, '#ffd60a', 80); }
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  [['pm', 190, '평면거울'], ['cm', 560, '볼록 거울'], ['vm', 930, '오목 거울']].forEach(function (v) { c.save(); c.globalAlpha = s === 1 ? 1 : .35; G4.prof(c, v[0], v[1], 230, 240); pill(c, v[2], v[1], 400, '#ffd60a', 32); c.restore(); });
  if (s >= 2) { G4.prof(c, 'cl', 330, 580, 230); pill(c, ok(1) ? '볼록 렌즈' : '? 렌즈', 330, 735, '#9fd3ff', 34); }
  if (s >= 3) { G4.prof(c, 'vl', 790, 580, 230); pill(c, ok(2) ? '오목 렌즈' : '? 렌즈', 790, 735, '#7cf29a', 34); }
  if (s === 2 || s === 3) ring(c, t, s === 2 ? 330 : 790, 580, 135);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), u = [60, 440];
  pill(c, '가까이', 440, 60, '#cfe0ff', 32); pill(c, '멀리', 830, 60, '#cfe0ff', 32);
  KS.forEach(function (k, i) {
    var y = 160 + i * 166, on = s - 1 === i, seen = i < s;
    c.save(); c.globalAlpha = seen ? (on ? 1 : .42) : .1; pill(c, G4.NAME[k], 130, y + 12, on ? '#ffd60a' : '#fff', 32);
    if (seen) { G4.view(c, k, u[0], 440, y, 76, 58); G4.view(c, k, u[1], 830, y, 76, 58); }
    c.restore();
  });
});
/* 표지: 숟가락의 앞면(오목)과 뒷면(볼록). 점마다 면의 기울기를 구해 주변(위는 밝은 창, 아래는 어두운 탁자)이
   금속에 비치는 빛을 계산. 그래서 파인 면은 위가 어둡고 아래가 밝으며, 솟은 면은 위가 밝고 아래가 어두움. 처음 한 번만 계산 */
var SPOON = {};
function spoonImg(back) {
  if (SPOON[back]) return SPOON[back];
  var S = 2, W = 260, H = 580, cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
  var g = cv.getContext('2d'), im = g.createImageData(W * S, H * S), d = im.data;
  var A = 100, B = 132, CY = -116;           /* 오목·볼록한 머리: 가로·세로 반지름, 중심 */
  function rB(x, y) { var v = (y - CY) / B, a = A * (1 + .07 * v); return Math.sqrt((x / a) * (x / a) + v * v); }
  function inH(x, y) { if (y < -30) return 1e9; var yy = Math.min(y, 242), t = yy < 70 ? (70 - yy) / 100 : (yy - 70) / 180; return Math.hypot(x / (12.5 + (yy < 70 ? 24 : 19) * t * t), Math.max(0, y - 242) / 34); }
  function height(x, y) {
    var r = rB(x, y), h = inH(x, y), z = null;
    if (h <= 1) z = 11 * Math.sqrt(Math.max(0, 1 - h * h * .92)) + (y > 4 ? 0 : -4);
    if (r <= 1) {
      var zb;
      if (back) { zb = 46 * Math.pow(Math.max(0, 1 - r * r), .62); if (h <= 1) { var zn = 11 * Math.sqrt(1 - h * h * .92) * Math.min(1, Math.max(0, (y + 30) / 46)); zb = Math.sqrt(zb * zb + zn * zn); } }
      else zb = r < .9 ? -40 * (1 - (r / .9) * (r / .9)) : 4 * Math.sin((r - .9) / .1 * Math.PI);
      z = zb;
    }
    return z;
  }
  function env(rx, ry, rz) {
    var up = -ry, v = .30 + .42 * Math.max(-1, Math.min(1, up * 1.6)) + .12 * rz;
    function soft(cx, cy, sx, sy, k) { var dx = (rx - cx) / sx, dy = (up - cy) / sy; return k * Math.exp(-(dx * dx * dx * dx + dy * dy * dy * dy)); }
    v += soft(-.38, .52, .26, .24, .62) + soft(.55, .18, .09, .5, .35) + soft(.05, -.62, .5, .09, .25);
    return Math.max(.04, Math.min(1.08, v));
  }
  for (var j = 0; j < H * S; j++) for (var i = 0; i < W * S; i++) {
    var x = i / S - W / 2, y = j / S - H / 2, z = height(x, y); if (z === null) continue;
    var e = .9, zx0 = height(x - e, y), zx1 = height(x + e, y), zy0 = height(x, y - e), zy1 = height(x, y + e);
    var edge = zx0 === null || zx1 === null || zy0 === null || zy1 === null;
    var dx = ((zx1 === null ? z - 4 : zx1) - (zx0 === null ? z - 4 : zx0)) / (2 * e), dy = ((zy1 === null ? z - 4 : zy1) - (zy0 === null ? z - 4 : zy0)) / (2 * e);
    dx = Math.max(-2.4, Math.min(2.4, dx)); dy = Math.max(-2.4, Math.min(2.4, dy));
    var nl = Math.sqrt(dx * dx + dy * dy + 1), nx = -dx / nl, ny = -dy / nl, nz = 1 / nl;
    var v = env(2 * nz * nx, 2 * nz * ny, 2 * nz * nz - 1);
    var r = rB(x, y);
    if (!back && r < .9) v *= .9 + .14 * (r / .9);
    if (edge) v = v * .6 + .28;
    var o = (j * W * S + i) * 4;
    d[o] = Math.min(255, 18 + 224 * v); d[o + 1] = Math.min(255, 22 + 227 * v); d[o + 2] = Math.min(255, 32 + 230 * v); d[o + 3] = 255;
  }
  g.putImageData(im, 0, 0); SPOON[back] = cv; return cv;
}
function spoon(c, x, y, k, back, t) {
  var img = spoonImg(back), w = 260 * k, h = 580 * k;
  c.save(); c.translate(x, y); c.rotate(back ? .1 : -.1);
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 34; c.shadowOffsetX = 18; c.shadowOffsetY = 26;
  c.drawImage(img, -w / 2, -h / 2, w, h);
  c.restore();
  c.save(); c.translate(x, y + h / 2 + 42 * k); c.font = '800 34px "Pretendard Variable",Pretendard,system-ui,sans-serif'; c.textAlign = 'center'; var s = back ? '뒷면' : '앞면', tw = c.measureText(s).width + 40; c.fillStyle = 'rgba(5,10,18,.85)'; c.beginPath(); c.roundRect(-tw / 2, -32, tw, 48, 14); c.fill(); c.fillStyle = '#fff'; c.fillText(s, 0, 4); c.restore();
}
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0a1020'); g.addColorStop(1, '#2a3650'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  spoon(c, 1200, 362, 1.04, false, t); spoon(c, 1580, 362, 1.04, true, t);
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); G4.prof(c, 'pm', 100, 150, 190); G4.prof(c, 'cm', 248, 150, 190); G4.prof(c, 'vm', 396, 150, 190); ring(c, t, [100, 248, 396][Math.floor(t / 1.6) % 3], 150, 108); },
  function (c, w, h, t) { endBg(c, w, h); G4.prof(c, 'cl', 150, 150, 210); G4.prof(c, 'vl', 346, 150, 210); ring(c, t, [150, 346][Math.floor(t / 1.8) % 2], 150, 118); },
  function (c, w, h, t) { endBg(c, w, h); var u = 60 + 380 * (.5 - .5 * Math.cos(t * .6)); G4.view(c, 'cm', u, 130, 150, 105, 80); G4.view(c, 'vm', u, 366, 150, 105, 80); }
];
}catch(e){console.error(e)}
runScenes();

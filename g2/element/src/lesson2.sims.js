/* 물질의 구성 2차시 「원소를 나타내는 약속」 · 장면 그림과 실험 연결
   실험: el2-core.js 의 EL2.createMake · createMatch. 그림 도구는 EL1 · EL2.
   과학 약속: 표지·도입·예상 화면에는 원소 기호(답)를 그리지 않는다. 옛 기호 그림은 흔히 알려진 모양을 단순하게 그린 것.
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
bindLab('sc-make','#mkCv','#mkLog','#mkRe',function(){return EL2.createMake()});
bindLab('sc-match','#maCv','#maLog','#maRe',function(){return EL2.createMatch()});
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

var E = EL1, K = EL2, T = E.T, bx = E.box;
function fade(c, k, f) { c.save(); c.globalAlpha = Math.max(0, Math.min(1, k)); f(); c.restore(); }
function tile(c, s, x, y, w, px, col) { bx(c, x - w / 2, y - w / 2, w, w, w * .16, col || '#f4f7fb', '#ffd60a', 5); T(c, s, x, y + px * .36, '#10233b', px); }

concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s <= 2) {
    K.foil(c, 545, 400, 1.35, t);
    var y = Math.sin(t * 1.6) * 8;
    K.bubble(c, '「알」', 260, 170 + y, 52); K.bubble(c, '「알루」', 850, 190 - y, 52);
    if (s === 2) { pill(c, '같은 것을 말하는 걸까?', 560, 700, '#ff8a75', 46); T(c, '?', 560, 190, '#ffd60a', 120); }
    else pill(c, '알루미늄 포일', 560, 700, '#fff', 40);
    return;
  }
  pill(c, '한 원소, 여러 이름', 560, 90, '#ffd60a', 42);
  bx(c, 430, 320, 260, 170, 26, '#27384c', '#ffd60a', 4); T(c, '철', 560, 436, '#fff', 90);
  [['iron (영어)', 220, 230], ['Eisen (독일어)', 885, 230], ['鉄 (일본어)', 220, 580], ['fer (프랑스어)', 885, 580]].forEach(function (v, i) { K.bubble(c, v[0], v[1], v[2] + Math.sin(t * 1.4 + i * 1.7) * 9, 36); seg(c, v[1] < 560 ? 340 : 780, v[2] < 400 ? 280 : 530, v[1] < 560 ? 430 : 690, v[2] < 400 ? 340 : 470, 'rgba(255,255,255,.35)', 4, [10, 10]); });
  if (s >= 4) pill(c, '누구나 알아보려면?', 560, 700, '#7cf29a', 46);
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  var N = [['수소 (한국어)', 230, 160], ['Hydrogen (영어)', 850, 150], ['Wasserstoff (독일어)', 250, 668], ['水素 (일본어)', 880, 668]];
  N.forEach(function (v, i) { K.bubble(c, v[0], v[1], v[2] + Math.sin(t * 1.3 + i * 2) * 8, 34); });
  if (s === 1) { bx(c, 430, 300, 260, 170, 26, '#27384c', '#9fd3ff', 4); T(c, '?', 560, 420, '#fff', 100); pill(c, '이름이 모두 달라요', 560, 560, '#9fd3ff', 40); return; }
  tile(c, 'H', 560, 400, 210, 150);
  if (s === 2) pill(c, '원소 기호', 560, 582, '#ffd60a', 44);
  if (s === 3) { pill(c, '한 글자면 끝!', 560, 582, '#7cf29a', 40); }
  if (s >= 4) {
    N.forEach(function (v, i) { var x = v[1] < 560 ? 330 : 770, y = v[2] < 400 ? 225 : 605, k = (t * .5 + i * .25) % 1; dot(c, x + ((v[1] < 560 ? 462 : 658) - x) * k, y + ((v[2] < 400 ? 320 : 475) - y) * k, 11, '#ffd60a'); seg(c, x, y, v[1] < 560 ? 462 : 658, v[2] < 400 ? 320 : 475, 'rgba(255,214,10,.4)', 4, [8, 10]); });
    pill(c, '어느 나라에서나 H', 560, 576, '#ff8a75', 44);
  }
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  function word(w, hi, x, y, col) { var u = 74, x0 = x - w.length * u / 2; w.split('').forEach(function (ch, i) { var on = hi.indexOf(i) >= 0; bx(c, x0 + i * u + 4, y - 52, u - 8, 100, 12, on ? col : '#24405f', on ? '#fff' : 'rgba(255,255,255,.3)', 3); T(c, ch, x0 + i * u + u / 2, y + 20, on ? '#10233b' : '#fff', 56); }); }
  if (s === 1) {
    pill(c, '탄소', 560, 100, '#ffd60a', 44); word('Carbon', [0], 560, 240, '#ffd60a');
    arrow(c, 560, 320, 560, 420, '#ffd60a', 9); tile(c, 'C', 560, 560, 220, 160);
    pill(c, ok(1) ? '첫 글자를 대문자로' : '첫 글자를 ?로', 560, 725, '#fff', 34);
    return;
  }
  if (s === 2 || s === 3) {
    [['염소', 'Chlorine', [0, 1], 'Cl', 200], ['규소', 'Silicon', [0, 1], 'Si', 480]].forEach(function (v) { pill(c, v[0], 115, v[4] + 14, '#fff', 34); word(v[1].slice(0, 8), v[2], 530, v[4], '#9fd3ff'); tile(c, v[3], 985, v[4], 170, 100); arrow(c, 840, v[4], 890, v[4], '#ffd60a', 8); });
    pill(c, s === 2 ? (ok(2) ? '둘째 글자는 소문자' : '둘째 글자는 ?') : '어느 글자를 쓸지는 세계의 약속', 560, 670, s === 2 ? '#9fd3ff' : '#7cf29a', 40);
    T(c, s === 2 ? 'C(탄소) · S(황)와 겹치지 않게' : 'Ca(칼슘)처럼 둘째 글자, Mg(마그네슘)처럼 셋째 글자', 560, 345, '#ffd08f', 30);
    return;
  }
  [['C', '씨', 190], ['Cl', '씨 엘', 560], ['Si', '에스 아이', 930]].forEach(function (v, i) { tile(c, v[0], v[2], 300, 260, 150); K.bubble(c, v[1], v[2], 540 + Math.sin(t * 2 + i * 2) * 8, 44); });
  pill(c, '알파벳을 하나씩 읽어요', 560, 690, '#ff8a75', 40);
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), names = ['황', '은', '구리', '금'], now = ['S', 'Ag', 'Cu', 'Au'], X = [300, 510, 720, 930];
  if (s <= 3) {
    names.forEach(function (n, i) { T(c, n, X[i], 80, '#fff', 40); });
    [['연금술사', 'a', 210, '#ffd60a'], ['돌턴', 'd', 420, '#9fd3ff'], ['지금', '', 630, '#7cf29a']].forEach(function (r, j) {
      var on = s === j + 1;
      bx(c, 20, r[2] - 95, 1080, 190, 22, on ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.04)', on ? r[3] : 'rgba(255,255,255,.18)', on ? 5 : 2);
      T(c, r[0], 112, r[2] + 13, s >= j + 1 ? r[3] : 'rgba(255,255,255,.35)', 34, 'center', 800, 170);
      if (s < j + 1) return;
      for (var i = 0; i < 4; i++) {
        if (j < 2) K.old(c, r[1], i, X[i], r[2], 56, on ? '#fff' : 'rgba(255,255,255,.55)');
        else T(c, ok(3) ? now[i] : '?', X[i], r[2] + 30, '#fff', 84);
      }
    });
    return;
  }
  [['철', 'Ferrum', 'Fe', 170], ['구리', 'Cuprum', 'Cu', 390], ['금', 'Aurum', 'Au', 610]].forEach(function (v) {
    pill(c, v[0], 130, v[3] + 14, '#fff', 40);
    T(c, v[1], 480, v[3] + 20, '#cfe0ff', 62); var w = c.measureText(v[1].slice(0, 2)).width, all = c.measureText(v[1]).width, x0 = 480 - all / 2;
    if (v[2] === 'Fe') seg(c, x0, v[3] + 42, x0 + w, v[3] + 42, '#ffd60a', 7);
    arrow(c, 660, v[3], 790, v[3], '#ffd60a', 9); tile(c, v[2], 920, v[3], 160, 92);
  });
  pill(c, ok(4) ? '라틴어 이름에서 딴 기호' : '? 이름에서 딴 기호', 560, 730, '#ff8a75', 38);
});

/* 표지: 알루미늄 포일과 여러 나라의 이름 말풍선 (기호는 그리지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#132a45'); g.addColorStop(1, '#070d18'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#3a2b20'; c.fillRect(0, 700, W, H - 700);
  K.foil(c, 1450, 480, 1.15, t);
  [['알루미늄', 1180, 230], ['アルミニウム', 1620, 150], ['鋁', 1760, 330], ['알…?', 1420, 340], ['알루…?', 1090, 420]].forEach(function (v, i) { K.bubble(c, v[0], v[1], v[2] + Math.sin(t * 1.2 + i * 1.9) * 14, 40); });
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); tile(c, 'H', 248, 150, 150, 100); [['수소', 80, 60], ['Hydrogen', 395, 60], ['水素', 80, 250], ['Wasserstoff', 390, 250]].forEach(function (v, i) { K.bubble(c, v[0], v[1], v[2] + Math.sin(t * 2 + i) * 6, i === 3 ? 17 : 21); }); },
  function (c, w, h, t) { endBg(c, w, h); var p = .5 + .5 * Math.sin(t * 2.4); tile(c, 'C', 130, 130, 140 + p * 12, 100); tile(c, 'Cl', 355, 130, 140 + (1 - p) * 12, 90); T(c, '대문자', 130, 262, '#ffd60a', 28); T(c, '대·소문자', 355, 262, '#9fd3ff', 28); },
  function (c, w, h, t) { endBg(c, w, h); [['Ferrum', 'Fe', 55], ['Cuprum', 'Cu', 150], ['Aurum', 'Au', 245]].forEach(function (v, i) { T(c, v[0], 120, v[2] + 14, '#cfe0ff', 40); arrow(c, 222, v[2], 318, v[2], '#ffd60a', 7); tile(c, v[1], 390, v[2], 78, 44); dot(c, 222 + ((t * .7 + i * .3) % 1) * 96, v[2], 8, '#fff'); }); }
];
}catch(e){console.error(e)}
runScenes();

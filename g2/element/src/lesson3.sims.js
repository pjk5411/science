/* 물질의 구성 3차시 「물질을 기호로 나타내기」 · 장면 그림과 실험 연결
   실험: el3-core.js 의 EL3.createBuild · createWrite. 원자 그림은 EL1.
   과학 약속: 표지·도입 화면에는 식(답)을 그리지 않는다. 같은 알갱이의 원자는 맞닿게, 구리·염화 나트륨은 끝없이 이어진 배열의 일부로 그린다.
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
bindLab('sc-build','#buCv','#buLog','#buRe',function(){return EL3.createBuild()});
bindLab('sc-write3','#wrCv','#wrLog','#wrRe',function(){return EL3.createWrite()});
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


var E = EL1, K = EL3, T = E.T, bx = E.box;
function plate(c, f, x, y, w, h, px, hl) { bx(c, x - w / 2, y - h / 2, w, h, 22, '#17283c', hl || 'rgba(255,255,255,.35)', hl ? 5 : 2); K.form(c, f, x, y + px * .32, px, '#fff'); }

concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st), b = Math.sin(t * 1.6) * 6;
  pill(c, '물 알갱이 하나', 560, 90, '#ffd60a', 40);
  K.mol(c, 'H2O', 560, 270 + b, 92);
  if (s === 2) { bx(c, 70, 440, 980, 190, 26, '#f4f7fb'); T(c, '「수소 원자 두 개와 산소 원자 한 개가', 560, 520, '#10233b', 42, 'center', 800, 930); T(c, '붙어 있는 알갱이」', 560, 590, '#10233b', 42); }
  if (s === 3) { [['H2O', 190], ['CO2', 560], ['CH4', 930]].forEach(function (v, i) { K.mol(c, v[0], v[1], 540 + Math.sin(t * 1.5 + i) * 8, 48); }); pill(c, '물질이 많아지면?', 560, 700, '#9fd3ff', 40); }
  if (s >= 4) { bx(c, 260, 450, 600, 200, 26, 'rgba(255,255,255,.07)', '#ffd60a', 4); T(c, '짧게 쓰려면?', 560, 575, '#ffd60a', 66); }
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s <= 2) {
    pill(c, '물', 280, 110, '#9fd3ff', 42); K.mol(c, 'H2O', 280, 330, 100);
    arrow(c, 520, 330, 640, 330, '#ffd60a', 10);
    if (s === 1) { T(c, '수소 원자 2개', 870, 290, '#fff', 44); T(c, '산소 원자 1개', 870, 390, '#fff', 44); pill(c, '말로 쓰면 길어요', 560, 640, '#ffd60a', 42); }
    else { plate(c, 'H2O', 870, 330, 360, 220, 150, '#ffd60a'); T(c, '원소 기호 + 숫자', 870, 500, '#cfe0ff', 36); pill(c, ok(1) ? '화학식' : '이런 식의 이름은?', 560, 660, '#ffd60a', 46); }
    return;
  }
  [['산소 기체', 'O2', 210], ['물', 'H2O', 450], ['이산화 탄소', 'CO2', 640]].forEach(function (v, i) {
    var y = 150 + i * 220; T(c, v[0], 150, y + 14, '#fff', 36, 'center', 800, 260); K.mol(c, v[1], 470, y, 56); arrow(c, 660, y, 760, y, '#ffd60a', 8);
    plate(c, v[1], 930, y, 250, 150, 88, s >= 4 ? '#7cf29a' : null);
  });
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  if (s <= 3) {
    pill(c, '이산화 탄소', 560, 90, '#9fd3ff', 40); K.mol(c, 'CO2', 560, 230, 70);
    bx(c, 300, 370, 520, 300, 30, '#17283c', 'rgba(255,255,255,.3)', 2);
    T(c, 'C', 470, 590, '#fff', 220); T(c, 'O', 650, 590, '#fff', 220);
    if (s === 1) { ring(c, t, 470, 515, 110); ring(c, t, 650, 515, 110); pill(c, '원자의 종류 → 원소 기호', 560, 730, '#ffd60a', 36); }
    else {
      T(c, '2', 765, 640, s === 2 ? '#ffd60a' : '#fff', 110);
      if (s === 2) { ring(c, t, 765, 600, 70); pill(c, ok(2) ? '원자의 수 → 오른쪽 아래에 작게' : '원자의 수 → 어디에?', 560, 730, '#ffd60a', 36); }
      else { ring(c, t, 540, 610, 46); pill(c, ok(3) ? 'C 뒤의 숫자 1은 생략' : 'C는 원자 1개 · 숫자는?', 560, 730, '#7cf29a', 36); }
    }
    return;
  }
  [['CO2', 'O2C', 210], ['H2O', 'OH2', 470]].forEach(function (v) {
    plate(c, v[0], 330, v[2], 320, 190, 120, '#7cf29a'); T(c, '○', 560, v[2] + 30, '#7cf29a', 80);
    plate(c, v[1], 800, v[2], 320, 190, 120, '#ff6b6b'); T(c, '✗', 1030, v[2] + 30, '#ff8a75', 80);
  });
  pill(c, '기호를 쓰는 순서도 약속', 560, 680, '#ff8a75', 42);
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  if (s <= 3) {
    plate(c, 'CH4', 300, 250, 420, 280, 170, '#ffd60a'); K.mol(c, 'CH4', 820, 250, 90);
    pill(c, '메테인', 820, 460, '#9fd3ff', 38);
    var rows = [['원소의 종류', '탄소(C) · 수소(H)'], ['원자의 수', 'C 1개 · H 4개 · 모두 5개'], ['원소일까 화합물일까', '두 종류 → 화합물']];
    for (var i = 0; i < s; i++) { var y = 500 + i * 82; bx(c, 60, y, 1000, 70, 16, i === s - 1 ? 'rgba(255,214,10,.18)' : 'rgba(255,255,255,.06)', i === s - 1 ? '#ffd60a' : 'rgba(255,255,255,.2)', 3); T(c, rows[i][0], 260, y + 47, '#9fd3ff', 32, 'center', 800, 380); T(c, rows[i][1], 740, y + 47, '#fff', 32, 'center', 800, 580); }
    return;
  }
  [['산소', 'O2', 250, '#9fd3ff'], ['오존', 'O3', 800, '#ffd08f']].forEach(function (v) { pill(c, v[0], v[2], 110, v[3], 44); K.mol(c, v[1], v[2], 300, 90); plate(c, v[1], v[2], 530, 300, 180, 120, v[3]); });
  T(c, '≠', 530, 560, '#ff8a75', 130); pill(c, '숫자가 다르면 다른 물질', 560, 720, '#ff8a75', 40);
});
concept('sc-c4', '#c4Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), i, j;
  function cu(cx0, cy0, u) { for (var j = 0; j < 4; j++) for (var i = 0; i < 5; i++) E.atom(c, 'Cu', cx0 + (i - 2 + (j % 2) * .5 - .25) * u * 1.98, cy0 + (j - 1.5) * u * 1.72, u); }
  function salt(cx0, cy0, u, one) { for (var j = 0; j < 4; j++) for (var i = 0; i < 6; i++) E.atom(c, (i + j) % 2 ? 'Na' : 'Cl', cx0 + (i - 2.5) * u * 2.15, cy0 + (j - 1.5) * u * 2.15, u); }
  if (s === 1) { pill(c, '구리', 560, 90, '#ffd08f', 44); cu(360, 370, 52); arrow(c, 660, 370, 760, 370, '#ffd60a', 9); plate(c, 'Cu', 920, 370, 250, 200, 130, '#ffd60a'); pill(c, '끝없이 이어진 배열의 일부', 360, 650, '#fff', 34); return; }
  pill(c, '염화 나트륨', 560, 90, '#9fd3ff', 44); salt(360, 370, 47);
  pill(c, '끝없이 이어진 배열의 일부', 360, 650, '#fff', 34);
  if (s === 2) { T(c, '나 나트륨', 890, 330, '#e8d2ff', 40); T(c, '염 염소', 890, 420, '#d3ffcf', 40); }
  else {
    E.atom(c, 'Na', 800, 250, 45); T(c, ':', 890, 272, '#fff', 70); E.atom(c, 'Cl', 985, 250, 45);
    T(c, '1 : 1', 890, 370, '#ffd60a', 66);
    plate(c, 'NaCl', 890, 520, 340, 180, 105, '#ffd60a');
    if (s >= 4) pill(c, '「두 개짜리 알갱이」가 아니에요', 560, 730, '#ff8a75', 38);
    else pill(c, ok(4) ? '가장 간단한 개수비' : '가장 간단한 ?', 890, 710, '#7cf29a', 34);
  }
});

/* 표지: 여러 물질의 입자 모형 (식과 글자는 그리지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#132a45'); g.addColorStop(1, '#070d18'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [['H2O', 1180, 220, 54], ['CO2', 1600, 190, 52], ['O2', 1420, 400, 56], ['CH4', 1730, 450, 52], ['NH3', 1200, 570, 52], ['H2', 1530, 620, 52], ['O3', 1010, 650, 40], ['SO2', 760, 650, 38], ['H2O2', 430, 640, 38]].forEach(function (v, i) {
    glow(c, v[1], v[2], v[3] * 2.6, 'rgba(120,180,255,.18)');
    K.mol(c, v[0], v[1] + Math.cos(t * .5 + i * 1.3) * 16, v[2] + Math.sin(t * .7 + i * 1.9) * 18, v[3], true);
  });
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); K.mol(c, 'H2O', 130, 140 + Math.sin(t * 2) * 8, 52); arrow(c, 250, 140, 300, 140, '#ffd60a', 7); K.form(c, 'H2O', 400, 175, 90, '#fff'); T(c, '기호 + 숫자', 248, 270, '#ffd60a', 30); },
  function (c, w, h, t) { endBg(c, w, h); K.form(c, 'CO2', 248, 165, 140, '#fff'); ring(c, t, 341, 162, 48); T(c, '오른쪽 아래 · 1은 생략', 248, 265, '#9fd3ff', 30, 'center', 800, 470); },
  function (c, w, h, t) { endBg(c, w, h); K.mol(c, 'O2', 130, 90 + Math.sin(t * 2) * 6, 40); K.form(c, 'O2', 130, 220, 76, '#fff'); K.mol(c, 'O3', 366, 90 - Math.sin(t * 2) * 6, 40); K.form(c, 'O3', 366, 220, 76, '#fff'); T(c, '≠', 248, 210, '#ff8a75', 70); T(c, '숫자가 다르면 다른 물질', 248, 280, '#ffd60a', 28, 'center', 800, 470); }
];
}catch(e){console.error(e)}
runScenes();

/* ===================== 기체 5차시 : 오줌싸개 인형의 비밀 ===================== */
(function(){var C=window.DollCore;
/* 표지 : 머리에 뜨거운 물 → 물줄기 (현상만 보여 줌) */
var cd=C.make();
animScene('sc-cover',function(ms){var t=ms/1000,s=C.svg(cd,170,420,1.3,{}),sx=170+C.HOLE.x*1.3+2,sy=420+C.HOLE.y*1.3;
  s+='<path d="M232 65Q180 70 172 124" stroke="#ff9f7a" stroke-width="11" fill="none" stroke-linecap="round"/>'+C.kettle(290,50,true);
  s+=C.jet(sx,sy,448,240+14*Math.sin(t*5),t);$('#cvSvg').innerHTML=s});
/* 예상하기 : 결과(방울·물줄기)는 그리지 않음 */
var p1=C.make(),p2=C.make(),p3=C.make();
animScene('sc-pred',function(){var s='';
  s+=C.tub(150,170,330,240,true,false)+C.svg(p1,140,322,.85,{})+C.tub(150,170,330,240,true,true)+TX(150,380,'A · 뜨거운 물','#d93025',30);
  s+=C.tub(450,170,330,240,false,false)+C.svg(p2,440,322,.85,{})+C.tub(450,170,330,240,false,true)+TX(450,380,'B · 이어서 찬물','#1a73e8',30);
  s+='<rect x="690" y="322" width="150" height="14" rx="4" fill="#b9a58c"/>'+C.svg(p3,750,322,.85,{})+'<path d="M768 103Q752 106 750 128" stroke="#ff9f7a" stroke-width="9" fill="none" stroke-linecap="round"/>'+C.kettle(826,88,true)+TX(750,380,'C · 머리에 뜨거운 물','#d93025',30);
  s+='<path d="M280 250h30M580 250h30" stroke="#8a6f56" stroke-width="6" stroke-linecap="round"/><path d="M322 250l-16 -10v20zM622 250l-16 -10v20z" fill="#8a6f56"/>';
  s+=TX(450,470,'인형은 속이 비어 있고, 작은 구멍이 하나 있어요','#3b2b1f',30)+TX(450,520,'처음에는 속에 공기만 들어 있어요','#6e6e73',26);
  $('#pdSvg').innerHTML=s});
/* 개념 : 속을 들여다본 세 장면 (단계마다 하나씩 열림) */
(function(){var D,t0=0,last=0;function init(){D=[C.make(),C.make(),C.make()];D[1].n=C.ROOM/C.HOT;D[1].T=C.HOT;D[2].n=C.ROOM/C.HOT;D[2].T=C.COLD;D[2].w=1-D[2].n*C.COLD/C.ROOM;t0=0;last=0}
  init();
  animScene('sc-why',function(ms){if(!t0)t0=ms;var dt=Math.min(.05,last?(ms-last)/1000:.016);last=ms;var t=(ms-t0)/1000,ph=t%6,st=window.LESSON?LESSON.step:3,s='';
    if(ph<dt){var k=[C.make()];D[0]=k[0];D[1]=C.make();D[1].n=C.ROOM/C.HOT;D[1].T=C.HOT;D[2]=C.make();D[2].n=C.ROOM/C.HOT;D[2].T=C.COLD;D[2].w=1-D[2].n*C.COLD/C.ROOM}
    var r0=C.step(D[0],dt,{Tt:C.HOT,tau:1.5,sub:true});C.step(D[1],dt,{Tt:C.COLD,tau:1.5,sub:true});var rc=C.reach(D[2],363);C.step(D[2],dt,{Tt:363,tau:2,sub:false});
    [0,1,2].forEach(function(i){var x=270+i*570,on=st>=i+1;
      if(i<2){s+=C.tub(x,170,420,300,i===0,false)}
      if(on){s+=C.svg(D[i],x,400,1.1,{cut:true,pc:i===1?'#2f9be0':'#ff7a45'})}else{s+=C.svg(C.make(),x,400,1.1,{})}
      if(i<2){s+=C.tub(x,170,420,300,i===0,true)}else{s+='<rect x="'+(x-90)+'" y="400" width="180" height="14" rx="4" fill="#b9a58c"/><path d="M'+(x+92)+' 98Q'+(x+6)+' 102 '+x+' 148" stroke="#ff9f7a" stroke-width="10" fill="none" stroke-linecap="round"/>'+C.kettle(x+150,84,true)}
      if(on&&i===0&&r0.outA>1e-4)for(var j=0;j<4;j++){var u=(t*1.4+j/4)%1;s+='<circle cx="'+(x+104+8*Math.sin(u*9+j))+'" cy="'+(345-u*165)+'" r="'+(6+j)+'" fill="#fff" stroke="#6aa9d8" stroke-width="2"/>'}
      if(on&&i===1&&D[1].w<.2)s+=EA(x+170,345,x+112,345,'#1a73e8',7)+TX(x+180,320,'물','#1a73e8',24);
      if(on&&i===2&&rc>.05)s+=C.jet(x+C.HOLE.x*1.1+2,400+C.HOLE.y*1.1,430,rc*62,t)});
    s+=TX(840,36,'속을 들여다본 모형 · 점 = 공기 입자(크기·개수 과장) · 시간 빠르게','#6e6e73',22);
    $('#whSvg').innerHTML=s},init);
})();
tvSim('sc-doll','sim-doll','tsDoll','인형에서 물줄기가 힘차게 나오게 만들어요');
tvSim('sc-straw','sim-straw','tsStraw','서로 다른 온도 4곳에서 방울의 눈금을 기록해요');
tvSim('sc-kelvin','sim-kelvin','tsKelvin','점 3개를 찍고, 예상한 뒤 선을 늘여 봐요');
tvSim('sc-collide','sim-collide','tsCollide','예상한 뒤, 처음과 데운 뒤를 재어 비교해요');
/* 결과 정리 : 같은 빨대 세 개 */
(function(){var s='';[[190,5,'얼음물 쪽 5 °C','#1a73e8'],[450,25,'실온 25 °C','#5f6368'],[710,50,'따뜻한 물 50 °C','#d93025']].forEach(function(c){var n=35.5*(c[1]+273)/298,y=480-(n-30)*34;
  s+='<rect x="'+(c[0]-35)+'" y="80" width="70" height="420" rx="8" fill="#fff" stroke="#6b7680" stroke-width="3"/><rect x="'+(c[0]-35)+'" y="492" width="70" height="18" fill="#d93025"/><rect x="'+(c[0]-32)+'" y="'+y+'" width="64" height="9" fill="#bde4f7" opacity="0"/><rect x="'+(c[0]-32)+'" y="'+(y-26)+'" width="64" height="26" rx="10" fill="#1e8e3e"/><rect x="'+(c[0]-32)+'" y="'+y+'" width="64" height="'+(492-y)+'" fill="'+c[3]+'" opacity=".16"/>'+TX(c[0],558,c[2],c[3],28)+TX(c[0]+48,y-6,n.toFixed(1)+'칸',c[3],26,'start')});
  s+=TX(450,45,'방울(초록) 아래가 갇힌 공기 · 눈금 차이를 크게 과장했어요','#6e6e73',24)+TX(450,596,'빨간 부분 = 막은 끝','#6e6e73',22);
  $('#srSvg').innerHTML=s})();
/* 정리 카드 : 세 단계 */
function card(mode){var d,last=0,cyc=-1;return function(t){var c=Math.floor(t/5);if(c!==cyc||!d){cyc=c;d=C.make();if(mode){d.n=C.ROOM/C.HOT;d.T=mode===1?C.HOT:C.COLD;if(mode===2)d.w=1-d.n*C.COLD/C.ROOM}}
  var dt=Math.min(.05,Math.max(0,t-last));last=t;var rc=mode===2?C.reach(d,363):0;C.step(d,dt,mode===0?{Tt:C.HOT,tau:1.4,sub:true}:mode===1?{Tt:C.COLD,tau:1.4,sub:true}:{Tt:363,tau:1.8,sub:false});
  var s='<rect width="460" height="250" fill="#f7f3ec"/>';if(mode<2)s+=C.tub(160,80,240,220,mode===0,false);s+=C.svg(d,150,238,.72,{cut:true,pc:mode===1?'#2f9be0':'#ff7a45'});if(mode<2)s+=C.tub(160,80,240,220,mode===0,true);
  if(mode===0&&d.T<C.HOT-3)for(var j=0;j<3;j++){var u=(t*1.4+j/3)%1;s+='<circle cx="'+(230+5*Math.sin(u*9+j))+'" cy="'+(192-u*100)+'" r="'+(5+j)+'" fill="#fff" stroke="#6aa9d8" stroke-width="2"/>'}
  if(mode===1&&d.T>C.COLD+3)s+=EA(300,192,238,192,'#1a73e8',6);
  if(mode===2){s+=C.kettle(262,34,true)+'<path d="M204 48Q155 52 150 72" stroke="#ff9f7a" stroke-width="7" fill="none" stroke-linecap="round"/>'+C.jet(217,202,240,rc*70,t)}
  return s+ET(446,30,['공기 ↑','공기 ↓','공기 ↑'][mode],mode===1?'#1a73e8':'#d93025',24,'end')}}
endScene([card(0),card(1),card(2)]);
})();

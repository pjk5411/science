/* 2장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
function tPass(i){return TR[(i*5+11)%400]<.5}
var TIPFX={
/* 2 · 색안경은 돌려도 같고, 편광 선글라스는 돌리면 밝기가 변한다 */
'sc-q2':function(c,t){tBG(c);var ang=(t*45)%180,v=tcos(ang);
  c.fillStyle='#e8e8ee';c.beginPath();c.roundRect(10,10,150,50,8);c.fill();
  c.fillStyle='rgba(60,60,70,.62)';c.beginPath();c.arc(45,35,23,0,TAU);c.fill();
  c.fillStyle='rgba(20,30,60,'+(.15+.8*(1-v))+')';c.beginPath();c.arc(125,35,23,0,TAU);c.fill();
  tseg(c,125,35,ang,18,'#FFD60A',3);
  tl(c,'색안경',14,82,'#f5f5f7');tl(c,'편광',104,82,'#FFD60A')},
/* 3 · 줄은 어느 방향으로든 흔들 수 있다(줄 끝에서 마주 본 모습) */
'sc-q3':function(c,t){tBG(c);var d=[0,90,45,135][Math.floor(t/2.2)%4],o=Math.sin(t*7)*26;
  tseg(c,85,44,d,32,'#48484a',2);var a=d*Math.PI/180;dot(c,85+Math.sin(a)*o,44-Math.cos(a)*o,6.5,'#64D2FF');
  tl(c,'마주 본 모습',44,84,'#8e8e93')},
/* 4 · 전등 빛: 여러 방향으로 흔들리는 빛이 섞여 있다 */
'sc-q4':function(c,t){tBG(c);var N=9;for(var k=0;k<N;k++){var d=k*20+TR[k]*10,x=22+(k%5)*32,y=k<5?28:62,o=Math.sin(t*6+k*1.7)*9,a=d*Math.PI/180;tseg(c,x,y,d,12,'#48484a',2);dot(c,x+Math.sin(a)*o,y-Math.cos(a)*o,4.2,'#64D2FF')}},
/* 5 · 편광판: 한 방향 흔들림만 남긴다 */
'sc-q5':function(c,t){tBG(c);
  c.fillStyle='#8e8e93';for(var y=8;y<84;y+=11)c.fillRect(84,y,8,6);
  var ds=[10,60,120,35];
  for(var k=0;k<4;k++){var x=((t*34+k*42)%168),d=ds[k];
    if(x<80){c.globalAlpha=.95;tseg(c,x,46+(k-1.5)*16,d,9,'#64D2FF',3)}
    else if(x>96){c.globalAlpha=1;tseg(c,x,46+(k-1.5)*16,0,9*Math.abs(Math.cos(d*Math.PI/180))+3,'#FFD60A',3)}}
  c.globalAlpha=1;tl(c,'편광판',66,86,'#8e8e93')},
/* 6 · 두 판 방향이 직각이면 못 지나간다 */
'sc-q6':function(c,t){tBG(c);var ang=(t*30)%180,v=tcos(ang);
  tpl(c,28,40,0,17);tpl(c,80,40,ang,17);
  c.strokeStyle='#64D2FF';c.lineWidth=3;c.beginPath();c.moveTo(4,40);c.lineTo(11,40);c.moveTo(46,40);c.lineTo(61,40);c.stroke();c.globalAlpha=Math.max(.1,v);c.beginPath();c.moveTo(99,40);c.lineTo(112,40);c.stroke();c.globalAlpha=1;
  tbar(c,122,10,36,64,0,'#64D2FF');box(c,122,74-64*v,36,Math.max(3,64*v),'#64D2FF',5);tl(c,'밝기',124,88,'#8e8e93')},
/* 선글라스 · 돌렸을 때 화면이 어두워지면 편광 */
'sc-qs':function(c,t){tBG(c);var ang=(t*30)%180,v=tcos(ang);
  c.fillStyle='rgb('+Math.round(30+200*v)+','+Math.round(30+200*v)+','+Math.round(40+205*v)+')';c.beginPath();c.roundRect(96,14,60,52,6);c.fill();tl(c,'화면',108,84,'#8e8e93');
  tpl(c,45,40,ang,22);tl(c,'선글라스',8,84,'#FFD60A')},
/* 7 · 각도가 커질수록 부드럽게 어두워진다 */
'sc-q7':function(c,t){tBG(c);var d=(1-Math.cos((t%8)/8*TAU))/2*90,x0=14,w=146;
  c.strokeStyle='#48484a';c.lineWidth=1.5;c.beginPath();c.moveTo(x0,80);c.lineTo(x0+w,80);c.stroke();
  c.strokeStyle='#64D2FF';c.lineWidth=3;c.beginPath();for(var a=0;a<=90;a+=3){var x=x0+a/90*w,y=80-tcos(a)*52;a?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  dot(c,x0+d/90*w,80-tcos(d)*52,5.5,'#FFD60A');tl(c,Math.round(d)+'° '+Math.round(tcos(d)*100)+'%',x0+60,16,'#FFD60A')},
/* 8 · 광자 하나는 쪼개지지 않는다: 통과 아니면 막힘 */
'sc-q8':function(c,t){tBG(c);c.fillStyle='#8e8e93';for(var y=8;y<84;y+=11)c.fillRect(84,y,8,6);
  var P=1.4,k=Math.floor(t/P),p=(t%P)/P,pass=tPass(k),x=10+p*150,y=46;
  if(!pass&&x>78){x=78;c.globalAlpha=Math.max(0,1-(p-.45)*4)}
  dot(c,x,y,6,'#FFD60A');c.globalAlpha=1;tl(c,pass?'통과':'막힘',112,20,pass?'#30D158':'#FF453A')},
/* 9 · 많이 모으면 통과 비율이 일정한 값에 가까워진다 */
'sc-q9':function(c,t){tBG(c);var N=Math.min(120,Math.floor(((t%9)*16)+1)),x0=12,w=146,pass=0;
  c.strokeStyle='#48484a';c.lineWidth=1.5;c.setLineDash([4,4]);c.beginPath();c.moveTo(x0,46);c.lineTo(x0+w,46);c.stroke();c.setLineDash([]);
  c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();
  for(var i=1;i<=N;i++){if(tPass(i))pass++;var x=x0+i/120*w,y=82-(pass/i)*72;i>1?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  tl(c,N+'개 · 통과 '+Math.round(pass/N*100)+'%',14,18,'#f5f5f7')},
/* 10 · 직각인 두 판 사이에 45° 판을 끼우면 빛이 나온다 */
'sc-q10':function(c,t){tBG(c);var mid=(t%6)<3;
  tpl(c,34,42,0,14);if(mid)tpl(c,82,42,45,14);else{c.setLineDash([3,4]);tpl(c,82,42,45,14,'#48484a');c.setLineDash([])}tpl(c,130,42,90,14);
  c.lineWidth=4;c.strokeStyle='#64D2FF';c.beginPath();c.moveTo(4,42);c.lineTo(20,42);c.stroke();
  c.globalAlpha=1;c.beginPath();c.moveTo(48,42);c.lineTo(66,42);c.stroke();
  if(mid){c.globalAlpha=.5;c.beginPath();c.moveTo(96,42);c.lineTo(115,42);c.stroke();c.globalAlpha=.25;c.beginPath();c.moveTo(144,42);c.lineTo(166,42);c.stroke()}
  c.globalAlpha=1;tl(c,mid?'가운데 판 있음':'가운데 판 없음 · 깜깜',10,84,mid?'#30D158':'#FF453A')}
};

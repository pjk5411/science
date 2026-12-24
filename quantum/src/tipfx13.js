/* 4장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
function tPass(i){return TR[(i*5+11)%400]<.5}
var TIPFX={
/* 상자 속 공: 열기 전부터 정해져 있다 */
'sc-qp':function(c,t){tBG(c);var P=4,op=(t%P)>2,f=Math.floor(t/P)%2;
  [[44,0],[126,1]].forEach(function(b){var x=b[0],k=f?1-b[1]:b[1];box(c,x-24,36,48,34,'#2c3648',6);box(c,x-27,28-(op?10:0),54,10,'#3d4a63',3);
    if(op){dot(c,x,52,12,k?'#2997ff':'#ff453a')}else tl(c,'?',x-5,60,'#8e8e93')});
  tl(c,op?'정해져 있었어요':'열기 전',40,84,'#d2d9e4')},
/* 한쪽만 재면 반반 */
'sc-qx':function(c,t){tBG(c);var n=Math.min(100,Math.floor((t%9)*14)+1),k=0;for(var i=1;i<=n;i++)if(tPass(i))k++;
  dot(c,24,38,6,'#FFD60A');tpl(c,70,38,0,15);tbar(c,100,30,60,16,k/n,'#30D158');tl(c,'통과 '+k+'/'+n,10,82,'#f5f5f7')},
/* 같은 각도: 각자는 반반, 두 쪽은 늘 같다 */
'sc-qs':function(c,t){tBG(c);var k=Math.floor((t%6)/.6);tl(c,'A',6,34,'#64D2FF');tl(c,'B',6,72,'#64D2FF');
  for(var i=0;i<8;i++){var v=tPass(i),on=i<k;box(c,22+i*18,22,15,15,on?(v?'#1d4a2a':'#4a2222'):'#111a26',3);box(c,22+i*18,60,15,15,on?(v?'#1d4a2a':'#4a2222'):'#111a26',3)}
  tl(c,'결과가 늘 같아요',22,88,'#30D158')},
/* A 판을 돌려도 B 쪽은 그대로 반반 */
'sc-qu':function(c,t){tBG(c);var d=(t*40)%180;tpl(c,34,40,d,17);tl(c,'A 돌림',12,80,'#64D2FF');
  var n=Math.min(100,Math.floor((t%9)*14)+1),k=0;for(var i=1;i<=n;i++)if(tPass(i+7))k++;
  tbar(c,84,30,76,16,k/n,'#30D158');c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(122,24);c.lineTo(122,52);c.stroke();tl(c,'B 늘 반반',90,80,'#d2d9e4')},
/* 각도 차가 클수록 다른 결과가 늘어난다 */
'sc-qd':function(c,t){tBG(c);var a=(t*18)%90,x0=14,w=140;c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();
  for(var d=0;d<=90;d+=3){var x=x0+w*d/90,y=80-60*Math.pow(Math.sin(d*Math.PI/180),2);d?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  dot(c,x0+w*a/90,80-60*Math.pow(Math.sin(a*Math.PI/180),2),5,'#30D158');tl(c,'다른 비율',12,16,'#d2d9e4');tl(c,'각도 차 →',100,88,'#64D2FF')},
/* 몰래 답안 모형: 같은 각도에서만 양자 예측과 같다 */
'sc-qh':function(c,t){tBG(c);var a=(t*18)%90,x0=14,w=140;
  c.strokeStyle='#FF9F0A';c.lineWidth=3;c.beginPath();c.moveTo(x0,80);c.lineTo(x0+w,20);c.stroke();
  c.strokeStyle='#FFD60A';c.beginPath();for(var d=0;d<=90;d+=3){var x=x0+w*d/90,y=80-60*Math.pow(Math.sin(d*Math.PI/180),2);d?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  dot(c,x0+w*a/90,80-60*a/90,4,'#FF9F0A');tl(c,'몰래 답안',12,16,'#FF9F0A');tl(c,'양자 예측',92,50,'#FFD60A')},
'sc-qo':function(c,t){tBG(c);var p=3*Math.sin(t*3);dot(c,28,32,9+p*.3,'#ff453a');dot(c,60,32,9-p*.3,'#64D2FF');tl(c,'양말 쌍',16,60,'#d2d9e4');tl(c,'=?',78,38,'#FFD60A');dot(c,112,32,9+p*.3,'#FFD60A');dot(c,144,32,9-p*.3,'#FFD60A');tl(c,'광자 쌍',100,60,'#d2d9e4');tl(c,'아직 구별 안 돼요',12,82,'#FFD60A')},
'sc-qc':function(c,t){tBG(c);var x0=14,w=142,yt=12,h=54;c.strokeStyle='#3a4252';c.lineWidth=1.5;c.beginPath();c.moveTo(x0,yt);c.lineTo(x0,yt+h);c.lineTo(x0+w,yt+h);c.stroke();c.strokeStyle='#FF9F0A';c.lineWidth=2.5;c.beginPath();c.moveTo(x0,yt);c.lineTo(x0+w,yt+h);c.stroke();c.strokeStyle='#30D158';c.beginPath();for(var u=0;u<=1.001;u+=.04){var x=x0+w*u,y=yt+h*Math.pow(Math.sin(u*Math.PI/2),2);u?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();var q=(t%4)/4;dot(c,x0+w*q,yt+h*q,4,'#FF9F0A');dot(c,x0+w*q,yt+h*Math.pow(Math.sin(q*Math.PI/2),2),4,'#30D158');tl(c,'벌리면 갈라져요',12,86,'#d2d9e4')}
};

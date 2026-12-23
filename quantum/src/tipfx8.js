/* 8장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
var TIPFX={
'sc-qa':function(c,t){tBG(c);var u=(t%4)/4,x=14+142*u;tpl(c,22,34,0,13,'#64D2FF');tpl(c,85,34,45,13,'#FF9F0A');tpl(c,148,34,90,13,'#64D2FF');tseg(c,x,34,x<85?0:45,8,'#FFD60A',3);tl(c,'재면 방향이 바뀌어요',12,82,'#d2d9e4')},
'sc-qb':function(c,t){tBG(c);var v=[0,.25,.42,.66],k=Math.min(4,Math.floor((t%6)/1.2));for(var i=0;i<4;i++){var h=i<k?40*v[i]/.66:0;box(c,16+i*38,68-Math.max(2,h),26,Math.max(2,h),i<k?'#30D158':'#2c2c2e',3);tl(c,['1','2','3','6'][i],29+i*38,86,'#d2d9e4','center')}tl(c,'나눌수록 더 지나가요',12,17,'#d2d9e4')},
'sc-qc':function(c,t){tBG(c);var V=Math.max(.08,1-(t%6)/4);for(var x=14;x<156;x+=2){var I=.5+.5*V*Math.cos(TAU*(x-14)/28);c.fillStyle='rgba(255,214,10,'+(I*.95).toFixed(2)+')';c.fillRect(x,18,2,34)}tl(c,'흔적이 남으면 흐려져요',12,74,'#d2d9e4')},
'sc-qd':function(c,t){tBG(c);var p=Math.min(1,(t%5)/3.2);c.strokeStyle='#3a4252';c.lineWidth=1.5;c.beginPath();c.moveTo(14,12);c.lineTo(14,64);c.lineTo(156,64);c.stroke();[[.6,'#30D158'],[12,'#FF453a']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=2.5;c.beginPath();for(var u=0;u<=p+.001;u+=.02){var x=14+142*u,y=64-52*Math.pow(2,-u*q[0]);u?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()});tl(c,'광자',120,24,'#30D158');tl(c,'공',60,54,'#FF453a');tl(c,'큰 물체는 빨리 흐려져요',12,86,'#d2d9e4')}
};

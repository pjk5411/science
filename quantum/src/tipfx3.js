/* 3장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
function tPass(i){return TR[(i*5+11)%400]<.5}
var TIPFX={
/* 북동쪽은 하나의 방향: 북·동 몫으로 나눠 볼 수 있다 */
'sc-qw':function(c,t){tBG(c);var x0=36,y0=74,L=50,m=(t%4)/4,p=Math.min(1,m*1.6);
  c.setLineDash([4,4]);c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y0-L);c.lineTo(x0+L,y0-L);c.moveTo(x0,y0);c.lineTo(x0+L,y0);c.stroke();c.setLineDash([]);
  tarr(c,x0+L/2*p,y0-L/2*p,45,L*.7*p+1,'#64D2FF',4);tl(c,'북',x0-26,y0-L+6,'#FF9F0A');tl(c,'동',x0+L+4,y0+5,'#FF9F0A');tl(c,'북동',x0+L-14,y0-L-6,'#64D2FF')},
/* 45° 광자를 세로 판에: 하나는 통과 아니면 막힘, 많이 모으면 절반 */
'sc-qa':function(c,t){tBG(c);var n=Math.min(100,Math.floor((t%9)*14)+1),pass=0;for(var i=1;i<=n;i++)if(tPass(i))pass++;
  tarr(c,24,40,45,14,'#64D2FF',3);tpl(c,72,40,0,15);c.strokeStyle='#64D2FF';c.lineWidth=3;c.beginPath();c.moveTo(38,40);c.lineTo(55,40);c.stroke();
  tbar(c,100,16,56,16,pass/n,'#30D158');c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(128,12);c.lineTo(128,36);c.stroke();
  tl(c,'통과 '+pass+'/'+n,10,84,'#f5f5f7')},
/* 섞은 상자도 세로 판에는 절반: 이 판으로는 구별 안 됨 */
'sc-qm':function(c,t){tBG(c);var n=Math.min(100,Math.floor((t%9)*14)+1),a=0,b=0;for(var i=1;i<=n;i++){if(tPass(i))a++;if(tPass(i+53))b++}
  tl(c,'45° 광자',10,22,'#64D2FF');tbar(c,10,28,150,12,a/n,'#64D2FF');tl(c,'섞은 것',10,62,'#FF9F0A');tbar(c,10,68,150,12,b/n,'#FF9F0A');
  c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(85,24);c.lineTo(85,84);c.stroke()},
/* 판 돌리기: 45° 광자는 변하고, 섞은 것은 늘 절반 */
'sc-qt':function(c,t){tBG(c);var d=(t*25)%180,x0=12,w=146;
  c.strokeStyle='#FF9F0A';c.lineWidth=3;c.beginPath();c.moveTo(x0,46);c.lineTo(x0+w,46);c.stroke();
  c.strokeStyle='#64D2FF';c.lineWidth=3;c.beginPath();for(var a=0;a<=180;a+=4){var x=x0+a/180*w,y=82-tcos(a-45)*72;a?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  dot(c,x0+d/180*w,82-tcos(d-45)*72,5,'#64D2FF');dot(c,x0+d/180*w,46,5,'#FF9F0A');tl(c,'45° 광자',12,16,'#64D2FF');tl(c,'섞은 것',100,40,'#FF9F0A')},
/* 중첩: 세로·가로 몫을 함께 가진 하나의 상태, 재는 방법에 따라 결과가 다르다 */
'sc-qn':function(c,t){tBG(c);var P=6,al=(t%P)<3?0:45,prob=tcos(45-al);
  tarr(c,30,44,45,22,'#64D2FF',4);tpl(c,92,44,al,17);tbar(c,124,14,34,60,0,'#30D158');box(c,124,74-60*prob,34,Math.max(3,60*prob),'#30D158',5);
  tl(c,'통과',124,88,'#8e8e93');tl(c,al===0?'세로 판':'45° 판',60,84,'#FFD60A')},
/* 재면 바뀐다: 세로 판을 지나면 세로 상태가 되어 다음 판에서 절반 */
'sc-qr':function(c,t){tBG(c);var P=3.6,k=Math.floor(t/P),u=(t%P)/P,x=8+u*150,pass2=tPass(k);
  tpl(c,62,44,0,15);tpl(c,112,44,45,15);
  if(!(x>=112&&!pass2)){var d=x<62?45:(x<112?0:45),col=x<62?'#64D2FF':(x<112?'#FF9F0A':'#64D2FF');tarr(c,x,44,d,11,col,3)}
  tl(c,'세로 판 뒤',46,86,'#FF9F0A');tl(c,pass2?'통과':'막힘',120,16,pass2?'#30D158':'#FF453A')}
};

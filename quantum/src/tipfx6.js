/* 6장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
var TIPFX={
'sc-qo':function(c,t){tBG(c);var k=Math.floor(t/1.4)%4;for(var i=0;i<3;i++){var on=k>i||k===3;c.fillStyle=on?'#FFD60A':'#636366';c.beginPath();c.arc(30+i*55,40,on?9:6,0,6.3);c.fill()}tl(c,'허점이 점점 줄어요',12,76,'#d2d9e4')},
'sc-qb':function(c,t){tBG(c);var u=(t%4)/4;tbar(c,12,24,146,12,u,'#FFD60A');tbar(c,12,48,146,12,Math.min(1,u*2),'#30D158');tl(c,'빛보다 빨리 끝나면 OK',12,82,'#d2d9e4')},
'sc-qc':function(c,t){tBG(c);var k=Math.floor((t%6)/.3)%20;for(var i=0;i<10;i++){c.fillStyle=i<=k%10?'#FFD60A':'#2c2c2e';c.beginPath();c.arc(20+i*14,34,5,0,6.3);c.fill()}tl(c,'놓치면 답안지가 유리',12,70,'#d2d9e4')},
'sc-qd':function(c,t){tBG(c);var f=Math.min(1,(t%5)/2);tbar(c,12,22,146,12,f,'#2997ff');tbar(c,12,44,146,12,Math.min(1,f*1.3),'#2997ff');tl(c,f>=1?'둘 다 막으면 ✓':'둘 다 막아야 해요',12,78,f>=1?'#30D158':'#d2d9e4')},
'sc-qn':function(c,t){tBG(c);var u=(t%3)/3;tl(c,'식',14,26,'#64D2FF');ln(c,34,22,110,22,'#3a4252',2);dot(c,34+76*u,22,4,'#64D2FF');tl(c,'예측값',118,26,'#64D2FF');tl(c,'자연',14,56,'#30D158');ln(c,48,52,110,52,'#3a4252',2);dot(c,48+62*u,52,4,'#30D158');tl(c,'잰 값',118,56,'#30D158');tl(c,'값을 정하는 쪽이 달라요',12,82,'#d2d9e4')}
};

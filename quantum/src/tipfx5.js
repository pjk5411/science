/* 5장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
function tPass(i){return TR[(i*5+11)%400]<.5}
var TIPFX={
'sc-qa':function(c,t){tBG(c);var k=Math.floor(t/1.6)%4;tpl(c,30,34,[0,45][k>>1],15);tpl(c,140,34,[22.5,67.5][k&1],15);
  tl(c,'A',26,70,'#64D2FF');tl(c,'B',136,70,'#64D2FF');tl(c,'설정마다 같음·다름',24,88,'#d2d9e4')},
'sc-qt':function(c,t){tBG(c);var k=Math.floor(t/1.5);for(var i=0;i<4;i++){var v=tPass(i+k*3);box(c,12+i*38,18,34,28,v?'#1d4a2a':'#4a2222',5)}tl(c,'답안지 네 칸',12,66,'#d2d9e4');tl(c,'→ 결과가 정해져요',12,86,'#30D158')},
'sc-qm':function(c,t){tBG(c);var k=Math.floor(t/1.4)%4;for(var i=0;i<4;i++){box(c,12+i*38,18,34,28,'#1c2a3a',5);if(k>=i||k===3)tl(c,'=',24+i*38-(i?8:0),38,'#30D158')}tl(c,'세 조건이 같다 →',12,66,'#d2d9e4');tl(c,'넷 다 같은 값',12,86,'#FFD60A')},
'sc-ql':function(c,t){tBG(c);var f=Math.min(1,(t%6)/2);tbar(c,12,26,146,16,.75*f,'#2997ff');tbar(c,12,52,146,16,Math.random()<0?0:.5*f,'#2997ff');
  c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(122,18);c.lineTo(122,76);c.stroke();tl(c,'한계 75%',100,88,'#FFD60A')},
'sc-qq':function(c,t){tBG(c);var f=Math.min(1,(t%6)/2);tbar(c,12,26,146,16,.75,'#8e8e93');tbar(c,12,52,146,16,.854*f,'#30D158');
  c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(122,18);c.lineTo(122,76);c.stroke();tl(c,'약 85%',100,88,'#30D158')}
};

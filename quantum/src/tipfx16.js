/* 7장 쉽게 보기 카드 모션 · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution. */
function tBG(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
var TIPFX={
'sc-qa':function(c,t){tBG(c);var ph=Math.floor(t/3)%2,u=(t%3)/3;tpl(c,20,34,0,13,'#64D2FF');tpl(c,150,34,ph?45:0,13,'#64D2FF');dot(c,20+130*u,34,4,'#FFD60A');tl(c,ph?'기준이 다르면 반반':'같은 기준이면 그대로',12,80,ph?'#FF9F0A':'#30D158')},
'sc-qb':function(c,t){tBG(c);var u=(t%4)/4,x=14+142*u;tpl(c,85,32,45,14,'#FF9F0A');tl(c,'도청자',64,66,'#FF9F0A');tseg(c,x,32,x<85?0:45,8,'#FFD60A',3);tl(c,'재면 상태가 바뀌어요',12,86,'#d2d9e4')},
'sc-qc':function(c,t){tBG(c);var k=Math.floor((t%6)/2);box(c,14,14,52,52,'#2c2c2e',4);if(k>=0)box(c,14,14,26,52,'#30D158',3);if(k>=1){box(c,40,14,26,26,'#FF9F0A',3);box(c,40,40,26,26,'#30D158',3)}tl(c,'½ × ½ = ¼',78,36,'#FFD60A');tl(c,k>=1?'달라질 확률':'같은 기준',78,58,'#d2d9e4');tl(c,'약 25%',78,80,'#FF9F0A')},
'sc-qd':function(c,t){tBG(c);var f=Math.min(1,(t%5)/1.8);tbar(c,12,18,146,18,.85*f,'#30D158');tbar(c,12,42,146,18,.68*f,'#FF453a');c.save();c.setLineDash([4,4]);c.strokeStyle='#FF9F0A';c.lineWidth=2;c.beginPath();c.moveTo(12+146*.75,12);c.lineTo(12+146*.75,66);c.stroke();c.restore();tl(c,'도청 없음',16,32,'#fff');tl(c,'도청 있음',16,56,'#fff');tl(c,'75% 아래면 의심',12,86,'#d2d9e4')}
};

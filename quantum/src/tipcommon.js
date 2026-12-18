/* 쉽게 보기 카드의 작은 모션그래픽 (1장) · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.
   카드는 결과가 열린 뒤에만 보이고, 여기 그림은 카드가 보이는 동안만 움직인다. 비유는 모양일 뿐 실제 크기·속도가 아니다. */
var TW=170,TH=92;
function tl(c,s,x,y,col,al){c.fillStyle=col||'#f5f5f7';c.font='700 15'+FONT;c.textAlign=al||'left';c.fillText(s,x,y)}
function tFr(t,P){return (t%P)/P}
function tSeed(n){var a=[],x=7;for(var i=0;i<n;i++){x=(x*9301+49297)%233280;a.push(x/233280)}return a}
var TR=tSeed(400);
var TIPS=[];(function(){var s=[];for(var i=0;i<260;i++){var u=sample(I2);s.push(u)}TIPS=s})();
/* 공통 도우미 (각도 d 는 세로 기준·시계 방향, 0=세로, 90=가로) */
function tseg(c,x,y,d,L,col,w){var a=d*Math.PI/180,dx=Math.sin(a)*L,dy=-Math.cos(a)*L;c.strokeStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy);c.stroke();c.lineCap='butt'}
function tarr(c,x,y,d,L,col,w){var a=d*Math.PI/180,sx=Math.sin(a),sy=-Math.cos(a),x2=x+sx*L,y2=y+sy*L,h=Math.max(8,(w||3)*2.3);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.moveTo(x-sx*L,y-sy*L);c.lineTo(x2-sx*h*.6,y2-sy*h*.6);c.stroke();c.lineCap='butt';c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-sx*h-sy*h/2,y2-sy*h+sx*h/2);c.lineTo(x2-sx*h+sy*h/2,y2-sy*h-sx*h/2);c.closePath();c.fill()}
function tpl(c,x,y,d,r,col){c.fillStyle='#1c2a3a';c.strokeStyle=col||'#8e8e93';c.lineWidth=2.5;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();tseg(c,x,y,d,r-4,'#FFD60A',3)}
function tcos(d){var v=Math.cos(d*Math.PI/180);return v*v}
function tbar(c,x,y,w,h,v,col){box(c,x,y,w,h,'#2c2c2e',5);if(v>0)box(c,x,y,Math.max(3,w*v),h,col||'#64D2FF',5)}

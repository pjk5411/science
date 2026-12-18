/* 쉽게 보기 카드의 작은 모션그래픽 (1장) · © 2026 jaeverse 과학 박재국 · All rights reserved. No unauthorized copying or distribution.
   카드는 결과가 열린 뒤에만 보이고, 여기 그림은 카드가 보이는 동안만 움직인다. 비유는 모양일 뿐 실제 크기·속도가 아니다. */
var TW=170,TH=92;
function tl(c,s,x,y,col,al){c.fillStyle=col||'#f5f5f7';c.font='700 15'+FONT;c.textAlign=al||'left';c.fillText(s,x,y)}
function tFr(t,P){return (t%P)/P}
function tSeed(n){var a=[],x=7;for(var i=0;i<n;i++){x=(x*9301+49297)%233280;a.push(x/233280)}return a}
var TR=tSeed(400);
var TIPS=[];(function(){var s=[];for(var i=0;i<260;i++){var u=sample(I2);s.push(u)}TIPS=s})();
var TIPFX={
/* 2 · 문 두 개로 공 던지기: 부딪히지 않으면 곧게 간다 */
'sc-q2':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  c.fillStyle='#8e8e93';c.fillRect(78,6,10,TH-12);c.fillStyle='#0b1119';c.fillRect(78,20,10,16);c.fillRect(78,56,10,16);
  var ys=[12,28,46,64,80],sl=[28,64];
  for(var k=0;k<5;k++){var p=((t*.45+k*.21)%1),x=6+p*152,y=ys[k],ok=sl.indexOf(y)>=0,a=1;
    if(!ok){if(x>70){x=70;a=Math.max(0,1-(p-.46)*6)}}
    if(a>0){c.globalAlpha=a;dot(c,x,y,5,'#FFD60A');c.globalAlpha=1}}
},
/* 3 · 좁은 틈을 지난 물결은 뒤에서 퍼진다 */
'sc-q3':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  c.fillStyle='#8e8e93';c.fillRect(54,6,10,34);c.fillRect(54,52,10,34);
  c.strokeStyle='#64D2FF';c.lineWidth=2.5;
  for(var k=0;k<3;k++){var x=((t*26+k*20)%60)+4;if(x<52){c.beginPath();c.moveTo(x,10);c.lineTo(x,82);c.stroke()}}
  for(var k=0;k<4;k++){var r=((t*28+k*26)%104);if(r>4){c.globalAlpha=Math.max(0,1-r/108);c.beginPath();c.arc(64,46,r,-1.15,1.15);c.stroke()}}
  c.globalAlpha=1
},
/* 4(물결 만남) · 같은 박자면 커지고 반대 박자면 지워진다: 높이를 더한 것이 아래 줄 */
'sc-qw':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var ph=(Math.sin(t*.6)>0?0:Math.PI),sh=ph;
  var m=(t%8)/8;sh=m<.5?0:Math.PI; /* 4초마다 같은 박자↔반대 박자 */
  tl(c,'A',8,22,'#64D2FF');tl(c,'B',8,48,'#FF9F0A');tl(c,'합',8,76,'#FFD60A');
  [[18,'#64D2FF',0],[44,'#FF9F0A',sh],[72,'#FFD60A',-1]].forEach(function(r){
    c.strokeStyle=r[1];c.lineWidth=r[2]===-1?3.5:2.5;c.beginPath();
    for(var x=28;x<=164;x+=3){var a=Math.sin((x-28)/136*TAU*2-t*3),b=Math.sin((x-28)/136*TAU*2-t*3+sh),v=r[2]===-1?(a+b)*7:(r[2]===0?a:b)*7;
      var yy=r[0]+(r[2]===-1?0:0)-v;x===28?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()})
},
/* 5 · 간섭무늬: 밝고 어두운 곳이 번갈아 나타난다 */
'sc-q4':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var x0=10,w=150,mk=(t*.3%1)*w;
  box(c,x0,8,w,32,'#05070a',6);
  for(var i=0;i<w;i+=2){c.globalAlpha=.08+.92*Math.pow(Math.cos((i/w*2-1)*11),2)*env(i/w*2-1);c.fillStyle='#64D2FF';c.fillRect(x0+i,8,2,32)}
  c.globalAlpha=1;
  c.strokeStyle='#8e8e93';c.lineWidth=1.5;c.beginPath();c.moveTo(x0,80);c.lineTo(x0+w,80);c.stroke();
  c.strokeStyle='#64D2FF';c.lineWidth=2.5;c.beginPath();
  for(var i=0;i<=w;i+=2){var v=Math.pow(Math.cos((i/w*2-1)*11),2)*env(i/w*2-1),y=78-v*28;i?c.lineTo(x0+i,y):c.moveTo(x0,y)}c.stroke();
  var u=mk/w*2-1,vv=Math.pow(Math.cos(u*11),2)*env(u);
  c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(x0+mk,6);c.lineTo(x0+mk,80);c.stroke();dot(c,x0+mk,78-vv*28,4.5,'#FFD60A')
},
/* 6 · 약한 비: 빗방울이 하나씩 떨어진다 */
'sc-q5':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  c.strokeStyle='#48484a';c.lineWidth=2;c.beginPath();c.moveTo(8,76);c.lineTo(162,76);c.stroke();
  var P=.9,k=Math.floor(t/P),p=(t%P)/P,x=22+TR[k%400]*126;
  if(p<.6){var y=6+p/.6*66;c.fillStyle='#64D2FF';c.beginPath();c.ellipse(x,y,3.5,6,0,0,TAU);c.fill()}
  else{var q=(p-.6)/.4;c.strokeStyle='#64D2FF';c.globalAlpha=1-q;c.lineWidth=2.5;c.beginPath();c.ellipse(x,76,5+q*16,2+q*4,0,0,TAU);c.stroke();c.globalAlpha=1}
  var pk=Math.floor(t/P)%400;for(var j=Math.max(0,pk-4);j<pk;j++){c.globalAlpha=.25;dot(c,22+TR[j%400]*126,76,2.5,'#64D2FF')}c.globalAlpha=1
},
/* 7 · 점이 하나씩 쌓여 그림(줄무늬)이 된다 */
'sc-q6':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var n=Math.min(240,Math.floor((t%9)*34));
  box(c,10,10,150,72,'#05070a',6);
  for(var i=0;i<n;i++){dot(c,10+(TIPS[i]+1)/2*150,14+TR[(i*3)%400]*64,2.2,'#64D2FF')}
  c.strokeStyle='#48484a';c.lineWidth=1.5;c.strokeRect(10,10,150,72)
},
/* 8 · 풍선을 문지르면 전자가 천에서 풍선으로 옮겨 간다(전체 개수는 그대로) */
'sc-qe':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var P=10,u=t%P,moved=Math.min(4,Math.floor(u/2)),rub=Math.sin(t*5)*4;
  c.fillStyle='#5e5ce6';c.beginPath();c.roundRect(10,24+rub,52,44,8);c.fill();
  var cl=[[22,36],[42,36],[22,54],[42,54],[32,45],[52,45]];
  for(var i=0;i<6;i++){var from=i>=6-moved,x=cl[i][0],y=cl[i][1]+rub;
    if(from){var m=Math.min(1,(u-(5-i)*2)/1.4);if(m<1){var bx=114,by=46;var px=x+(bx-x)*ease(Math.max(0,m)),py=y+(by-y)*ease(Math.max(0,m))-Math.sin(Math.max(0,m)*Math.PI)*14;elec(c,px,py,5.5);continue}
      var k=i-(6-moved);var a=[[104,34],[124,34],[100,52],[124,56]][k]||[114,46];elec(c,a[0],a[1],5.5)}
    else elec(c,x,y,5.5)}
  c.strokeStyle='#FF453A';c.lineWidth=3;c.beginPath();c.ellipse(114,46,28,32,0,0,TAU);c.stroke()
},
/* 9 · 전자도 하나씩 쏘면 점이 쌓여 줄무늬가 된다 */
'sc-q7':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  c.fillStyle='#8e8e93';c.fillRect(8,36,16,20);c.fillStyle='#64D2FF';c.fillRect(22,43,6,6);
  c.fillStyle='#8e8e93';c.fillRect(70,6,8,18);c.fillRect(70,34,8,24);c.fillRect(70,68,8,18);
  box(c,138,6,26,80,'#05070a',4);
  var P=.55,n=Math.min(140,Math.floor(t/P)),T=Math.min(1,(t%P)/P*1.4);
  for(var i=0;i<n;i++)dot(c,142+TR[(i*7)%400]*18,8+(TIPS[i]+1)/2*76,1.8,'#64D2FF');
  var i0=n,ty=8+(TIPS[i0%260]+1)/2*76,sl=(i0%2?29:63);
  var x=26+(138-26)*T,y=46+(sl-46)*Math.min(1,T*1.6)+(ty-sl)*Math.max(0,(T-.5)*2);if(n<140&&T<1)dot(c,x,y,4,'#64D2FF');
  if(t>140*P+1){}
},
/* 10 · 알아낼 단서(D)가 커질수록 줄무늬(V)가 흐려진다 (V²+D²=1) */
'sc-q8':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var D=(1-Math.cos((t%8)/8*TAU))/2,V=Math.sqrt(1-D*D),x0=10,w=150;
  tl(c,'단서',8,20,'#FF9F0A');box(c,50,8,110,14,'#2c2c2e',5);box(c,50,8,Math.max(2,D*110),14,'#FF9F0A',5);
  tl(c,'줄무늬',8,46,'#64D2FF');box(c,x0,52,w,34,'#05070a',6);
  for(var i=0;i<w;i+=2){var u=i/w*2-1,f=env(u)*(1+V*Math.cos(11*u*2))/2;c.globalAlpha=f;c.fillStyle='#64D2FF';c.fillRect(x0+i,52,2,34)}c.globalAlpha=1
},
/* 11 · 에너지는 덩어리 단위로만 바뀐다 (계단식 눈금 사이에는 머무르지 않는다) */
'sc-qb':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var P=2.4,k=Math.floor(t/P)%6,seq=[0,1,2,3,2,1],u=(t%P)/P,lv=u<.6?seq[k]:seq[(k+1)%6];
  for(var i=0;i<4;i++){var y=76-i*20,on=i===lv;c.strokeStyle=on?'#FFD60A':'#48484a';c.lineWidth=on?4:2;c.beginPath();c.moveTo(84,y);c.lineTo(150,y);c.stroke();tl(c,String(i),156,y+5,on?'#FFD60A':'#8e8e93')}
  var g=[[110,18,6],[205,45,10],[255,105,20],[255,165,55]][lv];
  c.fillStyle='rgb('+g.join(',')+')';c.beginPath();c.roundRect(10,26,56,50,14);c.fill();
  tl(c,'에너지',10,18,'#FFD60A')
},
/* 12 · 광전효과: 색이 어떤 한계 이상일 때만 전자가 나온다(빨강은 약해도·세도 안 나옴) */
'sc-qp':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var blue=((t%8)/8)>=.5,col=blue?'#0A84FF':'#FF453A';
  c.fillStyle='#8e8e93';c.beginPath();c.roundRect(10,64,150,20,6);c.fill();
  tl(c,blue?'파란 빛':'빨간 빛',8,18,col);
  c.strokeStyle=col;c.lineWidth=3;c.beginPath();
  for(var y=24;y<60;y+=2){var x=70+Math.sin(y*.7-t*9)*4;y===24?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();
  for(var k=0;k<3;k++){var ex=[38,84,128][k];if(blue){var m=((t*.9+k*.31)%1);elec(c,ex,60-m*52,5.5)}else elec(c,ex,67,4.5)}
  if(!blue)tl(c,'안 나와요',100,18,'#8e8e93')
},
/* 13 · 계단: 칸과 칸 사이에는 설 수 없고, 칸 차이만큼 빛이 나온다 */
'sc-qa':function(c,t){
  box(c,2,2,TW-4,TH-4,'#0b1119',10);
  var st=[[16,26],[62,48],[108,70]];c.fillStyle='#48484a';st.forEach(function(s){c.fillRect(s[0],s[1],48,86-s[1])});
  var P=4,u=(t%P)/P,pos=u<.33?0:u<.66?1:2,m=u<.33?0:u<.66?Math.min(1,(u-.33)/.14):Math.min(1,(u-.66)/.14);
  var a=u<.33?0:u<.66?0:1,b=u<.33?0:u<.66?1:2;
  var from=st[a],to=st[b],fx=from[0]+24,tx=to[0]+24,x,y;
  if(u<.33){x=fx;y=from[1]-7}else{var mm=ease(m);x=fx+(tx-fx)*mm;y=from[1]+(to[1]-from[1])*mm-7-Math.sin(mm*Math.PI)*12}
  dot(c,x,y,6.5,'#64D2FF');
  if(u>=.4&&u<.66){c.globalAlpha=1-(u-.4)/.26;c.fillStyle='#FFD60A';c.beginPath();c.arc(x+10,y-8,5,0,TAU);c.fill();c.globalAlpha=1}
  if(u>=.72){c.globalAlpha=1-(u-.72)/.28;c.fillStyle='#FF9F0A';c.beginPath();c.arc(x+10,y-8,7,0,TAU);c.fill();c.globalAlpha=1}
}
};

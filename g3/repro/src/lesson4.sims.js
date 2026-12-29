/* 생식과 유전 4차시 「체세포분열 관찰」 · 장면 그림과 실험 연결
   실험: rp4-core.js 의 RP4.createPrep · createSkip · createScope · createOrder
   과학 약속: 고정 → 해리 → 염색 → 분리 → 압착. 고정한 세포는 분열이 진행되지 않는다. 대부분은 분열 전의 모습이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-prep','#ppCv','#ppLog','#ppRe',function(){return RP4.createPrep()});
bindLab('sc-skip','#skCv','#skLog','#skRe',function(){return RP4.createSkip()});
bindLab('sc-scope','#scCv','#scLog','#scRe',function(){return RP4.createScope()});
bindLab('sc-order','#orCv','#orLog','#orRe',function(){return RP4.createOrder()});
}catch(e){console.error(e)}

try{
var E4=RP4,T4=E4.T,bx4=E4.box,el4=E4.el,ln4=E4.line;
function concept4(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}

/* 도입: 물에서 자라는 양파 뿌리 */
concept4('sc-look','#lkCv',function(c,s,t,u,ok){
  var g=s<1?.2:s===1?Math.min(1,.2+u*.25):1;
  E4.onionCup(c,330,330,1.35,t,g);
  if(s>=1)T4(c,'뿌리가 자라요',330,740,'#7cf29a',36);
  if(s>=2){E4.lens(c,820,270,190,function(){ for(var j=0;j<4;j++)for(var i=0;i<4;i++)E4.cell(c,820+(i-1.5)*100,270+(j-1.5)*100,100,100,0,i+j*4,{stain:0}) },'#eef0ee');T4(c,'세포의 수가 늘어나요',820,510,'#9fd3ff',34,'center',800,480)}
  if(s>=3){bx4(c,590,560,480,130,20,'rgba(5,14,24,.95)','#ffd60a',3);T4(c,'분열하는 모습을',830,615,'#ffd60a',38);T4(c,'어떻게 볼까?',830,665,'#ffd60a',38)}
});
/* 관찰 재료 */
concept4('sc-c1','#c1Cv',function(c,s,t,u,ok){
  E4.onionCup(c,270,300,1.2,t,1);
  if(s>=1){c.setLineDash([10,8]);bx4(c,150,505,240,110,18,null,'#ffd60a',4);c.setLineDash([]);
    T4(c,'뿌리 끝부분',270,672,'#ffd60a',36);
    ln4(c,392,540,560,330,'#ffd60a',3);
    c.save();c.beginPath();c.moveTo(700,110);c.lineTo(900,110);c.lineTo(900,380);c.bezierCurveTo(900,480,840,520,800,520);c.bezierCurveTo(760,520,700,480,700,380);c.closePath();c.fillStyle='#efe6d2';c.fill();c.clip();
    for(var j=0;j<8;j++)for(var i=0;i<4;i++)E4.cell(c,725+i*50,135+j*50,50,50,(j>=3&&j<=6&&(i+j*3)%5===0)?1+j%4:0,i+j*5,{stain:s>=2?1:0});
    c.restore();
    T4(c,s>=2?'얇게 펴고 색을 입히면':'뿌리 끝을 크게 보면',800,80,'#fff',32,'center',800,500)}
  if(s>=2)T4(c,'세포 하나하나를 볼 수 있어요',800,580,'#9fd3ff',32,'center',800,500);
  if(s>=3){bx4(c,540,620,540,110,20,'rgba(5,14,24,.95)','#ff9d8f',3);T4(c,'보안경 · 장갑 · 실험복',810,668,'#ffb4a8',34);T4(c,'산성 용액은 폐수통에',810,712,'#ffb4a8',30)}
});
/* 다섯 과정 */
concept4('sc-c2','#c2Cv',function(c,s,t,u,ok){
  var ROW=[['fix','고정',1],['hcl','해리',2],['dye','염색',0],['needle','분리',0],['paper','압착',3]],
      SUB=['세포의 활동을 멈춤','뿌리를 연하게','핵과 염색체를 붉게','잘게 찢기','한 겹으로 납작하게'];
  ROW.forEach(function(r,i){
    var y=24+i*146,on=s===i+1,seen=s>=i+1||s===0;
    c.save();c.globalAlpha=seen?1:.3;
    bx4(c,40,y,1040,128,18,on?'#1b3350':'#102235',on?'#ffd60a':'#2d4560',on?5:2);
    T4(c,['①','②','③','④','⑤'][i],90,y+80,'#ffd60a',48);
    c.save();c.translate(200,y+66);c.scale(1.35,1.35);E4.toolIcon(c,r[0],0,0);c.restore();
    var name=r[2]===0||ok(r[2])?r[1]:'(  '+r[2]+'  )';
    if(s>=i+1){T4(c,name,370,y+80,'#7cf29a',46,'center',900,190);T4(c,SUB[i],780,y+78,'#fff',36,'center',800,560)}
    c.restore();
    if(i<4)T4(c,'↓',560,y+146,'#8fa6c4',24);
  });
});
/* 결과 해석 */
concept4('sc-c3','#c3Cv',function(c,s,t,u,ok){
  if(s<3){
    E4.lens(c,560,370,330,function(){ var M=[0,0,0,1,0,0,0,0,0,0,4,0,0,0,0,0,0,2,0,0,0,0,0,0,3,0,0,0,0,0,1,0,0,0,0,0];
      for(var j=0;j<6;j++)for(var i=0;i<6;i++){var k=j*6+i,x=560+(i-2.5)*120,y=370+(j-2.5)*120;c.save();c.globalAlpha=s===1&&M[k]?.3:1;E4.cell(c,x,y,120,120,M[k],k*7);c.restore();if(s===1&&!M[k])bx4(c,x-56,y-56,112,112,14,null,'#0a66c2',4)} });
    T4(c,s===2?'활동이 멈춘 모습 그대로':s===1?'분열 전의 세포가 가장 많아요':'현미경으로 본 모습 (모형)',560,744,s?'#7cf29a':'#fff',34,'center',800,1040);
  }else{
    [1,2,3,4].forEach(function(st,i){var x=165+i*263;E4.cell(c,x,330,210,210,st,st*13);T4(c,E4.STAGE[st],x,490,'#ffd60a',36);if(i<3)T4(c,'→',x+132,345,'#fff',40)});
    T4(c,'서로 다른 세포의 모습을 순서대로',560,130,'#fff',42,'center',900,1000);
    if(s>=4){bx4(c,140,580,840,100,20,'rgba(5,14,24,.95)','#7cf29a',3);T4(c,'실제 분열은 끊기지 않고 이어져요',560,642,'#7cf29a',38,'center',800,800)}
  }
});
/* 표지: 물에서 뿌리가 자라는 양파와 현미경 (세포의 모습은 그리지 않음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14324a');g.addColorStop(1,'#07121f');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<26;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),x=(((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*W+a*W)%W),y=H-((t*14+i*83)%H);c.globalAlpha=.1+.12*Math.abs(Math.sin(t+i));el4(c,x,y,3+i%4,3+i%4,'#bfe2ff')}c.globalAlpha=1;
  E4.onionCup(c,1500,350,1.45,t,.55+.45*Math.min(1,(t%12)/8));
  E4.microscope(c,1030,560+Math.sin(t*.8)*3,1.05);
};
function endBg4(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg4(c,w,h);var K=['fix','hcl','dye','needle','paper'],k=Math.floor(t*1.2)%5;K.forEach(function(n,i){var x=60+i*94;if(i===k)el4(c,x,150,46,46,'rgba(255,214,10,.25)','#ffd60a',3);c.save();c.translate(x,150);E4.toolIcon(c,n,0,0);c.restore()});},
  function(c,w,h,t){endBg4(c,w,h);var M=[0,0,1,0,0,0,0,0];for(var j=0;j<2;j++)for(var i=0;i<4;i++){var k=j*4+i;E4.cell(c,68+i*120,88+j*120,118,118,M[k],k*5);if(!M[k]&&Math.floor(t*1.5)%2===0)bx4(c,68+i*120-55,88+j*120-55,110,110,14,null,'#0a66c2',4)}},
  function(c,w,h,t){endBg4(c,w,h);var k=Math.floor(t*1.1)%4;[1,2,3,4].forEach(function(st,i){var x=64+i*123;E4.cell(c,x,150,112,112,st,st*13);if(i===k)bx4(c,x-60,90,120,120,16,null,'#ffd60a',5)})}
];
}catch(e){console.error(e)}
runScenes();

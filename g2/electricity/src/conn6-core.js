/* ============================================================
   전기 6차시 · 저항의 직렬연결과 병렬연결 (교사용·학생용 공통 물리)
   window.EEConn6.createZero()  : 아날로그 전류계·전압계의 영점 조절 나사를 끌어서 바늘을 0에 맞추기
   window.EEConn6.createRead()  : 단자를 골라 보며 아날로그 눈금 읽기 (연결한 단자에 해당하는 눈금을 읽는다)
   window.EEConn6.createBuild() : 전선 끝을 끌어서 단자에 잇는 회로 만들기 (전원 장치·스위치·전구 2개·전류계·전압계)
   window.EEConn6.createStrip() : 멀티탭에 전기 기구를 끌어서 꽂기 (병렬연결 · 전체 전류)
   약속
   - 전선은 저항이 없는 이상적인 도선, 전구는 같은 5 Ω 모형값, 전류계는 매우 작은 저항, 전압계는 매우 큰 저항으로 계산한다
   - 회로는 실제로 방정식(노드 전압)을 풀어서 전류·전압을 구한다 (연출이 아니라 계산)
   - 전자(−)는 전선에서만 그린다 · 전자는 전류와 반대 방향 · 전지·전구·계기 안에는 그리지 않는다
   - 전구 유리는 불투명(#17222f 위에 색을 얹는다) · 전자 속도는 실제보다 크게 그렸다
   - 결과(계기 값·전구 밝기)는 회로를 완성하고 스위치를 닫아야 나온다
   ============================================================ */
(function(){
var W=1120,H=760,FONT='Pretendard Variable, Pretendard, system-ui, sans-serif';
function cl(v,a,b){return v<a?a:v>b?b:v}
function txt(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function pill(c,s,x,y,col,px){
  c.font='700 '+px+'px '+FONT;var w=c.measureText(s).width+30,hh=px*1.65;
  c.beginPath();c.roundRect(x-w/2,y-hh*.72,w,hh,hh/2);c.fillStyle='rgba(12,16,24,.94)';c.fill();
  c.strokeStyle=col;c.globalAlpha*=.8;c.lineWidth=2;c.stroke();c.globalAlpha/=.8;txt(c,s,x,y,col,px);
}
function bg(c){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');c.fillStyle=g;c.fillRect(0,0,W,H)}
function fmtN(v){return (Math.round(v*1000)/1000).toString()}

/* ---------- 아날로그 계기 눈금 ---------- */
var SC={
  A:[{max:5,maj:1,min:.1,unit:'A',tag:'5 A'},{max:.5,maj:.1,min:.01,unit:'mA',k:1000,tag:'500 mA'},{max:.05,maj:.01,min:.001,unit:'mA',k:1000,tag:'50 mA'}],
  V:[{max:15,maj:5,min:.5,unit:'V',tag:'15 V'},{max:5,maj:1,min:.1,unit:'V',tag:'5 V'},{max:1.5,maj:.5,min:.05,unit:'V',tag:'1.5 V'}]
};
var RAD=[140,108,76],SPAN=46*Math.PI/180;
function ang(f){return -SPAN+2*SPAN*f}
/* 아날로그 계기 하나 (로컬 360×230) · kind 'A'|'V' · f 바늘 위치(0~1) · act 읽는 눈금 번호(-1 이면 모두 같게) · screw 나사 돌린 각도 */
function analogDial(c,x0,y0,s,kind,f,act,screw,title,okZero,st){
  st=st||0;c.save();c.translate(x0,y0);c.scale(s,s);
  c.beginPath();c.roundRect(0,0,360+st,230,18);var hg=c.createLinearGradient(0,0,0,230);hg.addColorStop(0,'#2b3a4c');hg.addColorStop(1,'#1c2836');c.fillStyle=hg;c.fill();c.strokeStyle='rgba(190,215,240,.55)';c.lineWidth=3;c.stroke();
  c.translate(st,0);
  c.beginPath();c.roundRect(12,12,336,206,12);c.fillStyle='#f2efe4';c.fill();
  var cx=180,py=186,sc=SC[kind];
  for(var si=0;si<3;si++){
    var d=sc[si],r=RAD[si],on=(act<0||act===si),col=on?'#1c2733':'#a7aeb7';
    c.strokeStyle=col;c.lineWidth=on?2.4:1.4;c.beginPath();c.arc(cx,py,r,-Math.PI/2-SPAN,-Math.PI/2+SPAN);c.stroke();
    var nmin=Math.round(d.max/d.min);
    for(var i=0;i<=nmin;i++){
      var fv=i/nmin,a=ang(fv)-Math.PI/2,major=Math.abs(i*d.min/d.maj-Math.round(i*d.min/d.maj))<1e-6,l=major?13:7;
      c.lineWidth=major?(on?2.4:1.6):1.1;c.strokeStyle=col;
      c.beginPath();c.moveTo(cx+Math.cos(a)*r,py+Math.sin(a)*r);c.lineTo(cx+Math.cos(a)*(r-l),py+Math.sin(a)*(r-l));c.stroke();
      if(major){
        var v=i*d.min,last=(i===nmin),lab=fmtN(d.k?v*d.k:v)+(last?' '+(d.unit):''),rr=r+12+(last?4:0);
        txt(c,lab,cx+Math.cos(a)*rr,py+Math.sin(a)*rr+5,col,last?13:14,'center',on?700:600);
      }
    }
  }
  txt(c,kind,cx,py-30,'#8a929c',30,'center',700);
  if(title)txt(c,title,26,40,'#46505c',17,'left',700);
  /* 영점 조절 나사 */
  c.save();c.translate(cx,208);c.beginPath();c.arc(0,0,9,0,6.2832);var sg=c.createRadialGradient(-2,-3,1,0,0,10);sg.addColorStop(0,'#e8edf3');sg.addColorStop(1,'#8d99a6');c.fillStyle=sg;c.fill();c.strokeStyle=okZero?'#1f9d55':'#5f6b78';c.lineWidth=2;c.stroke();
  c.rotate(screw||0);c.strokeStyle='#3a4552';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.stroke();c.restore();
  /* 바늘 */
  var na=ang(cl(f,-.09,1.06));
  c.save();c.translate(cx,py);c.rotate(na);
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(3,2);c.lineTo(3,-150);c.stroke();
  c.strokeStyle='#d92b2b';c.lineWidth=3;c.beginPath();c.moveTo(0,10);c.lineTo(0,-152);c.stroke();
  c.restore();
  c.beginPath();c.arc(cx,py,8,0,6.2832);c.fillStyle='#3a4552';c.fill();
  c.restore();
}
/* 디지털 계기 하나 (로컬 360×230) */
function digitalMeter(c,x0,y0,kind,val,warn,st){
  st=st||0;c.save();c.translate(x0,y0);
  c.beginPath();c.roundRect(0,0,360+st,230,18);var hg=c.createLinearGradient(0,0,0,230);hg.addColorStop(0,'#2b3a4c');hg.addColorStop(1,'#1c2836');c.fillStyle=hg;c.fill();c.strokeStyle='rgba(190,215,240,.55)';c.lineWidth=3;c.stroke();
  c.translate(st,0);
  c.beginPath();c.roundRect(24,44,312,120,12);c.fillStyle='#0b1b14';c.fill();c.strokeStyle='rgba(124,255,178,.35)';c.lineWidth=2;c.stroke();
  var u=kind==='A'?'A':'V',s=(val<0?'-':'')+Math.abs(val).toFixed(kind==='A'?3:2);
  txt(c,warn?'OL':s,300,128,warn?'#FF6A3D':'#7CFFB2',66,'right',700);
  txt(c,u,318,152,'#7CFFB2',26,'right',700);
  txt(c,kind==='A'?'디지털 전류계':'디지털 전압계',180,30,'#c9d3de',20,'center',700);
  c.restore();
}

/* ============================================================
   영점 조절
   ============================================================ */
function createZero(){
  var S={off:{A:.075,V:-.06},drag:null,t:0,done:{A:false,V:false},ev:[],terms:false},DX=[20,596],DY=150,SC2=1.4;
  function screwPos(i){return {x:DX[i]+180*SC2,y:DY+208*SC2}}
  var o={W:W,H:H,
    reset:function(){S.off={A:.075,V:-.06};S.drag=null;S.done={A:false,V:false};S.ev=[]},
    step:function(dt){S.t+=dt;['A','V'].forEach(function(k){var z=Math.abs(S.off[k])<.009;if(z&&!S.done[k])S.ev.push('zero-'+k);S.done[k]=z})},
    draw:function(c){
      bg(c);
      txt(c,'아날로그 계기는 쓰기 전에 영점을 맞춰요',W/2,76,'#E6EDF5',34);
      [['A','전류계',0],['V','전압계',1]].forEach(function(p){
        var k=p[0],i=p[2],f=S.off[k];
        analogDial(c,DX[i],DY,SC2,k,f,-1,S.off[k]*34,null,S.done[k]);
        txt(c,p[1],DX[i]+180*SC2,DY-16,'#cfd8e2',28);
        if(S.done[k])pill(c,'영점이 맞았어요',DX[i]+180*SC2,DY+SC2*230+54,'#30D158',24);
        else{
          var sp=screwPos(i);c.beginPath();c.arc(sp.x,sp.y,36,0,6.2832);c.strokeStyle='rgba(255,214,10,'+(.45+.35*Math.sin(S.t*4))+')';c.lineWidth=3;c.setLineDash([7,6]);c.stroke();c.setLineDash([]);
          txt(c,'나사를 좌우로 끌어요',sp.x,DY+SC2*230+54,'#FFD60A',24);
        }
      });
      if(S.terms){
        [['A',0],['V',1]].forEach(function(p){
          var i=p[1],tg=SC[p[0]];
          for(var j=0;j<4;j++){
            var x=DX[i]+SC2*(32+j*98),isP=(j===0),y=598;
            c.beginPath();c.arc(x,y,16,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle=isP?'#FF6A3D':'#3FA9FF';c.lineWidth=3;c.stroke();
            txt(c,isP?'(+)':'(−) '+tg[j-1].tag,x,y+44,'#cfd8e2',21,'center',700);
          }
        });
      }
      txt(c,'바늘이 0에서 벗어나 있으면 읽은 값에 오차가 생겨요',W/2,H-24,'#9fb0c2',24,'center',600);
    },
    setTerms:function(v){S.terms=!!v},
    down:function(x,y){
      for(var i=0;i<2;i++){var sp=screwPos(i);if(Math.hypot(x-sp.x,y-sp.y)<44){S.drag={i:i,k:i?'V':'A',x:x};return true}}
      return false;
    },
    move:function(x,y){if(!S.drag)return;var d=x-S.drag.x;S.drag.x=x;S.off[S.drag.k]=cl(S.off[S.drag.k]+d*.0016,-.16,.16)},
    up:function(){S.drag=null},
    info:function(){return {A:S.done.A,V:S.done.V,offA:S.off.A,offV:S.off.V}},
    take:function(){var e=S.ev;S.ev=[];return e}
  };
  return o;
}

/* ============================================================
   눈금 읽기
   ============================================================ */
var QS=[
  {kind:'A',val:.15,term:1,name:'전류계'},
  {kind:'V',val:3.2,term:1,name:'전압계'},
  {kind:'A',val:1.2,term:0,name:'전류계'}
];
function createRead(){
  var S={q:0,term:1,nd:0,t:0,ev:[],tried:{}},DX=40,DY=120,SK=1.7;
  function cur(){return QS[S.q]}
  function rng(k,ti){return k==='A'?[5,.5,.05][ti]:[15,5,1.5][ti]}
  function target(){var q=cur(),r=rng(q.kind,S.term);return q.val/r}
  function postX(i){return DX+SK*(60+i*100)}
  var o={W:W,H:H,
    reset:function(){S.q=0;S.term=QS[0].term;S.nd=0;S.ev=[];S.tried={}},
    setQ:function(i){S.q=cl(i,0,QS.length-1);S.term=QS[S.q].term;S.nd=0;S.ev.push('q')},
    step:function(dt){S.t+=dt;var tg=cl(target(),-.05,1.06);S.nd+=(tg-S.nd)*Math.min(1,dt*7)},
    draw:function(c){
      bg(c);
      var q=cur(),sc=SC[q.kind],over=target()>1.0;
      analogDial(c,DX,DY,SK,q.kind,S.nd,S.term,0,null,true);
      txt(c,q.name+' · 문제 '+(S.q+1)+' / '+QS.length,DX+180*SK,DY-22,'#E6EDF5',30);
      /* 단자 */
      var py=DY+230*SK+58;
      for(var i=0;i<4;i++){
        var x=DX+SK*(32+i*98),isP=(i===0),ti=i-1,on=!isP&&ti===S.term;
        c.beginPath();c.arc(x,py,16,0,6.2832);c.fillStyle=on?(isP?'#FF6A3D':'#3FA9FF'):'#0f1a26';c.fill();c.strokeStyle=isP?'#FF6A3D':'#3FA9FF';c.lineWidth=3;c.stroke();
        if(!isP&&!on){c.beginPath();c.arc(x,py,24,0,6.2832);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.stroke()}
        txt(c,isP?'(+)':'(−) '+sc[ti].tag,x,py+46,on?'#FFD60A':'#9fb0c2',22,'center',on?700:600);
        if(on){txt(c,'연결됨',x,py-28,'#FFD60A',20)}
      }
      /* 오른쪽 안내 */
      txt(c,'읽는 눈금',870,150,'#E6EDF5',30);
      for(var j=0;j<3;j++){
        var yy=200+j*86,on2=(j===S.term);
        c.beginPath();c.roundRect(680,yy,390,66,14);c.fillStyle=on2?'rgba(255,214,10,.16)':'rgba(255,255,255,.05)';c.fill();c.strokeStyle=on2?'#FFD60A':'rgba(255,255,255,.14)';c.lineWidth=on2?3:1.5;c.stroke();
        txt(c,'(−) '+sc[j].tag+' 단자',702,yy+42,on2?'#FFD60A':'#cfd8e2',26,'left',700);
        txt(c,['맨 바깥 눈금','가운데 눈금','안쪽 눈금'][j],1052,yy+42,on2?'#FFD60A':'#8e9bab',22,'right',600);
      }
      if(over)pill(c,'이 단자로는 측정할 수 없어요',870,540,'#FF6A3D',24);
      txt(c,'(−)단자를 눌러 바꿔 보세요',870,600,'#9fb0c2',22,'center',600);
    },
    down:function(x,y){
      var py=DY+230*SK+58;
      for(var i=1;i<4;i++){var px=DX+SK*(32+i*98);if(Math.hypot(x-px,y-py)<34){if(S.term!==i-1){S.term=i-1;S.tried[i-1]=true;S.ev.push('term')}return true}}
      for(var j=0;j<3;j++){var yy=200+j*86;if(x>680&&x<1070&&y>yy&&y<yy+66){if(S.term!==j){S.term=j;S.tried[j]=true;S.ev.push('term')}return true}}
      return false;
    },
    move:function(){},up:function(){},
    /* 지금 연결한 단자로 읽은 값에 대한 보기 (바늘의 같은 자리를 세 눈금으로 읽은 값) */
    choices:function(){
      var q=cur(),f=target(),sc=SC[q.kind];
      if(f>1.0)return {over:true,labels:[],correct:-1};
      var labs=sc.map(function(d,i){var v=f*rng(q.kind,i);return d.k?fmtN(Math.round(v*d.k*1000)/1000)+' mA':fmtN(Math.round(v*1000)/1000)+' '+d.unit});
      var c0=labs[S.term],out=[],seen={};
      labs.forEach(function(l){if(!seen[l]){seen[l]=1;out.push(l)}});
      return {over:false,labels:out,correct:out.indexOf(c0),term:S.term,tag:sc[S.term].tag};
    },
    info:function(){var q=cur();return {q:S.q,nq:QS.length,kind:q.kind,term:S.term,over:target()>1.0,val:q.val,tried:Object.keys(S.tried).length}},
    take:function(){var e=S.ev;S.ev=[];return e}
  };
  return o;
}

/* ============================================================
   회로 만들기
   ============================================================ */
var BULB_R=5,BULB_PR=1.8;
function termDefs(analog){
  /* 전구는 위(a)·아래(b)에 단자가 있어 직렬은 위아래로, 병렬은 나란히 연결하기 쉽다 */
  var T={
    'S+':{x:200,y:250,dx:1,dy:0,pol:'+'},'S-':{x:200,y:520,dx:1,dy:0,pol:'-'},
    'K.a':{x:270,y:110,dx:-1,dy:0},'K.b':{x:400,y:110,dx:0,dy:1},
    'B1.a':{x:300,y:230,dx:0,dy:-1},'B1.b':{x:300,y:430,dx:0,dy:1},
    'B2.a':{x:460,y:230,dx:0,dy:-1},'B2.b':{x:460,y:430,dx:0,dy:1}
  };
  function col(id,y,pol,lab,r){T[id]={x:650,y:y,dx:-1,dy:0,pol:pol,lab:lab,r:r}}
  if(analog){
    col('V+',116,'+','(+)');col('V15',168,'-','15 V',15);col('V5',220,'-','5 V',5);col('V1.5',272,'-','1.5 V',1.5);
    col('A+',406,'+','(+)');col('A5',458,'-','5 A',5);col('A500',510,'-','500 mA',.5);col('A50',562,'-','50 mA',.05);
  }else{
    col('V+',140,'+','(+)');col('V-',230,'-','(−)');
    col('A+',430,'+','(+)');col('A-',520,'-','(−)');
  }
  return T;
}
function inner(t){if(t==='A5'||t==='A500'||t==='A50')return 'A-';if(t==='V15'||t==='V5'||t==='V1.5')return 'V-';return t}
var NODES=['S+','S-','K.a','K.b','B1.a','B1.b','B2.a','B2.b','A+','A-','V+','V-'];

/* 연결된 회로를 실제로 풀어서 전류·전압을 구한다 (노드 전압법) */
function solveNet(wires,Vs,closed,rem){
  var par={};NODES.forEach(function(n){par[n]=n});
  function find(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
  wires.forEach(function(w){var a=find(inner(w[0])),b=find(inner(w[1]));if(a!==b)par[a]=b});
  var gnd=find('S-'),P=find('S+');
  var R={short:false,Is:0,bulbs:[{I:0,V:0},{I:0,V:0}],A:0,Vm:0,vOf:{}};
  if(P===gnd){R.short=true;R.direct=true;return R}
  var roots=[];NODES.forEach(function(n){var r=find(n);if(r!==gnd&&roots.indexOf(r)<0)roots.push(r)});
  var n=roots.length,idx={};roots.forEach(function(r,i){idx[r]=i});
  var M=[];for(var i=0;i<=n;i++){M.push(new Array(n+2).fill(0))}
  function stamp(a,b,g){var ra=find(a),rb=find(b);if(ra===rb)return;
    if(ra!==gnd){M[idx[ra]][idx[ra]]+=g;if(rb!==gnd)M[idx[ra]][idx[rb]]-=g}
    if(rb!==gnd){M[idx[rb]][idx[rb]]+=g;if(ra!==gnd)M[idx[rb]][idx[ra]]-=g}}
  var els=[['K.a','K.b',closed?5e4:1e-9],['B1.a','B1.b',rem[0]?1e-9:1/BULB_R],['B2.a','B2.b',rem[1]?1e-9:1/BULB_R],['A+','A-',5000],['V+','V-',1e-6]];
  els.forEach(function(e){stamp(e[0],e[1],e[2])});
  for(i=0;i<n;i++)M[i][i]+=1e-9;
  /* 전원: 노드 P 의 전압 = Vs, 전원에서 나오는 전류 is 가 미지수 */
  var ip=idx[P];M[ip][n]-=1;M[n][ip]=1;M[n][n+1]=Vs;
  var N=n+1;
  for(var c0=0;c0<N;c0++){
    var pv=c0;for(var r=c0+1;r<N;r++)if(Math.abs(M[r][c0])>Math.abs(M[pv][c0]))pv=r;
    var tmp=M[c0];M[c0]=M[pv];M[pv]=tmp;
    var d=M[c0][c0];if(Math.abs(d)<1e-14)continue;
    for(r=0;r<N;r++){if(r===c0)continue;var f=M[r][c0]/d;if(f===0)continue;for(var k=c0;k<=N;k++)M[r][k]-=f*M[c0][k]}
  }
  var x=[];for(i=0;i<N;i++)x.push(Math.abs(M[i][i])<1e-14?0:M[i][N]/M[i][i]);
  function Vn(nm){var r=find(nm);return r===gnd?0:x[idx[r]]}
  R.Is=x[n];
  R.vOf={'S+':Vn('S+')};
  var b1=els[1],b2=els[2];
  [[0,b1],[1,b2]].forEach(function(p){var e=p[1],dv=Vn(e[0])-Vn(e[1]);R.bulbs[p[0]]={I:(rem[p[0]]?0:dv/BULB_R),V:rem[p[0]]?0:dv}});
  R.A=5000*(Vn('A+')-Vn('A-'));R.Vm=Vn('V+')-Vn('V-');
  R.ie={};
  function inj(t,v){R.ie[t]=(R.ie[t]||0)+v}
  inj('S+',R.Is);inj('S-',-R.Is);
  [[0,'B1.a','B1.b'],[1,'B2.a','B2.b']].forEach(function(p){var I=R.bulbs[p[0]].I;inj(p[1],-I);inj(p[2],I)});
  inj('A+',-R.A);inj('A-',R.A);
  var kI=els[0][2]*(Vn('K.a')-Vn('K.b'));inj('K.a',-kI);inj('K.b',kI);
  if(Math.abs(R.Is)>3)R.short=true;
  return R;
}

function createBuild(opt){
  opt=opt||{};
  var S={analog:!!opt.analog,wires:[],V:0,closed:false,rem:[false,false],T:null,off:{PS:[0,0],SW:[0,0],B1:[0,0],B2:[0,0],VM:[0,0],AM:[0,0]},drag:null,
    mission:1,hintOn:false,t:0,ev:[],ndA:0,ndV:0,glow:[0,0],tripT:0,res:null,dirty:true,logKeys:{},ptr:{x:0,y:0},flash:0,shorted:false};
  var TX0=44,TX1=176,TY=372;
  var RECT={PS:[20,190,180,370],SW:[250,40,170,110],B1:[250,215,100,235],B2:[410,215,100,235],VM:[620,70,476,230],AM:[620,360,476,230]};
  function grp(t){return t==='S+'||t==='S-'?'PS':t[0]==='K'?'SW':t.slice(0,2)==='B1'?'B1':t.slice(0,2)==='B2'?'B2':t[0]==='V'?'VM':'AM'}
  function placeT(an){var T=termDefs(an);Object.keys(T).forEach(function(t){var o=S.off[grp(t)];T[t].x+=o[0];T[t].y+=o[1]});return T}
  S.T=placeT(S.analog);
  function clampOff(k,dx,dy){var r=RECT[k];return [cl(dx,6-r[0],W-6-r[0]-r[2]),cl(dy,6-r[1],H-6-r[1]-r[3])]}
  function moveDev(k,dx,dy){S.off[k]=clampOff(k,dx,dy);S.T=placeT(S.analog);rebuild()}
  function vOfX(x){return Math.round(cl((x-TX0)/(TX1-TX0),0,1)*60)/10}
  function hx(){return TX0+(TX1-TX0)*S.V/6}
  function tpos(t){var d=S.T[t];return d?{x:d.x,y:d.y}:null}
  function wcurve(a,b){
    var A=S.T[a],B=S.T[b],dist=Math.hypot(B.x-A.x,B.y-A.y),k=Math.min(64,26+dist*.12);
    return [[A.x,A.y],[A.x+A.dx*k,A.y+A.dy*k],[B.x+B.dx*k,B.y+B.dy*k],[B.x,B.y]];
  }
  function bz(p,u){var m=1-u;return [m*m*m*p[0][0]+3*m*m*u*p[1][0]+3*m*u*u*p[2][0]+u*u*u*p[3][0],m*m*m*p[0][1]+3*m*m*u*p[1][1]+3*m*u*u*p[2][1]+u*u*u*p[3][1]]}
  function poly(p){var pts=[],L=[0],i;for(i=0;i<=30;i++){pts.push(bz(p,i/30))}for(i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return {pts:pts,L:L,len:L[L.length-1]}}
  function atLen(P,s){var i=1;while(i<P.pts.length-1&&P.L[i]<s)i++;var u=(s-P.L[i-1])/Math.max(1e-6,P.L[i]-P.L[i-1]);return [P.pts[i-1][0]+(P.pts[i][0]-P.pts[i-1][0])*u,P.pts[i-1][1]+(P.pts[i][1]-P.pts[i-1][1])*u]}
  function rebuild(){S.wires.forEach(function(w){w.P=poly(wcurve(w.a,w.b))})}
  function wcount(t){var n=0;S.wires.forEach(function(w){if(w.a===t||w.b===t)n++});return n}
  /* 전선으로 연결된 덩어리 (물리 단자 기준) */
  function comp(excl){
    var par={};function find(x){if(par[x]===undefined)par[x]=x;while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
    S.wires.forEach(function(w,i){if(i===excl)return;var a=find(w.a),b=find(w.b);if(a!==b)par[a]=b});
    return find;
  }
  function removedWire(i){S.wires.splice(i,1);rebuild();S.dirty=true;S.ev.push('wire-')}
  function cur(){return (S.res&&!S.dirty)?S.res:solveAll()}
  function solveAll(){
    var ws=S.wires.map(function(w){return [w.a,w.b]});
    var R=solveNet(ws,S.V,S.closed,S.rem);
    /* 전선 속 전류(전자 그림용) : 전선은 나무 모양이라 한 가지로 정해진다 */
    var phys={};
    ['A-','V-'].forEach(function(n){var arr=n==='A-'?['A-','A5','A500','A50']:['V-','V15','V5','V1.5'];phys[n]=arr.filter(function(t){return S.T[t]&&wcount(t)>0})[0]||arr.filter(function(t){return S.T[t]})[0]});
    var inj={};if(R.ie)Object.keys(R.ie).forEach(function(k){var t=phys[k]||k;inj[t]=(inj[t]||0)+R.ie[k]});
    var adj={};S.wires.forEach(function(w,i){(adj[w.a]=adj[w.a]||[]).push([w.b,i]);(adj[w.b]=adj[w.b]||[]).push([w.a,i])});
    var seen={};S.wires.forEach(function(w){w.flow=0});
    Object.keys(adj).forEach(function(r){
      if(seen[r])return;
      (function dfs(v,pw){seen[v]=true;var s=inj[v]||0;
        (adj[v]||[]).forEach(function(e){if(e[1]===pw||seen[e[0]])return;var sub=dfs(e[0],e[1]);var W0=S.wires[e[1]];W0.flow=(W0.a===e[0])?sub:-sub;s+=sub});
        return s})(r,-1);
    });
    /* 감은 방향 : 위 dfs 에서 child→parent 흐름을 wire.a→wire.b 흐름으로 바꾼 값(flow) */
    R.Itot=R.Is;
    /* 계기가 읽는 범위 */
    var ar=0,vr=0;
    if(S.analog){['A5','A500','A50'].forEach(function(t){if(wcount(t)>0)ar=Math.max(ar,S.T[t].r)});['V15','V5','V1.5'].forEach(function(t){if(wcount(t)>0)vr=Math.max(vr,S.T[t].r)})}
    R.ar=ar;R.vr=vr;
    /* 구성(회로 모양)은 전구를 모두 꽂고 스위치를 닫았다고 보고 판정 */
    var Rv=solveNet(ws,3,true,[false,false]),b=Rv.bulbs,cnt=0,i0=[],topo='none';
    b.forEach(function(x){if(Math.abs(x.I)>.02)cnt++});
    if(!Rv.short&&cnt===1)topo='single';
    else if(!Rv.short&&cnt===2){
      var mx=Math.max(Math.abs(b[0].I),Math.abs(b[1].I));
      if(Math.abs(Math.abs(b[0].I)-Math.abs(b[1].I))<.02*mx&&Math.abs(Math.abs(b[0].I)-Math.abs(Rv.Is))<.03*mx)topo='series';
      else if(Math.abs(b[0].V-b[1].V)<.05&&Math.abs(b[0].V-3)<.15)topo='parallel';else topo='other';
    }
    R.topo=topo;
    R.vseries=(S.closed&&S.V>.4&&Math.abs(R.Is)<.001&&Math.abs(R.Vm)>.5*S.V&&wcount('V+')>0&&wcount('V-')>0);
    S.res=R;S.dirty=false;return R;
  }
  function addWire(a,b){
    if(a===b)return 'same';
    if(S.wires.some(function(w){return (w.a===a&&w.b===b)||(w.a===b&&w.b===a)}))return 'dup';
    if(wcount(a)>=3||wcount(b)>=3)return 'cap';
    var f=comp(-1);if(f(a)===f(b))return 'cycle';
    if(inner(a)===inner(b))return 'self';
    S.wires.push({a:a,b:b,flow:0});rebuild();S.dirty=true;
    var A=inner(a),B=inner(b);
    if((A==='S+'&&B==='S-')||(A==='S-'&&B==='S+')){S.ev.push('short-wire')}
    return 'ok';
  }
  function hitTerm(x,y,r){var best=null,bd=r;Object.keys(S.T).forEach(function(t){var d=Math.hypot(x-S.T[t].x,y-S.T[t].y);if(d<bd){bd=d;best=t}});return best}
  function hitWire(x,y){
    for(var i=S.wires.length-1;i>=0;i--){var P=S.wires[i].P;
      for(var j=1;j<P.pts.length;j++){
        var ax=P.pts[j-1][0],ay=P.pts[j-1][1],bx=P.pts[j][0],by=P.pts[j][1],dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/L2));
        if(Math.hypot(x-(ax+dx*u),y-(ay+dy*u))<16)return i;
      }}
    return -1;
  }
  /* 미션별로 연결해야 할 전선 */
  function missionWires(m){
    var Am=S.analog?(m===2?'A500':'A5'):'A-',Vm_=S.analog?'V5':'V-';
    var base=[['S+','K.a'],['K.b','B1.a']];
    if(m===1)base=base.concat([['B1.b','A+'],[Am,'S-'],['V+','B1.a'],[Vm_,'B1.b']]);
    if(m===2)base=base.concat([['B1.b','B2.a'],['B2.b','A+'],[Am,'S-'],['V+','B1.a'],[Vm_,'B1.b']]);
    if(m===3)base=base.concat([['K.b','B2.a'],['B1.b','A+'],['B2.b','A+'],[Am,'S-'],['V+','B1.a'],[Vm_,'B1.b']]);
    return base;
  }
  function nextHint(){
    var f=comp(-1),ws=missionWires(S.mission);
    for(var i=0;i<ws.length;i++){var a=ws[i][0],b=ws[i][1];
      /* (−)단자는 아날로그에서 어느 눈금 단자든 연결되어 있으면 인정 */
      if(f(a)!==f(b)){
        if(S.analog&&(a==='A5'||a==='A500')){var alt=['A5','A500','A50'].some(function(t){return f(t)===f(b)&&wcount(t)>0});if(alt)continue}
        if(S.analog&&(b==='V5')){var alt2=['V15','V5','V1.5'].some(function(t){return f(t)===f(a)&&wcount(t)>0});if(alt2)continue}
        return ws[i];
      }
    }
    return null;
  }
  var STAT={none:'',single:'전구 1개',series:'직렬연결',parallel:'병렬연결',other:'기타'};
  function label(p){return p>=.8?'밝아요':p>=.1?'어두워요':p>.005?'희미해요':'꺼져 있어요'}
  var o={W:W,H:H,
    reset:function(){S.off={PS:[0,0],SW:[0,0],B1:[0,0],B2:[0,0],VM:[0,0],AM:[0,0]};S.T=placeT(S.analog);S.wires=[];S.V=0;S.closed=false;S.rem=[false,false];S.drag=null;S.hintOn=false;S.ndA=0;S.ndV=0;S.glow=[0,0];S.tripT=0;S.dirty=true;S.ev=[];S.flash=0},
    clearLog:function(){S.logKeys={}},
    setAnalog:function(a){a=!!a;if(a===S.analog)return;S.analog=a;S.T=placeT(a);
      /* 계기 단자에 연결된 전선은 모두 지우고 새 계기로 다시 잇게 한다 */
      S.wires=S.wires.filter(function(w){return !(/^[AV]/.test(w.a)||/^[AV]/.test(w.b))});
      rebuild();S.dirty=true;S.ev.push('mode')},
    clearWires:function(){S.wires=[];S.V=0;S.closed=false;S.rem=[false,false];S.drag=null;S.dirty=true;S.tripT=0;S.ev.push('wire-')},
    setMission:function(m){S.mission=m;S.hintOn=false},
    toggleHint:function(){S.hintOn=!S.hintOn;return S.hintOn},
    hintLeft:function(){return nextHint()},
    step:function(dt){
      S.t+=dt;if(S.flash>0)S.flash-=dt;
      var R=cur();
      /* 단락이면 잠깐 뒤 스위치가 저절로 열린다 (차단) */
      if(R.short&&S.closed&&!R.direct){S.tripT+=dt;if(S.tripT>.9){S.closed=false;S.tripT=0;S.dirty=true;S.ev.push('trip')}}else S.tripT=0;
      var rA=S.analog?(R.ar||.5):1,rV=S.analog?(R.vr||5):1;
      var tA=S.analog?R.A/rA:0,tV=S.analog?R.Vm/rV:0;
      if(R.short)tA=1.06;
      S.ndA+=(cl(tA,-.09,1.06)-S.ndA)*Math.min(1,dt*7);S.ndV+=(cl(tV,-.09,1.06)-S.ndV)*Math.min(1,dt*7);
      for(var i=0;i<2;i++){var p=S.rem[i]?0:Math.pow(R.bulbs[i].I,2)*BULB_R/BULB_PR;p=R.short?0:p;var g=Math.min(1.1,Math.sqrt(p));S.glow[i]+=(g-S.glow[i])*Math.min(1,dt*8)}
    },
    draw:function(c){
      bg(c);var R=cur(),t=S.t,i;
      /* 계기 : 전압계(위) · 전류계(아래) */
      if(S.analog){
        analogDial(c,620+S.off.VM[0],70+S.off.VM[1],1,'V',S.ndV,R.vr>0?[15,5,1.5].indexOf(R.vr):-1,0,'전압계',true,116);
        analogDial(c,620+S.off.AM[0],360+S.off.AM[1],1,'A',S.ndA,R.ar>0?[5,.5,.05].indexOf(R.ar):-1,0,'전류계',true,116);
      }else{
        digitalMeter(c,620+S.off.VM[0],70+S.off.VM[1],'V',R.Vm,false,116);
        digitalMeter(c,620+S.off.AM[0],360+S.off.AM[1],'A',R.short?0:R.A,R.short&&S.closed,116);
      }
      /* 전선 (부품 뒤로 지나가게 먼저 그린다) */
      S.wires.forEach(function(w){
        var P=w.P;
        c.lineCap='round';c.lineJoin='round';
        for(var pass=0;pass<2;pass++){c.beginPath();c.moveTo(P.pts[0][0],P.pts[0][1]);for(i=1;i<P.pts.length;i++)c.lineTo(P.pts[i][0],P.pts[i][1]);c.strokeStyle=pass?'#17222f':'rgba(176,200,226,.55)';c.lineWidth=pass?12:18;c.stroke()}
        var sp=30,n=Math.floor(P.len/sp),I=Math.abs(w.flow),flowing=I>.005,v=flowing?Math.min(62,18+40*I):0,dir=w.flow>0?-1:1,u=t*v*dir;
        for(i=0;i<n;i++){
          var s0=(i+.5)*sp+u;s0=((s0%P.len)+P.len)%P.len;
          var pt=atLen(P,s0),jx=flowing?0:Math.sin(t*3.1+i*1.9+w.a.length)*3.5,jy=flowing?0:Math.cos(t*2.7+i*2.3)*3.5;
          c.beginPath();c.arc(pt[0]+jx,pt[1]+jy,5,0,6.2832);c.fillStyle='rgba(63,169,255,.35)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke();
        }
      });
      /* 전원 장치 */
      c.save();c.translate(S.off.PS[0],S.off.PS[1]);
      var bgd=c.createLinearGradient(0,190,0,560);bgd.addColorStop(0,'#2b3a4c');bgd.addColorStop(1,'#1f2b3a');
      c.beginPath();c.roundRect(20,190,180,370,22);c.fillStyle=bgd;c.fill();c.strokeStyle='rgba(190,215,240,.7)';c.lineWidth=4;c.stroke();
      txt(c,'전원 장치',110,226,'#E6EDF5',26);
      c.beginPath();c.roundRect(36,244,148,62,10);c.fillStyle='#0b1b14';c.fill();c.strokeStyle='rgba(124,255,178,.35)';c.lineWidth=2;c.stroke();
      txt(c,S.V.toFixed(1)+' V',110,292,'#7CFFB2',42,'center',700);
      txt(c,'전압 조절',110,TY-34,'#9aa7b6',21,'center',600);
      c.lineCap='round';c.strokeStyle='#0d1620';c.lineWidth=14;c.beginPath();c.moveTo(TX0,TY);c.lineTo(TX1,TY);c.stroke();
      c.strokeStyle='#6c8097';c.lineWidth=6;c.beginPath();c.moveTo(TX0,TY);c.lineTo(TX1,TY);c.stroke();
      c.strokeStyle='rgba(255,214,10,.9)';c.beginPath();c.moveTo(TX0,TY);c.lineTo(hx(),TY);c.stroke();
      for(var q=0;q<=6;q++){var tx=TX0+(TX1-TX0)*q/6;c.strokeStyle=(q===3)?'rgba(255,214,10,.9)':'rgba(255,255,255,.35)';c.lineWidth=q===3?3:2;c.beginPath();c.moveTo(tx,TY+16);c.lineTo(tx,TY+(q===3?30:24));c.stroke()}
      txt(c,'0',TX0,TY+52,'#9aa7b6',20,'center',600);txt(c,'3 V',110,TY+56,'#FFD60A',20,'center',700);txt(c,'6',TX1,TY+52,'#9aa7b6',20,'center',600);
      c.beginPath();c.arc(hx(),TY,19,0,6.2832);var hg=c.createRadialGradient(hx()-5,TY-6,2,hx(),TY,20);hg.addColorStop(0,'#fff6c9');hg.addColorStop(1,'#E9B200');c.fillStyle=hg;c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.stroke();
      c.restore();
      /* 스위치 */
      c.save();c.translate(S.off.SW[0],S.off.SW[1]);
      c.strokeStyle='#6c8097';c.lineWidth=5;c.beginPath();c.moveTo(270,110);c.lineTo(296,110);c.moveTo(374,110);c.lineTo(400,110);c.stroke();
      c.beginPath();c.roundRect(292,92,86,36,8);c.fillStyle='#223142';c.fill();c.strokeStyle='rgba(190,215,240,.45)';c.lineWidth=2;c.stroke();
      c.strokeStyle=S.closed?'#FFD60A':'#cfd8e2';c.lineWidth=9;c.beginPath();c.moveTo(304,110);if(S.closed)c.lineTo(366,110);else c.lineTo(354,62);c.stroke();
      c.beginPath();c.arc(304,110,9,0,6.2832);c.fillStyle='#3a4a5c';c.fill();
      txt(c,'스위치 '+(S.closed?'닫힘':'열림'),335,46,S.closed?'#FFD60A':'#9aa7b6',22,'center',700);
      c.restore();
      /* 전구 (위·아래에 단자) */
      [[0,300,'A'],[1,460,'B']].forEach(function(bp){
        var i=bp[0],cx=bp[1],cy=330,gl=S.glow[i];c.save();c.translate(S.off[i?'B2':'B1'][0],S.off[i?'B2':'B1'][1]);
        c.strokeStyle='#6c8097';c.lineWidth=5;c.beginPath();c.moveTo(cx,230);c.lineTo(cx,cy-44);c.moveTo(cx,cy+66);c.lineTo(cx,430);c.stroke();
        c.beginPath();c.roundRect(cx-30,cy+38,60,30,7);c.fillStyle='#2b3a4c';c.fill();c.strokeStyle='rgba(190,215,240,.5)';c.lineWidth=2;c.stroke();
        txt(c,bp[2],cx,cy+61,'#E6EDF5',22,'center',700);
        if(S.rem[i]){
          c.setLineDash([6,6]);c.beginPath();c.arc(cx,cy,44,0,6.2832);c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=2;c.stroke();c.setLineDash([]);
          txt(c,'전구를',cx,cy-2,'#9aa7b6',17,'center',600);txt(c,'뺐어요',cx,cy+20,'#9aa7b6',17,'center',600);
        }else{
          if(gl>.03){var hl=c.createRadialGradient(cx,cy,10,cx,cy,100);hl.addColorStop(0,'rgba(255,214,10,'+(.34*gl)+')');hl.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=hl;c.beginPath();c.arc(cx,cy,100,0,6.2832);c.fill()}
          c.beginPath();c.arc(cx,cy,44,0,6.2832);c.fillStyle='#17222f';c.fill();
          var gg=c.createRadialGradient(cx-8,cy-10,3,cx,cy,46);gg.addColorStop(0,'rgba(255,236,150,'+(.95*Math.min(1,gl))+')');gg.addColorStop(1,'rgba(255,170,30,'+(.8*Math.min(1,gl))+')');c.fillStyle=gg;c.fill();
          c.strokeStyle='rgba(220,232,245,.75)';c.lineWidth=3;c.stroke();
          c.strokeStyle=gl>.1?'#fff7c2':'#7b8794';c.lineWidth=3;c.beginPath();c.moveTo(cx-14,cy+22);c.lineTo(cx-8,cy-4);c.lineTo(cx,cy+8);c.lineTo(cx+8,cy-4);c.lineTo(cx+14,cy+22);c.stroke();
        }
        c.restore();
      });
      /* 단자 */
      Object.keys(S.T).forEach(function(tt){var d=S.T[tt],col=d.pol==='+'?'#FF6A3D':d.pol==='-'?'#3FA9FF':'#cfd8e2';
        c.beginPath();c.arc(d.x,d.y,13,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle=col;c.lineWidth=3.5;c.stroke();
        if(d.pol)txt(c,d.pol==='+'?'+':'−',d.x,d.y+7,col,20);
        if(d.lab)txt(c,d.lab,d.x+22,d.y+6,'#c9d3de',17,'left',700);
      });
      /* 힌트 */
      if(S.hintOn){var hw=nextHint();if(hw){var hp=wcurve(hw[0],hw[1]),pu=.55+.45*Math.sin(t*5);
        c.save();c.setLineDash([10,9]);c.strokeStyle='rgba(255,214,10,'+pu+')';c.lineWidth=5;c.beginPath();c.moveTo(hp[0][0],hp[0][1]);c.bezierCurveTo(hp[1][0],hp[1][1],hp[2][0],hp[2][1],hp[3][0],hp[3][1]);c.stroke();c.restore();
        [hw[0],hw[1]].forEach(function(tt){var pp=S.T[tt];c.beginPath();c.arc(pp.x,pp.y,26,0,6.2832);c.strokeStyle='rgba(255,214,10,'+pu+')';c.lineWidth=4;c.stroke()})}
        else pill(c,'이 미션의 전선을 모두 연결했어요',420,690,'#30D158',20)}
      /* 끌고 있는 전선 */
      if(S.drag&&S.drag.type==='wire'){
        var A=S.T[S.drag.from],px=S.ptr.x,py=S.ptr.y,tt2=hitTerm(px,py,48);
        c.setLineDash([8,7]);c.strokeStyle=tt2&&tt2!==S.drag.from?'#30D158':'#FFD60A';c.lineWidth=5;c.beginPath();c.moveTo(A.x,A.y);c.quadraticCurveTo((A.x+px)/2+A.dx*40,(A.y+py)/2+A.dy*40,px,py);c.stroke();c.setLineDash([]);
        if(tt2&&tt2!==S.drag.from){c.beginPath();c.arc(S.T[tt2].x,S.T[tt2].y,24,0,6.2832);c.strokeStyle='#30D158';c.lineWidth=4;c.stroke()}
      }
      /* 경고 */
      if(R.short&&S.closed)pill(c,'단락! 전류가 너무 세서 스위치가 열려요',420,690,'#FF6A3D',22);
      else if(R.short&&R.direct)pill(c,'전원의 두 단자를 전선만으로 연결했어요 · 단락!',420,690,'#FF6A3D',22);
      else if(S.closed&&(Math.abs(R.bulbs[0].V)>3.4||Math.abs(R.bulbs[1].V)>3.4))pill(c,'전구의 정격 전압(3 V)을 넘었어요',420,690,'#FF6A3D',22);
      txt(c,'전선을 누르면 빠져요 · 전원·스위치·전구·계기를 끌어서 옮길 수 있어요',560,H-42,'#FFD60A',20,'center',700);
      txt(c,'※ 전자 속도는 실제보다 크게 그렸어요',300,H-12,'rgba(220,228,238,.7)',18,'center',600);
    },
    down:function(x,y){
      S.ptr={x:x,y:y};
      var t=hitTerm(x,y,38);
      if(t){S.drag={type:'wire',from:t};return true}
      var wi=hitWire(x,y);if(wi>=0){removedWire(wi);S.drag={type:'tap'};return true}
      var px=x-S.off.PS[0],py=y-S.off.PS[1];
      if(Math.hypot(px-hx(),py-TY)<34||(px>TX0-20&&px<TX1+20&&Math.abs(py-TY)<30)){S.drag={type:'knob',ox:S.off.PS[0]};S.V=vOfX(px);if(Math.abs(S.V-3)<.12)S.V=3;S.dirty=true;S.ev.push('knob');return true}
      function inR(k,pad){var r=RECT[k],o=S.off[k];return x>=r[0]+o[0]-(pad||0)&&x<=r[0]+o[0]+r[2]+(pad||0)&&y>=r[1]+o[1]-(pad||0)&&y<=r[1]+o[1]+r[3]+(pad||0)}
      var ks=['SW','B1','B2','VM','AM','PS'];
      for(var q=0;q<ks.length;q++){var k=ks[q];
        if(k==='B1'||k==='B2'){var bi=k==='B2'?1:0,bx=(bi?460:300)+S.off[k][0],by=330+S.off[k][1];if(!(Math.hypot(x-bx,y-by)<56||(Math.abs(x-bx)<46&&y>by+30&&y<by+78)))continue}
        else if(k==='SW'){var o=S.off.SW;if(!(x>250+o[0]&&x<420+o[0]&&y>40+o[1]&&y<150+o[1]))continue}
        else if(!inR(k,0))continue;
        S.drag={type:'dev',k:k,sx:x,sy:y,o0:S.off[k].slice(),moved:false};return true}
      return false;
    },
    move:function(x,y){
      S.ptr={x:x,y:y};if(!S.drag)return;
      if(S.drag.type==='dev'){var d=S.drag;if(!d.moved&&Math.hypot(x-d.sx,y-d.sy)>7)d.moved=true;if(d.moved){moveDev(d.k,d.o0[0]+x-d.sx,d.o0[1]+y-d.sy)}return}
      if(S.drag.type==='knob'){var v=vOfX(x-S.off.PS[0]);if(Math.abs(v-3)<.12)v=3;if(v!==S.V){S.V=v;S.dirty=true;S.ev.push('knob')}}
    },
    up:function(){
      var d=S.drag;S.drag=null;if(!d)return;
      if(d.type==='dev'){
        if(!d.moved){
          if(d.k==='SW'){S.closed=!S.closed;S.dirty=true;S.tripT=0;S.ev.push(S.closed?'sw+':'sw-')}
          else if(d.k==='B1'||d.k==='B2'){var i=d.k==='B2'?1:0;S.rem[i]=!S.rem[i];S.dirty=true;S.ev.push(S.rem[i]?'bulb-':'bulb+')}
        }else S.ev.push('moved');
        return;
      }
      if(d.type==='wire'){
        var t2=hitTerm(S.ptr.x,S.ptr.y,48);
        if(t2&&t2!==d.from){var r=addWire(d.from,t2);S.ev.push(r==='ok'?'wire+':'bad-'+r)}
      }
    },
    /* 기록하기 : 지금 회로의 상태를 한 줄로 */
    record:function(){
      var R=cur();
      if(R.short)return {ok:false,reason:'short'};
      if(!S.closed||S.V<.1)return {ok:false,reason:'off'};
      if(R.topo==='none'||R.topo==='other')return {ok:false,reason:'topo'};
      var key=R.topo+'|'+S.V.toFixed(1)+'|'+S.rem.join(',');
      if(S.logKeys[key])return {ok:false,reason:'again'};
      S.logKeys[key]=1;
      var bl=[0,1].map(function(i){return S.rem[i]?null:label(Math.pow(R.bulbs[i].I,2)*BULB_R/BULB_PR)});
      /* 켜져 있는 전구 수 */
      var lit=0;[0,1].forEach(function(i){if(!S.rem[i]&&Math.pow(R.bulbs[i].I,2)*BULB_R/BULB_PR>.1)lit++});
      return {ok:true,row:{topo:R.topo,name:STAT[R.topo],V:S.V,I:Math.abs(R.Is),rem:S.rem.slice(),lit:lit,bulbs:bl}};
    },
    info:function(){var R=cur();return {V:S.V,closed:S.closed,rem:S.rem.slice(),topo:R.topo,short:R.short,Is:R.Is,A:R.A,Vm:R.Vm,vseries:R.vseries,nWires:S.wires.length,analog:S.analog,ar:R.ar,vr:R.vr,bulbs:R.bulbs,mission:S.mission}},
    take:function(){var e=S.ev;S.ev=[];return e}
  };
  return o;
}

/* ============================================================
   멀티탭 (병렬연결 · 가정 배선)
   ============================================================ */
var APP=[
  {id:'fan',name:'선풍기',I:.3,col:'#64D2FF'},
  {id:'cooker',name:'전기밥솥',I:4.5,col:'#FFD60A'},
  {id:'dryer',name:'헤어드라이어',I:6,col:'#FF6FA8'},
  {id:'heater',name:'전기히터',I:8,col:'#FF9F43'}
];
var LIMIT=15;
function createStrip(){
  var S={ap:APP.map(function(a,i){return {id:a.id,slot:-1,x:230+i*240,y:610,hx:230+i*240,hy:610}}),drag:-1,dx:0,dy:0,t:0,seen:{},over:false,maxT:0,ev:[]};
  var SLOT=[350,500,650,800],SY=250,TRAY=[230,470,710,950],TRY=610,PY=405;
  function total(){var s=0;S.ap.forEach(function(p,i){if(p.slot>=0)s+=APP[i].I});return s}
  function icon(c,i,x,y,on,t,sc){
    var a=APP[i];c.save();c.translate(x,y);c.scale(sc||1,sc||1);
    if(i===0){ /* 선풍기 */
      c.fillStyle='#2b3a4c';c.fillRect(-6,22,12,36);c.beginPath();c.roundRect(-30,56,60,10,5);c.fill();
      c.beginPath();c.arc(0,-6,38,0,6.2832);c.fillStyle='#17222f';c.fill();c.strokeStyle=a.col;c.lineWidth=3;c.stroke();
      c.save();c.rotate(on?t*9:0.4);for(var k=0;k<3;k++){c.rotate(2.0944);c.beginPath();c.ellipse(0,-16,9,17,0,0,6.2832);c.fillStyle='rgba(100,210,255,.75)';c.fill()}c.restore();
    }else if(i===1){ /* 전기밥솥 */
      c.beginPath();c.roundRect(-44,-26,88,62,16);c.fillStyle='#e9eef5';c.fill();c.strokeStyle=a.col;c.lineWidth=3;c.stroke();
      c.beginPath();c.roundRect(-44,-40,88,22,11);c.fillStyle='#b9c4d1';c.fill();
      c.beginPath();c.arc(0,10,8,0,6.2832);c.fillStyle=on?'#30D158':'#6c7a8a';c.fill();
      if(on)for(var s=0;s<3;s++){var yy=-46-((t*30+s*17)%34);c.beginPath();c.arc(-14+s*14,yy,5+s,0,6.2832);c.fillStyle='rgba(255,255,255,'+(.4-((t*30+s*17)%34)/100)+')';c.fill()}
    }else if(i===2){ /* 헤어드라이어 */
      c.beginPath();c.roundRect(-46,-30,70,44,18);c.fillStyle='#17222f';c.fill();c.strokeStyle=a.col;c.lineWidth=3;c.stroke();
      c.beginPath();c.roundRect(-8,10,24,48,8);c.fillStyle='#2b3a4c';c.fill();c.strokeStyle=a.col;c.stroke();
      if(on)for(var w=0;w<3;w++){var wx=28+((t*70+w*22)%50);c.strokeStyle='rgba(255,111,168,'+(.7-((t*70+w*22)%50)/80)+')';c.lineWidth=3;c.beginPath();c.moveTo(wx,-18+w*12);c.lineTo(wx+22,-18+w*12);c.stroke()}
    }else{ /* 전기히터 */
      c.beginPath();c.roundRect(-46,-34,92,76,12);c.fillStyle='#17222f';c.fill();c.strokeStyle=a.col;c.lineWidth=3;c.stroke();
      for(var r=0;r<3;r++){c.strokeStyle=on?'rgba(255,'+(120+Math.sin(t*5+r)*30|0)+',40,.95)':'#5b6877';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-30,-16+r*22);c.lineTo(30,-16+r*22);c.stroke()}
    }
    c.restore();
  }
  var o={W:W,H:H,
    reset:function(){S.ap.forEach(function(p,i){p.slot=-1;p.x=TRAY[i];p.y=TRY});S.drag=-1;S.seen={};S.over=false;S.maxT=0;S.ev=[]},
    step:function(dt){S.t+=dt;var T=total();if(T>S.maxT)S.maxT=T;if(T>LIMIT&&!S.over){S.over=true;S.ev.push('over')}if(T<=LIMIT&&S.over){S.over=false}
      S.ap.forEach(function(p,i){if(i===S.drag)return;var tx=p.slot>=0?SLOT[p.slot]:TRAY[i],ty=p.slot>=0?PY:TRY;p.x+=(tx-p.x)*Math.min(1,dt*10);p.y+=(ty-p.y)*Math.min(1,dt*10)})},
    draw:function(c){
      bg(c);var t=S.t,T=total(),over=T>LIMIT;
      txt(c,'벽의 콘센트 220 V',150,60,'#9fb0c2',24,'center',600);
      c.beginPath();c.roundRect(80,84,140,70,12);c.fillStyle='#e9eef5';c.fill();c.fillStyle='#17222f';c.fillRect(112,108,10,22);c.fillRect(178,108,10,22);
      /* 코드 */
      c.lineCap='round';
      c.strokeStyle=over?('rgba(255,'+(90+Math.sin(t*10)*40|0)+',40,1)'):'#6c8097';c.lineWidth=over?12:9;c.beginPath();c.moveTo(150,154);c.bezierCurveTo(150,230,200,SY,262,SY);c.stroke();
      if(over){c.strokeStyle='rgba(255,140,60,'+(.25+.2*Math.sin(t*10))+')';c.lineWidth=26;c.beginPath();c.moveTo(150,154);c.bezierCurveTo(150,230,200,SY,262,SY);c.stroke()}
      /* 멀티탭 */
      c.beginPath();c.roundRect(262,SY-44,620,88,18);var sg=c.createLinearGradient(0,SY-44,0,SY+44);sg.addColorStop(0,'#e9eef5');sg.addColorStop(1,'#c3ccd8');c.fillStyle=sg;c.fill();c.strokeStyle='rgba(190,215,240,.6)';c.lineWidth=3;c.stroke();
      SLOT.forEach(function(sx,k){c.beginPath();c.roundRect(sx-34,SY-22,68,44,10);c.fillStyle='#2b3a4c';c.fill();c.fillStyle='#0f1a26';c.fillRect(sx-16,SY-8,8,16);c.fillRect(sx+8,SY-8,8,16)});
      /* 전체 전류 */
      txt(c,'멀티탭 코드에 흐르는 전체 전류',690,96,'#E6EDF5',26);
      c.beginPath();c.roundRect(300,110,780,30,15);c.fillStyle='rgba(255,255,255,.08)';c.fill();
      var bw=Math.min(780,780*T/20);c.beginPath();c.roundRect(300,110,Math.max(0,bw),30,15);c.fillStyle=over?'#FF6A3D':'#30D158';c.fill();
      var lx=300+780*LIMIT/20;c.strokeStyle='#FFD60A';c.lineWidth=4;c.beginPath();c.moveTo(lx,100);c.lineTo(lx,152);c.stroke();txt(c,'예) 코드가 견디는 전류 15 A',lx,176,'#FFD60A',20,'center',700);
      txt(c,T.toFixed(1)+' A',1040,96,over?'#FF6A3D':'#7CFFB2',34,'right');
      /* 기구 */
      S.ap.forEach(function(p,i){
        if(p.slot>=0){c.strokeStyle='#6c8097';c.lineWidth=5;c.beginPath();c.moveTo(SLOT[p.slot],SY+22);c.lineTo(SLOT[p.slot],p.y-48);c.stroke()}
      });
      S.ap.forEach(function(p,i){
        var on=p.slot>=0;icon(c,i,p.x,p.y,on,t,1.05);
        txt(c,APP[i].name,p.x,p.y+(on?96:92),'#cfd8e2',22,'center',700);
        if(on){txt(c,APP[i].I.toFixed(1)+' A',p.x,p.y+124,APP[i].col,24,'center',700);txt(c,'220 V',p.x,p.y+150,'#9fb0c2',19,'center',600)}
      });
      if(over)pill(c,'과전류! 코드가 뜨거워져 불이 날 수 있어요',560,322,'#FF6A3D',26);
      txt(c,'기구를 끌어서 멀티탭에 꽂아요 · 꽂은 기구를 끌어 빼도 돼요',560,H-16,'#9fb0c2',22,'center',600);
    },
    down:function(x,y){
      for(var i=S.ap.length-1;i>=0;i--){var p=S.ap[i];if(Math.abs(x-p.x)<70&&Math.abs(y-p.y)<80){S.drag=i;S.dx=x-p.x;S.dy=y-p.y;p.slot=-1;return true}}
      return false;
    },
    move:function(x,y){if(S.drag<0)return;var p=S.ap[S.drag];p.x=x-S.dx;p.y=y-S.dy},
    up:function(){
      if(S.drag<0)return;var p=S.ap[S.drag],best=-1,bd=110;
      SLOT.forEach(function(sx,k){var d=Math.min(Math.hypot(p.x-sx,p.y-PY),Math.hypot(p.x-sx,p.y-SY)*.8,(p.y>SY-60&&p.y<PY+70)?Math.abs(p.x-sx)+10:999);var used=S.ap.some(function(q,j){return j!==S.drag&&q.slot===k});if(!used&&d<bd){bd=d;best=k}});
      p.slot=best;if(best>=0){S.seen[p.id]=true;S.ev.push('plug')}S.drag=-1;
    },
    info:function(){var n=0;S.ap.forEach(function(p){if(p.slot>=0)n++});return {n:n,total:total(),over:total()>LIMIT,seen:Object.keys(S.seen).length,maxT:S.maxT}},
    take:function(){var e=S.ev;S.ev=[];return e}
  };
  o.reset();
  return o;
}

window.EEConn6={createZero:createZero,createRead:createRead,createBuild:createBuild,createStrip:createStrip,solveNet:solveNet,analogDial:analogDial,APP:APP,SC:SC};
})();

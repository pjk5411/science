/* 힘 단원 실험 화면의 「처음으로」 (2026-12-29 점검). 「처음으로」나 「모두 빼기」가 이미 있는 화면은 건드리지 않아요. */
(function(){
  var IDS=['sc-define','sc-arrow','sc-earth','sc-mass','sc-moon','sc-moonmove','sc-slope','sc-fric','sc-bottle','sc-buoy','sc-motion'];
  IDS.forEach(function(id){
    var s=document.getElementById(id); if(!s)return;
    if([].some.call(s.querySelectorAll('button'),function(b){return /처음으로|모두 빼기/.test(b.textContent)}))return;
    var sel=[].slice.call(s.querySelectorAll('button.sel'));   /* 처음에 골라져 있던 단추 */
    /* 처음에 적혀 있던 안내 글 */
    var txt=[].filter.call(s.querySelectorAll('div[id],span[id],p[id],b[id]'),function(x){return !x.querySelector('input,button,svg,canvas,[id]')}).map(function(x){return [x,x.innerHTML]});
    var b=document.createElement('button'); b.type='button'; b.className='btn ghost abs'; b.textContent='처음으로';
    b.style.cssText=(id==='sc-mass'?'right:640px;top:176px;':'right:120px;top:150px;')+'font-size:26px;padding:6px 24px;z-index:3';   /* 질량 화면은 오른쪽 위에 지구·달 단추가 있음 */
    b.addEventListener('click',function(e){
      e.stopPropagation();
      sel.forEach(function(x){x.click()});
      [].forEach.call(s.querySelectorAll('input[type=range]'),function(i){i.value=i.defaultValue;i.dispatchEvent(new Event('input',{bubbles:true}))});
      var clr=s.querySelector('#pullReset'); if(clr)clr.click();
      var o=s._sim||{}; if(o.leave)o.leave();
      txt.forEach(function(t){t[0].innerHTML=t[1]});
      if(o.enter)o.enter();
      b.blur();
    });
    s.appendChild(b);
  });
})();

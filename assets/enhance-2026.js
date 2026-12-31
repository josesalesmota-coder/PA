/* Carambeí Clínico · chip do paciente pediátrico (mostra peso/idade ao rolar) */
(function(){
  var chip=document.createElement('button');chip.id='cc-patient-chip';chip.type='button';
  chip.setAttribute('aria-label','Voltar aos dados do paciente');
  function attach(){ if(!document.body.contains(chip)) document.body.appendChild(chip); }
  function read(){
    var panel=document.querySelector('.pediatric-page .patient-panel');
    if(!panel){chip.classList.remove('is-visible');return;}
    var ins=panel.querySelectorAll('input');
    var w=ins[0]&&ins[0].value.trim(), a=ins[1]&&ins[1].value.trim();
    var unitSel=panel.querySelector('[role=combobox], select');
    var unit=(unitSel&&/ano/i.test(unitSel.textContent||unitSel.value||''))?'anos':'meses';
    var r=panel.getBoundingClientRect(); var hidden=r.bottom<60||r.top>window.innerHeight;
    if(w&&hidden){chip.innerHTML='Paciente: <b>'+w+' kg</b>'+(a?' · <b>'+a+' '+unit+'</b>':'');chip.classList.add('is-visible');}
    else chip.classList.remove('is-visible');
  }
  chip.addEventListener('click',function(){var p=document.querySelector('.pediatric-page .patient-panel');if(p){p.scrollIntoView({behavior:'smooth',block:'start'});var i=p.querySelector('input');if(i)setTimeout(function(){i.focus({preventScroll:true})},350);}});
  var t;function sched(){clearTimeout(t);t=setTimeout(read,80);}
  function init(){attach();read();window.addEventListener('scroll',sched,{passive:true});document.addEventListener('input',sched,true);window.addEventListener('popstate',sched);new MutationObserver(sched).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* Carambeí Clínico · r2612k: menu lateral recolhível e aviso de falta de internet */
(function(){
  var KEY='cc-rail', root=document.documentElement;
  function stored(){try{return localStorage.getItem(KEY)==='1';}catch(e){return false;}}
  function save(v){try{localStorage.setItem(KEY,v?'1':'0');}catch(e){}}
  if(stored())root.classList.add('cc-rail');
  var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  function titles(){
    var on=root.classList.contains('cc-rail');
    document.querySelectorAll('.app-navigation .nav-item').forEach(function(b){
      if(on){var t=(b.querySelector('.nav-full-label')||b).textContent.trim();if(t)b.setAttribute('title',t);}
      else if(b.hasAttribute('title')&&b.getAttribute('data-cc-title')!=='keep'){b.removeAttribute('title');}
    });
  }
  function sync(btn){
    var on=root.classList.contains('cc-rail');
    btn.setAttribute('aria-pressed',on?'true':'false');
    btn.setAttribute('aria-label',on?'Expandir menu':'Recolher menu');
    btn.title=on?'Expandir menu':'Recolher menu';
    btn.querySelector('span').textContent=on?'Expandir':'Recolher menu';
  }
  function mount(){
    var nav=document.querySelector('.app-navigation');
    if(!nav||document.getElementById('cc-rail-toggle'))return;
    var btn=document.createElement('button');btn.type='button';btn.id='cc-rail-toggle';
    btn.innerHTML=ICON+'<span></span>';
    sync(btn);
    btn.addEventListener('click',function(){
      var on=!root.classList.contains('cc-rail');
      root.classList.toggle('cc-rail',on);save(on);sync(btn);titles();
    });
    var host=nav.querySelector('.navigation-utilities')||nav;
    host.appendChild(btn);
    titles();
  }
  /* aviso discreto quando o aparelho fica sem internet (o site continua usável pelo que já foi aberto) */
  var bar=document.createElement('div');bar.id='cc-offline';bar.setAttribute('role','status');bar.setAttribute('aria-live','polite');
  bar.textContent='Sem internet. Telas já abertas continuam funcionando.';
  function net(){
    if(!document.body.contains(bar))document.body.appendChild(bar);
    bar.classList.toggle('is-on',navigator.onLine===false);
  }
  function init(){
    mount();net();
    window.addEventListener('online',net);window.addEventListener('offline',net);
    var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){mount();titles();},120);}).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

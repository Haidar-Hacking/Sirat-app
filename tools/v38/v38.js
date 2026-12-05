/*V38-START*/
(function(){
var st=document.createElement('style');st.id='v38css';st.textContent=__CSS__;document.head.appendChild(st);
document.documentElement.classList.add('v38');

/* ١) صلاة الليل صارت داخل «النوافل» بدل ما تتكرر */
for(var i=TOOLS.length-1;i>=0;i--)if(TOOLS[i][0]==='nightprayer')TOOLS.splice(i,1);
TOOLS.forEach(function(t){if(t[0]==='nawafil'){t[1]='النوافل وصلاة الليل';t[2]='النوافل اليومية وصلاة الليل خطوة بخطوة';}});
var _v38Naw=renderNawafil;
renderNawafil=function(){
  _v38Naw();
  var secs=view.querySelectorAll('section.card'),last=secs[secs.length-1];
  if(last)last.insertAdjacentHTML('beforeend','<button type="button" class="qb v-np" data-gotab="nightprayer">صلاة الليل خطوة بخطوة</button>');
};

/* ٢) «المزيد» مقسّم لمجموعات واضحة */
var V_GRP=[['العبادة اليومية',['times','qibla','tasbih','nawafil','taqibat']],['الأسبوع والمناسبات',['weekdays','jumua','cal']],['حسابي والتطبيق',['fav','settings']]];
renderMore=function(){
  var by={},used={},o='<div class="vhead"><h2>المزيد</h2><p>كل أدوات '+APP_NAME+' في مكان واحد</p></div>',n=0;
  TOOLS.forEach(function(t){by[t[0]]=t;});
  function btn(t){return '<button type="button" class="tool" '+(t[4]?'data-xo="'+t[4]+'"':'data-gotab="'+t[0]+'"')+' style="--i:'+(n++)+'"><span class="htic">'+toolIc(t[3])+'</span><span class="ttx"><b>'+t[1]+'</b><span>'+t[2]+'</span></span><svg class="tchev" width="18" height="18" aria-hidden="true"><use href="#cl"></use></svg></button>';}
  var rest=TOOLS.filter(function(t){return !V_GRP.some(function(g){return g[1].indexOf(t[0])>=0;});});
  V_GRP.forEach(function(g,gi){
    var items=g[1].map(function(id){return by[id];}).filter(Boolean);
    if(gi===V_GRP.length-1)items=items.concat(rest);
    if(!items.length)return;
    o+='<section class="v-grp"><h3>'+g[0]+'</h3><div class="tools">'+items.map(btn).join('')+'</div></section>';
  });
  view.innerHTML=o;
};

/* ٣) أقسام الأدعية: «الأدعية» تعرض كل الأدعية، وحذف الأقسام المكررة
   («اليوم» موجود في الرئيسية، و«أدعية الأيام» في أعمال أيام الأسبوع، و«المفضلة» في المزيد) */
(function(){
  for(var j=LIB_CATS.length-1;j>=0;j--){var c=LIB_CATS[j][0];if(c==='days'||c==='fav'||c==='home')LIB_CATS.splice(j,1);}
  LIB_CATS.forEach(function(c){if(c[0]==='dua')c[0]='alldua';});
  var a=-1,b=-1;LIB_CATS.forEach(function(c,k){if(c[0]==='alldua')a=k;if(c[0]==='ziyarat')b=k;});
  if(a>b&&b>=0){var x=LIB_CATS.splice(a,1)[0];LIB_CATS.splice(b,0,x);}
  LIB_CN.alldua='الأدعية';
})();

/* ٤) الرئيسية: بلا عدّاد إنجاز ميت، وبلا أزرار تكرر الشريط السفلي */
var V_QUICK=[['qibla','القبلة',HICON.qibla],['tasbih','المسبحة',HICON.tasbih],['cal','التقويم','<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M9 4v3M15 4v3"/>'],['taqibat','التعقيبات','<path d="M6.5 4h11a1 1 0 0 1 1 1v15h-12a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M9 8.5h6M9 12h6M9 15.5h3.5"/>']];
function vIcon(lbl){
  var I=typeof LIB_IC==='object'?LIB_IC:{};
  if(/زيارة/.test(lbl))return I.ziyarat||HICON.dua;
  if(/صلاة|نماز/.test(lbl))return RUG_IC.replace(/^<svg[^>]*>|<\/svg>$/g,'');
  if(/أعمال|الليلة|ليلة/.test(lbl))return I.amaal||HICON.dua;
  return I.dua||HICON.dua;
}
function vPrayHero(d,hp){
  var c=CITIES[cityIdx],dt=iraqDate(Date.now()),t=prayerTimes(dt[0],dt[1],dt[2],c[1],c[2],TZ()),np=nextPrayer();
  var S=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['maghrib','المغرب'],['midnight','منتصف الليل']];
  var o='<section class="v-top">'
    +'<svg class="v-wm" aria-hidden="true"><use href="#rqlogo"></use></svg>'
    +'<div class="vt-row"><span class="vt-greet">'+greet()+'</span><button type="button" class="vt-city" data-gotab="times"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>'+esc(String(c[0]).replace(/^📍\s*/,''))+'</button></div>'
    +'<b class="vt-wd">'+WD[d.getDay()]+'</b>'
    +'<span class="vt-date">'+(hp.day?ar(hp.day)+' '+HM[hp.month-1]+' '+ar(hp.year)+' هـ':'')+'<i></i>'+gDate(d)+' م</span>';
  var today=occOf(d);
  if(today.length)o+='<div class="vt-occ"><span>مناسبة اليوم</span>'+today.map(function(x){return '<b>'+esc(x[0])+'</b>';}).join('')+'</div>';
  if(np){
    var left=np.ms-Date.now(),prevH=null;
    for(var i=S.length-1;i>=0;i--){var hh=t[S[i][0]];if(isFinite(hh)&&hh<np.h-left/3600000+1e-6){prevH=hh;break;}}
    var nowH=np.h-left/3600000,span=prevH==null?6:(np.h-prevH),pct=Math.max(3,Math.min(100,Math.round((1-(np.h-nowH)/(span||1))*100)));
    o+='<div class="vt-next"><div><span class="vt-k">'+(np.key==='sunrise'?'الشروق القادم':'الصلاة القادمة')+'</span><b class="vt-n">'+np.name+'</b><span class="vt-t">'+t12(np.h)+'</span></div>'
      +'<div class="vt-left"><span>بعد</span><b id="vtcd">'+leftTxt(left)+'</b></div></div>'
      +'<div class="vt-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'" aria-label="الوقت حتى الصلاة القادمة"><i style="--w:'+pct+'%"></i></div>';
  }
  o+='<div class="vt-strip">'+S.map(function(s){var h=t[s[0]];var on=np&&np.key===s[0]&&iraqDate(np.ms).join('-')===dt.join('-');return '<div class="vt-p'+(on?' on':'')+'"><span>'+s[1]+'</span><b>'+(isFinite(h)?t12(h).replace(/ [صم]$/,''):'—')+'</b></div>';}).join('')+'</div>'
    +'<button type="button" class="vt-all" data-gotab="times">كل الأوقات والإمساكية</button>';
  return o+'</section>';
}
function vHome(){
  var d=parseKey(state.today),hp=hparts(d);
  var rows=[].slice.call(view.querySelectorAll('.hlibc .hlib')).map(function(b){
    var i=b.querySelector('i'),t=b.querySelector('b');var lbl=i?i.textContent:'';
    return '<button type="button" class="v-key" data-libgo="'+b.getAttribute('data-libgo')+'"><span class="v-kic"><svg viewBox="0 0 24 24" aria-hidden="true">'+vIcon(lbl+' '+(t?t.textContent:''))+'</svg></span><span class="v-ktx"><i>'+esc(lbl)+'</i><b>'+esc(t?t.textContent:'')+'</b></span><svg class="v-kch" width="18" height="18" aria-hidden="true"><use href="#cl"></use></svg></button>';
  });
  var o=vPrayHero(d,hp);
  o+='<nav class="v-quick" aria-label="اختصارات">'+V_QUICK.map(function(t,i){return '<button type="button" class="v-q" data-gotab="'+t[0]+'" style="--i:'+i+'"><span class="htic">'+toolIc(t[2])+'</span>'+t[1]+'</button>';}).join('')+'</nav>';
  var bm=(typeof MUS!=='undefined'&&MUS.bm)?MUS.bm:null;
  if(bm&&typeof qload==='function'&&qload()&&QD.m[bm.s-1])o+='<button type="button" class="v-cont" data-gotab="mus"><span class="v-kic"><svg viewBox="0 0 24 24" aria-hidden="true">'+HICON.mus+'</svg></span><span class="v-ktx"><i>تابع القراءة</i><b>سورة '+QD.m[bm.s-1][0]+'، آية '+ar(bm.a)+'</b></span><svg class="v-kch" width="18" height="18" aria-hidden="true"><use href="#cl"></use></svg></button>';
  if(rows.length)o+='<section class="v-sec"><h3>مفاتيح اليوم</h3><div class="v-keys">'+rows.join('')+'</div></section>';
  var nx=occNext(d,400);
  if(nx)o+='<section class="v-occ"><div class="vo-n"><b>'+ar(nx.i)+'</b><span>'+(nx.i===1?'يوم':(nx.i===2?'يومين':(nx.i<=10?'أيام':'يوماً')))+'</span></div><div class="vo-tx"><span>المناسبة القادمة</span>'+nx.o.map(function(x){return '<b>'+esc(x[0])+'</b>';}).join('')+'<i>'+hStr(nx.d)+'</i></div></section>';
  try{var hd=hdPick();o+='<section class="v-hd" role="button" tabindex="0" data-hdopen="1"><span class="vh-q" aria-hidden="true">❝</span><h3>حديث اليوم</h3><p>«'+esc(hd.t)+'»</p><span class="vh-s">'+esc(hd.s)+' · '+esc(hdSrc(hd))+'</span></section>';}catch(e){}
  view.innerHTML=o;
  var bar=view.querySelector('.vt-bar i');if(bar)requestAnimationFrame(function(){requestAnimationFrame(function(){bar.classList.add('go');});});
}
setInterval(function(){
  var el=document.getElementById('vtcd');if(!el||state.tab!=='home')return;
  var np=nextPrayer();if(!np)return;
  var n=view.querySelector('.vt-n');
  if(n&&n.getAttribute('data-k')==null)n.setAttribute('data-k',np.key);
  if(n&&n.getAttribute('data-k')!==np.key){render();return;}
  el.textContent=leftTxt(np.ms-Date.now());
},20000);

/* ٥) التقويم: حذف إحصاءات الإنجاز القديمة اللي صارت دائماً صفر */
function vCal(){
  view.querySelectorAll('.tiles,.legend').forEach(function(e){e.remove();});
  view.querySelectorAll('.stats').forEach(function(e){var s=e.closest('section');if(s)s.remove();});
  view.querySelectorAll('.day.s1,.day.s2,.day.s3').forEach(function(e){e.classList.remove('s1','s2','s3');});
}

/* ٦) صفحة الأدعية: حذف زرّي «إظهار الكل» وبطاقة الأوقات المكررة */
function vDua(){
  view.querySelectorAll('.allbtns').forEach(function(e){e.remove();});
  var s=view.querySelector('select[data-city]');if(s){var c=s.closest('section');if(c)c.remove();}
}

var _v38R=render;
render=function(){
  if(state.tab==='day'){state.tab='dua';LIB.open=null;LIB.q='';LIB.cat='alldua';}
  if(state.tab==='dua'&&LIB.cat==='home')LIB.cat='alldua';
  _v38R();
  try{
    if(state.tab==='home')vHome();
    else if(state.tab==='cal')vCal();
    else if(state.tab==='dua')vDua();
    else if(state.tab==='settings'){var s=view.querySelector('select[data-city]');if(s){var c=s.closest('section');if(c)c.remove();}
      if(typeof SIRAT_FA!=='undefined'&&!SIRAT_FA){var lg=view.querySelector('.nu-lg');if(lg){var cs=lg.closest('section');if(cs)cs.remove();}}
      vIconCard();}
  }catch(e){try{console.warn('v38r',e&&e.stack)}catch(_){}}
};

/* ٧) الأزرار: أيقونة لكل زر مهم + موجة لمس على كل الأزرار */
var V_ICSEL='[data-libshare],[data-libauto],[data-qback],[data-qbon],[data-qbgeo],[data-tmgeo],[data-tsr],[data-tsxadd],[data-qpage],[data-qnav],[data-khs],[data-hdclose],.tsdel,[data-qa="bm"],[data-qbmx],[data-gotab="mus"],[data-kho]';
function vBtns(root){
  (root||document).querySelectorAll('.qb').forEach(function(b){
    if(b.classList.contains('vi'))return;
    if(b.matches(V_ICSEL)&&!b.querySelector('svg'))b.classList.add('vi');
  });
}
new MutationObserver(function(){vBtns(view);}).observe(view,{childList:true,subtree:true});
vBtns(document);
document.addEventListener('pointerdown',function(e){
  if(RM||!e.target.closest)return;
  if(e.target.closest('.htile,.qb,.chk,.tab,.segb,.mb,.occ-i,.qs,.icon,.hn-go,.updgo,.day,.khr,.pal,.qcont,.qlisten'))return;
  var t=e.target.closest('.v-q,.v-key,.v-cont,.libchip,.librow,.tool,.vt-city,.vt-all,.gdb,.gdtry,.gdchip,.tsbtn,.nu-lo,.hlib,.v-hd,.v-occ');if(!t)return;
  var r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*1.25,s=document.createElement('span');
  t.classList.add('ripc');s.className='rip';
  s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  t.appendChild(s);setTimeout(function(){s.remove();},700);
},{passive:true});

/* ٨) مؤشر التبويب: حبة تغطي الزر النشط كله وتنزلق بينه */
if(typeof moveInd==='function'){
  moveInd=function(){
    if(!TAB_IND)return;
    var act=TABS_EL.querySelector('.tab[aria-selected="true"]');if(!act){TAB_IND.style.opacity='0';return;}
    var wr=TABS_EL.querySelector('.wrap').getBoundingClientRect(),bnav=window.innerWidth<=760;
    TABS_EL.classList.toggle('bnav',bnav);
    var r=act.getBoundingClientRect(),x=r.left-wr.left,y=r.top-wr.top;
    TAB_IND.style.width=r.width+'px';TAB_IND.style.height=r.height+'px';
    TAB_IND.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';TAB_IND.style.opacity='';
  };
  setTimeout(moveInd,60);
}

/* ٩) كل أدعية وزيارات مفاتيح الجنان والباقيات الصالحات: قسم جديد وقوائم مقسّمة */
(function(){
  if(!LIB_CATS.some(function(c){return c[0]==='baqiyat';})){
    var k=-1;LIB_CATS.forEach(function(c,i){if(c[0]==='amaal')k=i;});
    LIB_CATS.splice(k>=0?k+1:LIB_CATS.length,0,['baqiyat','الباقيات الصالحات']);
  }
  LIB_CN.baqiyat='الباقيات الصالحات';
  if(typeof LIB_IC==='object')LIB_IC.baqiyat='<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>';
  var _vList=libListHTML;
  libListHTML=function(cat){
    if(cat!=='ziyarat'&&cat!=='baqiyat')return _vList(cat);
    var items=libFind(function(x){return x.c===cat;}),groups=[],by={};
    items.forEach(function(x){var g=x.grp||(cat==='ziyarat'?'الزيارات المختارة':'');if(!by[g]){by[g]=[];groups.push(g);}by[g].push(x);});
    if(!items.length)return '<section class="card"><p class="hint">لا يوجد محتوى هنا.</p></section>';
    var o='<p class="libcount">'+ar(items.length)+(cat==='ziyarat'?' زيارة وعملاً':' دعاءً وعملاً')+'</p>';
    groups.forEach(function(g,i){
      o+='<details class="card vgrp"'+(i===0?' open':'')+'><summary class="sec vgs"><span>'+esc(g||LIB_CN[cat])+'</span><small>'+ar(by[g].length)+'</small></summary><div class="librows">'+by[g].map(function(x){return libRow(x,'');}).join('')+'</div></details>';
    });
    return o;
  };
  var _vAll=libListHTML;
  libListHTML=function(cat){
    var h=_vAll(cat);
    return h;
  };
})();

/* ١٠) لون خلفية الشعار يتبع لون التطبيق، وأيقونة التطبيق في أندرويد تتغير معه */
var V_LG={"0": {"t": "#21598F", "b": "#0D2A48", "m1": "#F6DE97", "m2": "#C79A3B", "m3": "#EFE5CC"}, "1": {"t": "#3761D2", "b": "#13234E", "m1": "#F6DE97", "m2": "#C79A3B", "m3": "#EFE5CC"}, "3": {"t": "#8840C8", "b": "#32174A", "m1": "#F6DE97", "m2": "#C79A3B", "m3": "#EFE5CC"}, "4": {"t": "#2DA2F8", "b": "#063D65", "m1": "#F6DE97", "m2": "#C79A3B", "m3": "#EFE5CC"}, "6": {"t": "#148D71", "b": "#083329", "m1": "#F6DE97", "m2": "#C79A3B", "m3": "#EFE5CC"}};
function vLogoPal(i){
  var c=V_LG[String(i)]||V_LG['0'],r=document.documentElement.style;
  r.setProperty('--lgT',c.t);r.setProperty('--lgB',c.b);r.setProperty('--lgM1',c.m1);r.setProperty('--lgM2',c.m2);r.setProperty('--lgM3',c.m3);
}
if(typeof setPal==='function'){
  var _vSetPal=setPal;
  setPal=function(i){
    _vSetPal(i);
    var cur=+(document.documentElement.getAttribute('data-pal')||0);
    vLogoPal(cur);
  };
  vLogoPal(+(document.documentElement.getAttribute('data-pal')||0));
}
})();

/* ===== 11. لوحة مخفية: ١٠ ضغطات على الشعار + رمز ← إخفاء/إظهار الفارسية على هذا الجهاز ===== */
(function(){
  var n=0,last=0;
  function lsG(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsS(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}}
  function close(){var m=document.getElementById('vfa');if(m)m.remove();}
  function panel(){
    var m=document.getElementById('vfa');if(!m)return;
    var off=lsG('sirat:fa-off')==='1';
    m.querySelector('.vfa-b').innerHTML='<h3>إعدادات هذا الجهاز</h3>'
      +'<p>اللغة الفارسية الآن: <b>'+(off?'مخفية':'ظاهرة')+'</b></p>'
      +'<button type="button" class="qb vfa-go">'+(off?'إظهار اللغة الفارسية':'إخفاء اللغة الفارسية')+'</button>'
      +'<button type="button" class="qb vfa-x">إغلاق</button>'
      +'<small>يطبَّق على هذا الجهاز فقط</small>';
    m.querySelector('.vfa-go').onclick=function(){
      if(off){lsS('sirat:fa-off',null);}else{lsS('sirat:fa-off','1');if(lsG('sirat:lang')==='fa')lsS('sirat:lang','ar');}
      location.reload();
    };
    m.querySelector('.vfa-x').onclick=close;
  }
  function open(){
    if(document.getElementById('vfa'))return;
    var m=document.createElement('div');m.id='vfa';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('data-nofa','1');
    m.innerHTML='<div class="vfa-b"><h3>أدخل الرمز</h3><input type="password" inputmode="numeric" autocomplete="off" aria-label="الرمز"><p class="vfa-e" hidden>الرمز غير صحيح</p>'
      +'<button type="button" class="qb vfa-ok">دخول</button><button type="button" class="qb vfa-x">إلغاء</button></div>';
    document.body.appendChild(m);
    var i=m.querySelector('input');setTimeout(function(){i.focus();},50);
    function chk(){if(i.value===SIRAT_FA_CODE)panel();else{m.querySelector('.vfa-e').hidden=false;i.value='';i.focus();}}
    m.querySelector('.vfa-ok').onclick=chk;
    i.onkeydown=function(e){if(e.key==='Enter')chk();};
    m.querySelector('.vfa-x').onclick=close;
    m.addEventListener('click',function(e){if(e.target===m)close();});
  }
  document.addEventListener('click',function(e){
    if(!e.target.closest||!e.target.closest('svg.rqlogo'))return;
    var t=Date.now();n=(t-last<1500)?n+1:1;last=t;
    if(n>=10){n=0;open();}
  });
})();


/* ===== 12. أيقونة التطبيق: اختيار منفصل عن لون التطبيق (أندرويد فقط) ===== */
var V_ICC={0:{t:'#21598F',b:'#0D2A48'},1:{t:'#3761D2',b:'#13234E'},3:{t:'#8840C8',b:'#32174A'},4:{t:'#2DA2F8',b:'#063D65'},6:{t:'#148D71',b:'#083329'}};
var V_ICN=[[0,'العتبة'],[1,'الملكي'],[3,'البنفسجي'],[4,'السماوي'],[6,'الزمردي']];
function vIconCur(){var v=null;try{v=localStorage.getItem('sirat:icon');}catch(e){}
  if(v==null)v=document.documentElement.getAttribute('data-pal')||'0';return +v;}
var V_ICSVG="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><linearGradient id=\"lgBg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#21598F\"/><stop offset=\"1\" stop-color=\"#0D2A48\"/></linearGradient><linearGradient id=\"lgGd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F6DE97\"/><stop offset=\"1\" stop-color=\"#C79A3B\"/></linearGradient><radialGradient id=\"lgGlow\" cx=\".5\" cy=\".42\" r=\".55\"><stop offset=\"0\" stop-color=\"#5FA3D6\" stop-opacity=\".40\"/><stop offset=\"1\" stop-color=\"#5FA3D6\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"100\" height=\"100\" fill=\"url(#lgBg)\"/><rect width=\"100\" height=\"100\" fill=\"url(#lgGlow)\"/><g transform=\"translate(-5.910 -0.112) scale(0.22351)\"><path fill=\"#EFE5CC\" d=\"M134.2 337.9 C134.1 337.7 134.0 334.4 134.0 330.5 C133.9 324.0 134.0 323.4 134.4 323.1 C135.0 322.6 230.5 322.6 231.1 323.1 C231.5 323.4 231.6 324.0 231.5 330.4 C231.5 335.7 231.4 337.5 231.1 337.7 C230.7 338.1 134.6 338.3 134.2 337.9 Z M235.6 312.8 C229.2 312.7 228.5 312.7 228.2 312.3 C227.8 311.9 227.8 307.4 227.7 263.1 C227.7 236.3 227.6 214.2 227.6 214.1 C227.5 213.9 227.3 213.8 227.0 213.8 C226.5 213.8 225.9 214.2 222.5 216.9 C221.3 217.8 219.5 219.2 218.4 220.0 C217.4 220.8 215.6 222.0 214.6 222.8 C213.5 223.6 211.9 224.8 211.0 225.4 C205.2 229.3 192.6 241.1 189.0 245.8 C185.8 249.9 183.0 255.2 181.9 259.2 C181.4 260.8 181.7 260.8 172.8 260.8 C166.7 260.8 164.5 260.7 164.3 260.4 C163.9 260.0 163.9 259.1 164.5 256.6 C165.2 253.4 165.8 251.8 167.5 248.1 C167.7 247.6 168.1 246.8 168.2 246.5 C168.4 246.2 168.6 245.7 168.7 245.5 C168.9 245.3 169.5 244.1 170.2 242.9 C172.5 238.9 174.3 236.7 178.4 232.2 C181.6 228.7 186.8 223.8 190.2 221.2 C193.3 218.8 198.3 215.0 200.0 213.8 C200.7 213.3 201.7 212.5 202.2 212.1 C202.7 211.7 204.8 210.2 206.8 208.7 C210.4 206.1 214.5 203.2 216.8 201.4 C217.6 200.9 218.8 200.1 219.5 199.5 C222.2 197.8 223.6 196.6 225.5 195.0 C226.5 194.1 228.7 192.3 230.2 190.9 C234.7 187.2 240.0 181.6 242.5 177.9 C243.9 175.8 244.1 175.6 244.6 176.0 C244.9 176.3 245.0 185.5 245.0 244.2 C245.0 298.6 244.9 312.2 244.7 312.4 C244.2 312.8 243.0 312.9 235.6 312.8 Z M134.2 312.4 C133.8 311.9 133.9 298.1 134.3 297.6 C134.5 297.3 135.2 297.2 136.5 297.3 C137.8 297.3 138.6 297.2 138.8 297.1 C139.0 296.9 138.8 296.0 138.0 293.6 C137.5 291.8 137.0 290.2 137.0 289.9 C137.0 289.7 136.8 288.5 136.5 287.3 C135.4 282.2 134.9 276.6 134.9 268.3 C134.9 260.1 135.2 257.5 136.6 252.1 C137.3 249.3 139.6 242.4 140.5 240.4 C143.5 234.0 148.9 225.3 153.4 220.1 C154.1 219.3 154.9 218.2 155.3 217.8 C156.1 216.6 163.7 209.0 165.2 207.8 C165.8 207.3 167.5 205.9 169.0 204.6 C173.0 201.1 174.4 200.0 178.4 197.0 C180.4 195.4 182.7 193.7 183.4 193.1 C184.1 192.6 185.8 191.4 187.0 190.5 C188.3 189.6 189.8 188.5 190.3 188.1 C190.9 187.7 193.0 186.2 195.0 184.9 C198.3 182.6 200.4 181.2 202.3 179.9 C206.6 176.8 216.4 168.3 220.5 164.1 C224.9 159.6 229.3 153.6 232.1 148.5 C234.5 143.9 234.9 143.1 235.5 141.6 C235.8 140.8 236.2 140.0 236.3 139.9 C236.5 139.6 238.1 135.6 238.7 133.6 C239.0 132.8 239.4 131.7 239.6 131.2 C239.8 130.7 240.0 130.0 240.0 129.7 C240.0 129.4 240.2 128.6 240.5 127.9 C241.1 126.4 242.7 120.6 243.0 119.0 C243.2 118.4 243.4 117.3 243.6 116.5 C244.8 111.8 245.6 107.5 246.5 100.9 C246.8 98.6 247.2 96.7 247.4 96.5 C248.3 95.5 248.4 96.0 248.4 120.6 L248.4 144.4 L248.9 145.3 L249.5 146.2 L248.6 148.9 C248.1 150.4 247.4 152.1 247.0 152.8 C246.6 153.4 246.2 154.2 246.1 154.5 C246.0 154.9 245.7 155.4 245.5 155.7 C245.2 156.0 245.0 156.4 245.0 156.5 C245.0 157.2 240.2 164.7 237.9 167.7 C237.3 168.4 236.5 169.5 236.1 170.0 C233.2 173.8 226.5 180.2 218.8 186.4 C215.7 188.9 211.0 192.5 209.8 193.2 C209.5 193.5 207.1 195.3 204.5 197.3 C201.8 199.3 199.0 201.3 198.2 201.8 C197.5 202.3 196.1 203.3 195.1 204.0 C194.2 204.7 192.7 205.7 191.9 206.3 C191.1 206.9 188.2 209.1 185.5 211.2 C178.1 217.1 171.0 224.2 166.0 230.8 C165.3 231.7 164.5 232.7 164.2 233.1 C160.5 237.7 155.2 248.6 153.8 254.6 C152.8 259.1 151.7 268.6 152.1 270.1 C152.2 270.7 152.4 270.7 155.2 270.9 C156.8 271.0 168.6 271.0 181.4 271.0 C206.4 270.9 205.7 270.8 208.8 272.2 C210.8 273.1 213.3 274.9 214.1 276.0 C214.5 276.6 215.1 277.4 215.4 277.7 C215.7 278.1 216.0 278.6 216.0 278.9 C216.0 279.1 216.2 279.6 216.3 279.9 C216.5 280.3 216.9 281.5 217.1 282.6 C217.5 284.3 217.5 285.9 217.4 298.2 C217.4 309.1 217.3 312.0 217.0 312.4 C216.7 312.7 212.8 312.8 175.6 312.8 C139.1 312.8 134.5 312.7 134.2 312.4 Z M199.7 292.8 C199.8 287.8 199.6 286.6 198.6 286.2 C198.2 286.1 189.5 286.0 176.4 286.0 C158.7 286.0 154.8 286.1 154.4 286.3 C153.9 286.7 153.9 286.8 154.5 289.4 C154.7 290.9 155.2 293.1 155.4 294.3 C155.6 295.5 156.0 296.7 156.2 296.9 C156.5 297.2 159.7 297.2 178.1 297.2 L199.6 297.1 L199.7 292.8 Z\"/><path fill=\"url(#lgGd)\" d=\"M241.2 337.8 C241.1 337.7 241.0 334.4 241.0 330.5 C241.0 323.8 241.0 323.3 241.4 323.2 C241.7 323.1 243.5 323.1 245.5 323.1 C248.7 323.1 249.4 323.0 250.7 322.5 C252.5 321.8 254.0 320.4 254.8 318.6 L255.4 317.4 L255.5 294.4 C255.5 281.4 255.6 271.2 255.8 271.0 C255.9 270.7 257.2 270.6 263.8 270.7 C269.3 270.8 271.7 270.9 271.8 271.1 C271.9 271.2 272.0 277.1 272.0 284.0 C272.0 294.6 272.1 296.7 272.4 297.1 C272.7 297.6 273.0 297.6 277.3 297.6 C280.2 297.5 281.9 297.4 282.2 297.2 C282.4 297.0 282.5 294.6 282.5 284.0 C282.5 271.9 282.5 271.0 282.9 270.8 C283.2 270.7 287.0 270.7 291.5 270.8 L299.6 270.9 L299.8 273.1 C299.9 275.8 300.1 275.9 301.9 274.8 C303.8 273.7 304.2 273.5 305.9 272.9 C308.3 272.0 311.7 271.3 314.5 271.0 C316.0 270.8 324.1 270.7 336.6 270.8 L356.4 270.9 L358.0 271.5 C361.6 272.8 363.6 274.5 365.0 277.3 C366.5 280.5 366.5 280.7 366.5 297.1 C366.5 305.3 366.5 312.1 366.4 312.3 C366.3 312.4 349.8 312.5 319.6 312.5 C279.7 312.5 272.8 312.5 272.5 312.8 C272.1 313.3 271.8 315.0 271.8 316.9 C271.7 319.5 270.7 323.3 269.2 326.5 C267.8 329.3 265.6 331.6 262.4 333.6 C259.4 335.5 253.4 337.3 249.5 337.6 C246.0 337.9 241.3 338.0 241.2 337.8 Z M272.6 337.5 C272.5 337.3 273.4 336.2 274.7 334.9 C277.8 331.8 279.4 329.1 280.6 325.1 C280.9 324.3 281.2 323.5 281.3 323.3 C281.6 322.9 365.3 322.8 366.0 323.3 C366.5 323.5 366.5 323.9 366.5 330.5 C366.5 335.9 366.4 337.5 366.2 337.6 C366.0 337.7 344.9 337.8 319.3 337.8 C280.5 337.9 272.7 337.8 272.6 337.5 Z M349.0 297.0 C349.5 296.5 349.7 293.6 349.6 289.0 C349.6 286.8 349.5 286.4 349.1 286.1 C348.7 285.8 345.2 285.7 328.5 285.8 C308.6 285.9 308.3 285.9 306.4 286.5 C304.6 287.0 302.6 287.9 301.8 288.5 C301.6 288.7 301.1 289.3 300.7 289.9 C300.0 290.9 299.9 291.3 299.7 293.8 C299.5 296.2 299.6 296.6 299.9 297.0 C300.3 297.5 301.4 297.5 324.4 297.5 C347.5 297.5 348.5 297.5 349.0 297.0 Z M256.1 260.2 L255.5 260.0 L255.5 218.0 C255.5 177.0 255.5 176.0 256.0 176.0 C256.3 176.0 257.3 177.0 258.7 178.8 C261.0 181.7 264.3 185.2 267.4 188.0 C270.0 190.4 277.6 196.7 280.1 198.6 C283.5 201.1 287.7 204.0 290.4 205.9 C291.8 206.8 294.6 208.9 296.6 210.4 C298.7 212.0 301.6 214.2 303.0 215.3 C311.0 221.3 316.5 226.0 320.3 230.0 C324.9 234.9 328.6 239.7 330.5 243.5 C331.0 244.4 331.4 245.3 331.5 245.5 C332.5 247.4 334.1 251.3 334.9 253.8 C336.0 257.7 336.5 259.8 336.2 260.2 C336.0 260.4 334.4 260.5 328.1 260.5 C321.0 260.5 320.3 260.5 319.8 260.1 C319.5 259.8 318.9 258.6 318.5 257.5 C317.1 253.4 312.9 246.1 309.9 242.7 C307.8 240.3 296.6 230.1 293.1 227.5 C288.7 224.2 286.1 222.2 282.7 219.6 C281.3 218.5 278.9 216.8 277.5 215.7 C276.1 214.6 274.5 213.5 274.0 213.1 C273.6 212.7 273.0 212.4 272.7 212.4 L272.1 212.4 L272.1 236.2 C272.0 254.9 271.9 260.0 271.7 260.1 C271.0 260.3 256.6 260.4 256.1 260.2 Z M348.9 259.9 C348.5 259.6 348.3 258.9 348.2 258.1 C347.7 254.8 344.5 245.6 342.0 240.6 C336.4 229.6 323.6 216.4 307.4 205.1 C303.9 202.7 297.3 197.9 295.5 196.4 C294.5 195.5 292.9 194.4 292.0 193.7 C291.1 193.1 290.0 192.3 289.5 191.9 C289.0 191.5 287.3 190.1 285.6 188.9 C269.5 176.5 259.8 165.6 253.3 152.2 C252.3 150.2 251.8 149.0 251.1 146.8 C250.9 146.3 250.6 145.5 250.3 145.1 C249.9 144.4 249.9 142.9 249.9 113.8 C249.9 90.8 249.9 83.0 250.2 82.6 C250.5 82.2 250.5 82.2 250.6 82.8 C250.7 83.1 250.9 84.5 251.1 85.9 C251.3 87.2 251.7 89.6 252.0 91.1 C252.3 92.6 252.7 95.0 252.9 96.3 C253.1 97.7 253.3 98.9 253.4 99.0 C253.4 99.1 253.7 100.2 253.9 101.5 C254.5 105.8 255.3 109.7 256.8 116.4 C258.2 122.2 262.1 134.9 264.1 139.9 C265.1 142.2 267.8 148.0 268.4 148.9 C273.7 157.0 276.4 160.4 281.9 165.8 C285.0 168.8 290.1 173.4 291.0 174.0 C291.3 174.2 293.2 175.6 295.1 177.1 C299.4 180.5 301.8 182.3 307.8 186.3 C316.4 192.1 320.0 194.8 328.9 201.9 C341.7 212.1 349.9 221.6 356.7 233.6 C359.8 239.3 362.6 247.0 363.9 253.4 C364.9 258.7 365.1 259.8 364.8 260.1 C364.6 260.3 362.1 260.3 356.9 260.4 C349.6 260.4 349.4 260.4 348.9 259.9 Z\"/></g></svg>";
function vIconSrc(c){return 'data:image/svg+xml,'+encodeURIComponent(V_ICSVG.replace('#21598F',c.t).replace('#0D2A48',c.b));}
function vIconCard(){
  if(!(window.RaqeebNative&&RaqeebNative.send))return;
  var look=view.querySelector('.setlook');if(!look||view.querySelector('.vicn'))return;
  var cur=vIconCur(),h='<h2 class="sec"><svg class="star" aria-hidden="true"><use href="#star"></use></svg><span>أيقونة التطبيق</span></h2>'
    +'<p class="vicn-p">اختر لون أيقونة التطبيق على شاشة الهاتف، بشكل منفصل عن ألوان التطبيق.</p><div class="vicn-row" role="radiogroup">';
  V_ICN.forEach(function(x){var c=V_ICC[x[0]];
    h+='<button type="button" class="vicn-b'+(x[0]===cur?' on':'')+'" data-vicn="'+x[0]+'" role="radio" aria-checked="'+(x[0]===cur)+'" aria-label="أيقونة '+x[1]+'">'
      +'<span class="vicn-i"><img alt="" src="'+vIconSrc(c)+'"></span>'+'<small>'+x[1]+'</small></button>';});
  h+='</div><p class="vicn-n">قد تختفي الأيقونة من الشاشة الرئيسية في بعض الهواتف بعد التغيير؛ أعد سحبها من قائمة التطبيقات.</p>';
  var sec=document.createElement('section');sec.className='card vicn';sec.innerHTML=h;
  look.parentNode.insertBefore(sec,look.nextSibling);
  sec.addEventListener('click',function(e){var b=e.target.closest('[data-vicn]');if(!b)return;
    var p=+b.getAttribute('data-vicn');try{localStorage.setItem('sirat:icon',String(p));}catch(_){}
    try{RaqeebNative.send({c:'icon',p:p});}catch(_){}
    sec.querySelectorAll('[data-vicn]').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on);});
    if(typeof toast==='function')toast('تم تغيير أيقونة التطبيق');});
}
/*V38-END*/

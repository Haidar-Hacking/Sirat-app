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
      if(typeof SIRAT_FA!=='undefined'&&!SIRAT_FA){var lg=view.querySelector('.nu-lg');if(lg){var cs=lg.closest('section');if(cs)cs.remove();}}}
  }catch(e){}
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
    try{if(window.RaqeebNative&&RaqeebNative.send)RaqeebNative.send({c:'icon',p:cur});}catch(e){}
  };
  vLogoPal(+(document.documentElement.getAttribute('data-pal')||0));
  try{if(window.RaqeebNative&&RaqeebNative.send)RaqeebNative.send({c:'icon',p:+(document.documentElement.getAttribute('data-pal')||0)});}catch(e){}
}
})();
/*V38-END*/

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

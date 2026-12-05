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
var V_QUICK=[['qibla','القبلة',HICON.qibla],['tasbih','المسبحة',HICON.tasbih],['cal','التقويم','<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M9 4v3M15 4v3"/>'],['taqibat','التعقيبات','<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="17" cy="9" r="2"/><circle cx="8.5" cy="15.5" r="2"/><circle cx="15.5" cy="15.5" r="2"/>']];
function vHome(){
  var d=parseKey(state.today),hp=hparts(d);
  var hero='<section class="v-hero"><span class="vh-greet">'+greet()+'</span><b class="vh-wd">'+WD[d.getDay()]+'</b>'
    +(hp.day?'<span class="vh-h">'+ar(hp.day)+' '+HM[hp.month-1]+' '+ar(hp.year)+' هـ</span>':'')
    +'<span class="vh-g">'+gDate(d)+' م</span></section>';
  var q='<nav class="v-quick" aria-label="اختصارات">'+V_QUICK.map(function(t,i){return '<button type="button" class="v-q" data-gotab="'+t[0]+'" style="--i:'+i+'"><span class="htic">'+toolIc(t[2])+'</span>'+t[1]+'</button>';}).join('')+'</nav>';
  var pick=function(s){var e=view.querySelector(s);return e?e.outerHTML:'';};
  var parts=[hero,pick('.hnext'),q,pick('.hlibc'),pick('.hdt'),pick('.hocc')];
  view.innerHTML=parts.join('');
}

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
    else if(state.tab==='settings'){var s=view.querySelector('select[data-city]');if(s){var c=s.closest('section');if(c)c.remove();}}
  }catch(e){}
};
})();
/*V38-END*/

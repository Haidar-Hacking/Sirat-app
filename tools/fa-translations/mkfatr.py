import json,glob,os,re
data={}
for f in sorted(glob.glob('/tmp/claude-0/work/tr/*.json')):
    data[os.path.basename(f)[:-5]]=[x.replace('⟦','').replace('⟧','') if x else x for x in json.load(open(f))]
blk=r'''/*FATR-START*/
(function(){
var LX='';try{LX=SIRAT_FA?(localStorage.getItem('sirat:lang')||''):'ar';}catch(e){}
if(LX!=='fa')return;
var FATR=__DATA__,FIRST=__FIRST__,ALIAS={month_12_06:['dua_arafa','دعای عرفه'],month_9_05:['dua_abuhamza','دعای ابوحمزه ثمالی'],month_9_03:['dua_iftitah','دعای افتتاح'],month_9_04:['dua_baha','دعای بهاء (سحر)']};
var css='@keyframes faIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'
+'.libtext p.fatr{animation:none!important;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;font-size:.6em;line-height:2.05;color:color-mix(in srgb,var(--fg) 80%,transparent);text-align:start;direction:rtl;margin:-.15em 0 1.1em;padding:.75em 1em;border-radius:16px;position:relative;'
+'background:linear-gradient(135deg,color-mix(in srgb,var(--gold) 12%,transparent),color-mix(in srgb,var(--gold) 3%,transparent));border:1px solid color-mix(in srgb,var(--gold) 24%,transparent);border-inline-start:4px solid var(--gold);'
+'opacity:0;transform:translateY(14px);max-height:5000px;overflow:hidden;transition:opacity .7s ease,transform .7s cubic-bezier(.2,.8,.2,1),max-height .5s ease,margin .5s ease,padding .5s ease,border-width .5s}'
+'.libtext p.fatr.in{opacity:1;transform:none}'
+'.libtext p.fatr::before{content:"ف";float:right;margin-inline-end:.55em;width:1.6em;height:1.6em;border-radius:.5em;display:grid;place-items:center;font-size:.8em;font-weight:700;line-height:1.6em;text-align:center;color:var(--gold);background:color-mix(in srgb,var(--gold) 16%,transparent)}'
+'body.nu-faoff .libtext p.fatr{max-height:0;opacity:0;padding-block:0;margin-block:0;border-width:0;transform:scale(.98)}'
+'.libtext .fanote{display:flex;align-items:center;gap:10px;margin:0 0 .4em;padding:10px 12px;border-radius:16px;direction:rtl;text-align:start;font-family:"IBM Plex Sans Arabic",system-ui,sans-serif;font-size:12px;line-height:1.7;color:var(--muted);'
+'background:color-mix(in srgb,var(--fg) 4%,var(--surface));border:1px dashed color-mix(in srgb,var(--gold) 45%,transparent);animation:faIn .5s ease both}'
+'.fanote .fan-i{flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:700;color:var(--gold);background:var(--emerald)}'
+'.fanote .fan-t{flex:1;min-width:0}'+'.fan-go{flex:none;border:0;border-radius:12px;padding:8px 14px;font:inherit;font-size:12.5px;font-weight:700;color:var(--on-emerald,#fff);background:var(--emerald);cursor:pointer;transition:transform .2s}.fan-go:active{transform:scale(.95)}'
+'.fan-sw{flex:none;display:flex;align-items:center;gap:8px;border:0;background:none;padding:4px;font:inherit;font-size:12px;font-weight:700;color:var(--fg);cursor:pointer}'
+'.fan-sw i{position:relative;width:44px;height:26px;border-radius:99px;background:color-mix(in srgb,var(--fg) 18%,transparent);transition:background .3s}'
+'.fan-sw i::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .35s cubic-bezier(.3,1.5,.5,1)}'
+'.fan-sw[aria-checked="true"] i{background:var(--gold)}'
+'.fan-sw[aria-checked="true"] i::after{transform:translateX(-18px)}'
+'body:not(.nu-faar) .libtext .fa-ar{display:none}'
+'body:not(.nu-faar) .libtext p.fatr{font-size:.74em;line-height:2.15;color:var(--fg);background:none;border:0;padding:0;margin:0 0 1.05em;border-radius:0}'
+'body:not(.nu-faar) .libtext p.fatr::before{display:none}'
+'@media (prefers-reduced-motion:reduce){.libtext p.fatr{opacity:1;transform:none;transition:none}.libtext .fanote{animation:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var AR=false;try{AR=localStorage.getItem('sirat:faar')==='1';}catch(e){}
if(AR)document.body.classList.add('nu-faar');
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px'}):null;
function scan(){document.querySelectorAll('p.fatr:not([data-ob])').forEach(function(n){n.setAttribute('data-ob','1');if(io)io.observe(n);else n.classList.add('in');});}
new MutationObserver(function(){scan();}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-fatrsw]');if(!t)return;
  AR=!AR;try{localStorage.setItem('sirat:faar',AR?'1':'0');}catch(x){}
  document.body.classList.toggle('nu-faar',AR);
  document.querySelectorAll('[data-fatrsw]').forEach(function(b){b.setAttribute('aria-checked',AR?'true':'false');});
  document.querySelectorAll('p.fatr').forEach(function(n){n.classList.add('in');});
});
var cur=null;
var _lr=libReader;libReader=function(o){cur=o&&o.id;return _lr.apply(this,arguments);};
var _ls=libSeg;
libSeg=function(s,i){
  var h=_ls(s),tr=cur&&FATR[cur],t=tr&&tr[i];
  if(!t){
    if(i===0&&cur&&ALIAS[cur]&&!tr)return '<div class="fanote" data-nofa="1"><span class="fan-i">ف</span><span class="fan-t">ترجمهٔ فارسی کامل این دعا در صفحهٔ «'+ALIAS[cur][1]+'» است.</span><button type="button" class="fan-go" data-libgo="'+ALIAS[cur][0]+'">مشاهده</button></div>'+h;
    if(i===0&&!tr)return '<div class="fanote" data-nofa="1"><span class="fan-i">ف</span><span class="fan-t">ترجمهٔ فارسی این متن هنوز آماده نیست؛ متن عربی نمایش داده می‌شود.</span></div>'+h;
    return h;
  }
  return (i===(FIRST[cur]||0)?'<div class="fanote" data-nofa="1"><span class="fan-i">ف</span><span class="fan-t">متن به فارسی است. برای دیدن متن عربی در کنار ترجمه، این گزینه را روشن کنید.</span><button type="button" class="fan-sw" data-fatrsw="1" role="switch" aria-checked="'+(AR?'true':'false')+'" aria-label="نمایش متن عربی"><span>متن عربی</span><i></i></button></div>':'')+'<div class="fa-ar">'+h+'</div><p class="fatr" data-nofa="1">'+esc(t)+'</p>';
};
})();
/*FATR-END*/
'''
H=open('/home/claude/out/sirat-almuminin.html',encoding='utf-8').read()
LIB=json.loads(re.search(r'<script type="application/json" id="libdata">(.*?)</script>',H,re.S).group(1))
def nz(x):return re.sub(r'[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s\W]','',x)
byid={i['id']:i for i in LIB}
pm={}
for k,v in data.items():
    if k in byid:
        for a,t in zip(byid[k]['s'],v):
            if t and len(nz(a))>12: pm.setdefault(nz(a),t)
reused=0
for i in LIB:
    if i['id'] in data: continue
    arr=[pm.get(nz(a)) if len(nz(a))>12 else None for a in i['s']]
    if sum(1 for x in arr if x)>=max(1,len(arr)//3):
        data[i['id']]=arr;reused+=1
print('reused',reused)
first={k:next((j for j,x in enumerate(v) if x),0) for k,v in data.items()}
blk=blk.replace('__DATA__',json.dumps(data,ensure_ascii=False,separators=(',',':'))).replace('__FIRST__',json.dumps(first,separators=(',',':')))
p='/home/claude/out/sirat-almuminin.html'
s=open(p).read()
s=re.sub(r'/\*FATR-START\*/.*?/\*FATR-END\*/\n','',s,flags=re.S)
tail="\nrender();\nboot();\n})();"
assert s.count(tail)==1
s=s.replace(tail,'\n'+blk+tail)
open(p,'w').write(s)
print({k:len(v) for k,v in data.items()},len(blk))

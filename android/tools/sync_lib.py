"""ينقل مكتبة الأدعية من نسخة الويب إلى أندرويد: الفهرس الخفيف داخل index.html والنصوص في libtexts.json.
الاستعمال: python3 android/tools/sync_lib.py WEB.html android/app/src/main/assets/www"""
import json,re,sys,os
web,outdir=sys.argv[1:3]
w=open(web,encoding='utf-8').read()
L=json.loads(re.search(r'<script type="application/json" id="libdata">(.*?)</script>',w,re.S).group(1))
idx=[];tx={}
for o in L:
    s=o['s'];tx[o['id']]=s
    d={k:v for k,v in o.items() if k!='s'};d['l']=len(''.join(s));idx.append(d)
json.dump(tx,open(os.path.join(outdir,'libtexts.json'),'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
p=os.path.join(outdir,'index.html');h=open(p,encoding='utf-8').read()
m=re.search(r'(<script type="application/json" id="libdata">)(.*?)(</script>)',h,re.S)
h=h[:m.start(2)]+json.dumps(idx,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+h[m.end(2):]
open(p,'w',encoding='utf-8').write(h)
print('synced',len(idx))

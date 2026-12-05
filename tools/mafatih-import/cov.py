import sqlite3,re,json
c=sqlite3.connect('/tmp/mf/mafatih/مفاتيح_الجنان.db')
h=open('/home/claude/out/sirat-almuminin.html',encoding='utf-8').read()
L=json.loads(re.search(r'<script type="application/json" id="libdata">(.*?)</script>',h,re.S).group(1))
def norm(s):
    s=re.sub(r'[ً-ٰٟۖ-ۭ‌‏‎ـ]','',s)
    s=s.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ٱ','ا').replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي')
    s=re.sub(r'[^ء-ي]','',s)
    return s
lib=norm(' '.join(' '.join(i['s']) for i in L))
def clean(t):
    t=re.sub(r'\n\n\d+ - [^\n]*(\n(?!\n)[^\n]*)*','\n',t)
    t=re.sub(r'\(\d+\)','',t)
    return t
res=[]
for (rid,sec,hid,title,typ,txt) in c.execute("select الترتيب,القسم_الترتيب,العنوان_الترتيب,العنوان,النوع,النص from النصوص where القسم_الترتيب between 2 and 16"):
    n=norm(clean(txt))
    if len(n)<60:res.append((rid,sec,title,len(txt),None));continue
    k=max(1,len(n)//300);samples=[n[i:i+30] for i in range(0,len(n)-30,max(30,len(n)//k))][:40]
    hit=sum(1 for s in samples if s in lib)/len(samples)
    res.append((rid,sec,title,len(txt),round(hit,2)))
json.dump(res,open('cov.json','w'),ensure_ascii=False)
for sec in range(2,17):
    rs=[r for r in res if r[1]==sec]
    tot=sum(r[3] for r in rs);cov=sum(r[3]*(r[4] or 0) for r in rs)
    print(sec,len(rs),tot,round(cov/tot,2) if tot else 0)

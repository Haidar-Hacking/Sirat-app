import json,re,collections
items=json.load(open('new_items.json'))
AR='٠١٢٣٤٥٦٧٨٩'
for i in items:
    t=re.sub(r'^أيضاً\s+','',i['t']);t=re.sub(r'\s+أيضا$','',t);t=t.replace('صلاة للحاجة','صلاة الحاجة');i['t']=t
    ns=[]
    for p in i['s']:
        q=re.sub(r'\s*\((?:المذكور )?في\s+ص\s*\d+\)|\s*\(ص\s*\d+\)|\s+ص\s*\d+(?=[\s،.:]|$)','',p)
        q=re.sub(r'(?<=\s)\d+\s*-\s[^\n]{0,90}?:\s*\d+(?:\s*/\s*\d+)?(?:\s*-\s*\d+)?\.\s*','',q)
        q=re.sub(r'\s{2,}',' ',q).strip()
        if q:ns.append(q)
    i['s']=ns
cnt=collections.Counter(i['t'] for i in items);seen=collections.Counter()
for i in items:
    if cnt[i['t']]>1:
        seen[i['t']]+=1;i['t']=i['t']+' ('+''.join(AR[int(d)] for d in str(seen[i['t']]))+')'
json.dump(items,open('new_items.json','w'),ensure_ascii=False)
x=[i for i in items if i['id']=='mf2_60'][0];print(x['t'],x['s'][:2])
print(len(items))

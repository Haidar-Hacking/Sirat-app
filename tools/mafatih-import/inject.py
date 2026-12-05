import json,re
p='/home/claude/out/sirat-almuminin.html'
h=open(p,encoding='utf-8').read()
m=re.search(r'(<script type="application/json" id="libdata">)(.*?)(</script>)',h,re.S)
L=json.loads(m.group(2))
L=[i for i in L if not i['id'].startswith('mf2_')]
new=json.load(open('new_items.json'))
ids={i['id'] for i in L}
assert not ids&{i['id'] for i in new}
L+=new
s=json.dumps(L,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
h=h[:m.start(2)]+s+h[m.end(2):]
open(p,'w',encoding='utf-8').write(h)
print(len(L))

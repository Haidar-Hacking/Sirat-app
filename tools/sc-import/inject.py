import json,re
p='/home/claude/out/sirat-almuminin.html'
h=open(p,encoding='utf8').read()
m=re.search(r'(<script type="application/json" id="libdata">)(.*?)(</script>)',h,re.S)
L=json.loads(m.group(2)); d={x['id']:x for x in L}
L=[x for x in L if not x['id'].startswith('sc2_')]
new=json.load(open('/tmp/claude-0/work/sc/items.json'))
s7={'id':'sc2_AS7','t':'الدعاء 7: دعاؤه إذا عرضت له مهمة أو نزلت به ملمة وعند الكرب','c':'sahifa','s':d['mf2_68']['s'][1:],'src':'scs'}
k=[i for i,x in enumerate(new) if x['id']=='sc2_AS6'][0]; new.insert(k+1,s7)
L+=new
js=json.dumps(L,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
h=h[:m.start(2)]+js+h[m.end(2):]
a="(o.src==='sc'?'من مفاتيح الجنان · النص: Shia Companion':'من مفاتيح الجنان')"
if a in h:
    h=h.replace(a,"(o.src==='sc'?'من مفاتيح الجنان · النص: Shia Companion':o.src==='scs'?'من الصحيفة السجادية الكاملة · النص: Shia Companion':o.src==='sco'?'النص: Shia Companion':'من مفاتيح الجنان')")
open(p,'w',encoding='utf8').write(h)
print(len(L))

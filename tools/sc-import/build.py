import json,re,os,sys
sys.path.insert(0,'/tmp/claude-0/work/sc')
from norm import *
TI=json.load(open(SRC+'/zikr_i18n/ar/index.json'))['titles']
def seg(k):
    f=SRC+'/zikr_i18n/ar/%s.json'%k
    return json.load(open(f)).get('segments',{}) if os.path.exists(f) else {}
def clean_md(t):
    t=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',t); t=t.replace('**','').replace('__','')
    return re.sub(r'\s+',' ',t).strip()
def paras(k):
    j=json.load(open(SRC+'/zikr/'+k))
    lines=j['data'].split('\n'); sg=seg(k)
    out=[];buf=[]
    def flush():
        if buf: out.append(' '.join(buf)); buf.clear()
    for i,l in enumerate(lines):
        l=l.strip()
        if str(i) in sg:
            t=clean_md(sg[str(i)])
            if i==0 and len(t)<40: continue
            flush(); out.append(t); continue
        if not l or re.search(r'[A-Za-z]',l): continue
        if len(re.findall(r'[ء-ي]',l))<2: continue
        buf.append(fix(l))
        if sum(len(x) for x in buf)>380 and re.search(r'[،,.:؛]$|[ًٌٍَُِّْ]$',buf[-1]): flush()
    flush()
    return out
SAH=['AS%d'%i for i in range(1,55)]
SAH={**{('AS%d'%i):i for i in range(1,55)},'AA21':43,'AA48':44,'AA49':45}
G_MAS='زيارات مختصرة للمعصومين (ع)'
G_AWL='زيارات أهل البيت والأولياء'
G_HIJ='زيارات مكة والمدينة'
G_OTH='زيارات أخرى'
Z=[('G11',G_OTH),('G50',G_MAS),('G51',G_MAS),('G52',G_MAS),('G53',G_MAS),('G54',G_MAS),('G64',G_MAS),('G65',G_MAS),('G66',G_MAS),('G67',G_MAS),('G68',G_MAS),('G69',G_MAS),('G70',G_MAS),('G71',G_MAS),('G72',G_MAS),('G77',G_MAS),
('G73',G_AWL),('G82',G_AWL),('G81',G_AWL),('G55',G_AWL),('G57',G_AWL),('G56',G_AWL),('G58',G_AWL),('G59',G_AWL),('G62',G_AWL),('G79',G_AWL),('G80',G_AWL),('AI18',G_AWL),('AM6',G_AWL),('G78',G_AWL),
('AQ5',G_HIJ),('AQ9',G_HIJ),('AP22',G_HIJ),('AQ6',G_HIJ),('AQ7',G_HIJ),('AQ8',G_HIJ),('AP15',G_HIJ),('AP16',G_HIJ),('AP18',G_HIJ),('AP19',G_HIJ),('AP21',G_HIJ),('AP23',G_HIJ),('AP20',G_HIJ),
('AE19',G_OTH),('AG6',G_OTH),('AL11',G_OTH),('AL15',G_OTH),('AL17',G_OTH),('AN1',G_OTH),('G83',G_OTH),('G10',G_OTH),('G12',G_OTH)]
D=['A3','E12','E141','E153','E154','E156','E2','E36','E7','E95','E25','F17','F55','F51']
items=[]
def add(k,t,c,grp,src):
    p=paras(k)
    if sum(len(x) for x in p)<80: print('short',k,t); return
    o={'id':'sc2_'+k,'t':t,'c':c,'s':p,'src':src}
    if grp:o['grp']=grp
    items.append(o)
for k,n in sorted(SAH.items(),key=lambda x:x[1]):
    if not os.path.exists(SRC+'/zikr/'+k): print('miss',k); continue
    t=TI.get(k,'')
    t=re.sub(r'^الصحيفة السجادية\s*\d*\s*[:：-]?\s*','',t)
    items.append(None) or items.pop()
    add(k,'الدعاء %s: %s'%(n,t) if t else 'الدعاء %s'%n,'sahifa','','scs')
for k,g in Z: add(k,TI.get(k,k),'ziyarat',g,'sco')
for k in D: add(k,TI.get(k,k),'dua','','sco')
json.dump(items,open('items.json','w'),ensure_ascii=False)
print(len(items),sum(len(''.join(i['s'])) for i in items))
for i in items: print(i['id'],i['c'],i['t'][:70],len(i['s']))

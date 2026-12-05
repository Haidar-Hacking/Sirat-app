import json,re
p='/home/claude/out/sirat-almuminin.html'
h=open(p,encoding='utf-8').read()
css=open('/tmp/claude-0/work/v38/v38.css',encoding='utf-8').read()
js=open('/tmp/claude-0/work/v38/v38.js',encoding='utf-8').read().replace('__CSS__',json.dumps(css,ensure_ascii=False))
if '/*V38-START*/' in h:
    a=h.index('/*V38-START*/');b=h.index('/*V38-END*/')+len('/*V38-END*/')
    h=h[:a]+js.strip()+h[b:]
else:
    t=h.rindex('\nrender();\nboot();')
    h=h[:t]+'\n'+js.strip()+h[t:]
open(p,'w',encoding='utf-8').write(h)
print('ok')

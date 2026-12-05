import json
d=json.load(open('mark.json'));P=json.load(open('pal.json'))
P['0'].update({'t':'#21598F','b':'#0D2A48'})
cx,cy,h=250.15,208.55,259.5;O=46.5
def mark(size,cyt,k):
    s=size/h;tx=50-cx*s;ty=cyt-cy*s;p=P[k]
    return '<g transform="translate(%.3f %.3f) scale(%.5f)"><path fill="%s" d="%s"/><path fill="url(#g%s)" d="%s"/></g>'%(tx,ty,s,p['m3'],d['dg'],k,d['dn'])
def defs(k):
    p=P[k]
    return '<defs><linearGradient id="b%s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient><linearGradient id="g%s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient><radialGradient id="w%s" cx=".5" cy=".42" r=".55"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>'%(k,p['t'],p['b'],k,p['m1'],p['m2'],k)
W=lambda n,b:open(n,'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+b+'</svg>')
for k in P:
    W('tile_p%s.svg'%k,defs(k)+'<rect width="100" height="100" rx="24" fill="url(#b%s)"/><rect width="100" height="100" rx="24" fill="url(#w%s)"/>'%(k,k)+mark(64,O,k))
    W('fg_p%s.svg'%k,defs(k)+mark(50,O-0.5+(50-O)*0.2,k))
json.dump(P,open('pal2.json','w'))

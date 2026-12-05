import json,sys
d=json.load(open('mark.json'))
cx,cy,h=250.15,208.55,259.5
def mark(size,cyt,col1='url(#lgGd)',col2='#EFE5CC'):
    s=size/h;tx=50-cx*s;ty=cyt-cy*s
    return '<g transform="translate(%.3f %.3f) scale(%.5f)"><path fill="%s" d="%s"/><path fill="%s" d="%s"/></g>'%(tx,ty,s,col2,d['dg'],col1,d['dn'])
defs='<defs><linearGradient id="lgBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21598F"/><stop offset="1" stop-color="#0D2A48"/></linearGradient><linearGradient id="lgGd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DE97"/><stop offset="1" stop-color="#C79A3B"/></linearGradient><radialGradient id="lgGlow" cx=".5" cy=".42" r=".55"><stop offset="0" stop-color="#5FA3D6" stop-opacity=".40"/><stop offset="1" stop-color="#5FA3D6" stop-opacity="0"/></radialGradient></defs>'
tile='<rect width="100" height="100" rx="24" fill="url(#lgBg)"/><rect width="100" height="100" rx="24" fill="url(#lgGlow)"/>'
O=float(sys.argv[1]) if len(sys.argv)>1 else 46.5
M=mark(64,O)
json.dump({'defs':defs,'tile':tile,'mark':M},open('sym.json','w'))
W=lambda n,b:open(n,'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+defs+b+'</svg>')
W('tile.svg',tile+M)
W('fg.svg',mark(50,O-0.5+ (50-O)*0.2))
W('spicon.svg',mark(44,O+ (50-O)*0.3))
W('play.svg','<rect width="100" height="100" fill="url(#lgBg)"/><rect width="100" height="100" fill="url(#lgGlow)"/>'+mark(58,O))

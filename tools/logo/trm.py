from PIL import Image,ImageFilter
import numpy as np,potrace
from scipy import ndimage
im=Image.open('src.jpg').convert('RGB')
S=4
big=im.resize((im.width*S,im.height*S),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.0))
a=np.asarray(big).astype(float)
lum=0.299*a[...,0]+0.587*a[...,1]+0.114*a[...,2]
navy=lum<125
limit=np.zeros_like(navy);limit[:345*S,:]=True
navy&=limit
gray=(lum>=125)&(lum<215)&~ndimage.binary_dilation(navy,iterations=6)
gray=ndimage.binary_opening(gray,iterations=2)&limit
nc='#38485a';gc='#acb2b8'
def trace(mask):
    bm=potrace.Bitmap(~mask)
    pl=bm.trace(turdsize=400,alphamax=1.0,opticurve=True,opttolerance=0.2)
    d=[]
    for cv in pl:
        sp=cv.start_point;d.append('M%.1f %.1f'%(sp.x/S,sp.y/S))
        for seg in cv.segments:
            if seg.is_corner:d.append('L%.1f %.1f L%.1f %.1f'%(seg.c.x/S,seg.c.y/S,seg.end_point.x/S,seg.end_point.y/S))
            else:d.append('C%.1f %.1f %.1f %.1f %.1f %.1f'%(seg.c1.x/S,seg.c1.y/S,seg.c2.x/S,seg.c2.y/S,seg.end_point.x/S,seg.end_point.y/S))
        d.append('Z')
    return ' '.join(d)
dn=trace(navy);dg=trace(gray)
open('mark.json','w').write(__import__('json').dumps({'nc':nc,'gc':gc,'dn':dn,'dg':dg}))
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 505"><rect width="500" height="505" fill="#fff"/><path fill="%s" d="%s"/><path fill="%s" d="%s"/></svg>'%(gc,dg,nc,dn)
open('mark_raw.svg','w').write(svg);print(len(svg))

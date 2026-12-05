import re,json,glob,os
SRC='/tmp/src/sc/assets'
def fix(l):
    l=l.replace('ۃ','ة').replace('ك','ك').replace('ک','ك').replace('ۨ','').replace('ٗ','ُ').replace('ٖ','ِ').replace('ۡ','ْ').replace('ے','ي').replace('ۂ','ة').replace('ھ','ه').replace('ہ','ه').replace('ۤ','').replace('ۢ','').replace('ۭ','').replace('ؕ','').replace('ۚ','').replace('ۗ','').replace('ۖ','').replace('ۙ','').replace('ۘ','').replace('ۛ','').replace('ۜ','').replace('ۦ','').replace('ۥ','')
    l=re.sub('ُُ','ُ',l); l=re.sub('ِِ','ِ',l)
    # Persian yeh
    out=[]
    for i,ch in enumerate(l):
        if ch=='ی':
            nxt=l[i+1] if i+1<len(l) else ''
            prev=l[i-1] if i else ''
            end = nxt=='' or not ('ء'<=nxt<='ْ' or nxt in 'ٰ')
            if nxt=='ٰ' or (end and prev=='َ'): out.append('ى')
            else: out.append('ي')
        else: out.append(ch)
    r=''.join(out)
    r=r.replace('ىْ','يْ').replace('ِى','ِي').replace('۔','.').replace('\u200f','').replace('\ue004','').replace('ﷲ','الله')
    return r
def arabic_lines(data):
    r=[]
    for l in data.split('\n'):
        l=l.strip()
        if not l: continue
        if re.search(r'[A-Za-z]',l): continue
        if len(re.findall(r'[ء-ي]',l))<2: continue
        r.append(fix(l))
    return r
def norm(s):
    s=re.sub(r'[ً-ٰٟۖ-ۭ‌‏‎ـ]','',s)
    s=s.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ٱ','ا').replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي')
    return re.sub(r'[^ء-ي]','',s)

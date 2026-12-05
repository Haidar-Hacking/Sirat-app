import sqlite3,re,json
c=sqlite3.connect('/tmp/mf/mafatih/مفاتيح_الجنان.db')
cov={x[0]:x[4] for x in json.load(open('cov.json'))}
H={x[0]:(x[1],x[2]) for x in c.execute("select الترتيب,القسم_الترتيب,العنوان from العناوين")}
ORD=set('الأول الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع العاشر الحادي الحادية عشر عشرة والعشرون العشرون الثلاثون المقدمة الأولى الثانية الثالثة الرابعة الخامسة السادسة السابعة الثامنة التاسعة العاشرة'.split())
def generic(t):
    w=re.sub(r'[^ء-ي ]','',t).split()
    return bool(w) and all(x in ORD for x in w)
def ctitle(t):
    t=re.sub(r'\(\(|\)\)|\[|\]|\(\d+\)','',t).strip()
    t=t.replace('‌',' ')
    parts=[p.strip() for p in t.split(' — ')]
    if len(parts)>1 and re.match(r'^(الفصل|الفَصلُ|الفصلُ|الباب|المقام|المطلب|المقصد|خاتمة|ملحق|فصل)',parts[0]):
        parts=parts[1:]
    t=' — '.join(parts)
    t=re.sub(r'^في\s+','',t)
    t=re.sub(r'\s+',' ',t).strip(' -—:')
    return t
SHORT={26:'آداب السفر',27:'آداب الزيارة',28:'الاستئذان لدخول الروضات الشريفة',29:'زيارات المدينة المنورة',30:'زيارة أمير المؤمنين (ع)',31:'مسجد الكوفة وزيارة مسلم (ع)',32:'مسجد السهلة',33:'زيارة الإمام الحسين (ع)',34:'زيارة الكاظمين (ع)',35:'زيارة الإمام الرضا (ع)',36:'زيارة أئمة سامراء (ع)',37:'السرداب وزيارة صاحب الأمر (عج)',38:'الزيارات الجامعة والصلوات على الحجج (ع)',39:'زيارة الأنبياء وأبناء الأئمة والمؤمنين',
 4:'التعقيبات العامة',5:'التعقيبات الخاصة',7:'أعمال ليلة الجمعة ويومها',8:'زيارات أيام الأسبوع',10:'أدعية مختصرة نافعة',11:'المناجاة',
 40:'ملحق مفاتيح الجنان',49:'الملحق الثاني',25:'أعمال عامة الشهور والنيروز'}
def clean_text(t):
    t=t.replace('\r','')
    # footnote blocks: after blank line, lines starting "N - "
    t=re.sub(r'(^|\n)\d+\s*-\s[^\n]*(?:\n(?!\n)[^\n]*)*','\n',t)
    t=re.sub(r'\(\d+\)','',t)
    t=re.sub(r'[‏‎]','',t)
    paras=[re.sub(r'\s*\n\s*',' ',p).strip() for p in re.split(r'\n\s*\n',t)]
    paras=[re.sub(r'\s{2,}',' ',p) for p in paras if p.strip()]
    out=[]
    for p in paras:
        if out and not re.search(r'[.:؟!»\)\]؛]$',out[-1]) and len(out[-1])>35:
            out[-1]+=' '+p
        else: out.append(p)
    res=[]
    for p in out:
        while len(p)>1400:
            cut=-1
            for sep in ('. ','، ','،',' '):
                k=p.rfind(sep,500,900)
                if k>0: cut=k+len(sep);break
            if cut<0:cut=900
            res.append(p[:cut].strip());p=p[cut:].strip()
        if p:res.append(p)
    return res
if __name__=='__main__':
    for rid in (49,53,233,172):
        t=c.execute('select النص from النصوص where الترتيب=?',(rid,)).fetchone()[0]
        ps=clean_text(t);print(rid,len(ps));
        for p in ps[:4]:print('  >',p[:300])

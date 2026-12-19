import sys,re,glob
L=sys.argv[1]
FR={}
for l in open('fr_v1.tsv').read().split('\n'):
    if l: k,v=l.split('\t',1);FR[k]=v
TR={}
for f in sorted(glob.glob(L+'_[0-9]*.tsv')):
    for l in open(f).read().split('\n'):
        if l.strip(): k,v=l.split('\t',1);TR[k]=v
EN={}
for f in sorted(glob.glob('en_[0-9]*.tsv')):
    for l in open(f).read().split('\n'):
        if l.strip(): k,v=l.split('\t',1);EN[k]=v
bad=0
for k,v in TR.items():
    if k not in FR: print('UNKNOWN',k);bad+=1;continue
    if v=='=': continue
    f=FR[k]
    ph=lambda s:sorted(re.findall(r'\{\d+\}',s))
    dg=lambda s:sorted(re.findall(r'\d+',re.sub(r'\{\d+\}','',s)))
    em=lambda s:re.findall(r'^[^\w\s«“"(\'.·]+',s)
    r=len(v)/max(1,len(f))
    issues=[]
    if ph(v)!=ph(f) and set(ph(v))-set(ph(f)): issues.append('ph')
    if dg(f) and dg(v)!=dg(f): issues.append('dg')
    if em(f)!=em(v): issues.append('em')
    if (r>2.6 or r<0.35) and len(f)>6: issues.append('len%.1f'%r)
    if issues: print(k,issues,'|',f[:60],'|',v[:60]);bad+=1
miss=[k for k,v in EN.items() if v!='=' and k not in TR]
print('missing',len(miss),miss[:40])

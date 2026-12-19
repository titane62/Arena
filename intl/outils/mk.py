import re
s=open('/home/claude/darts-arena.html').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a); assert n==cnt,(a[:60],n); s=s.replace(a,b)
rep('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
m=re.search(r'<link href="https://fonts.googleapis.com/css2[^"]*" rel="stylesheet">',s); GF=m.group(0)[12:].split('"')[0]; s=s.replace(m.group(0),'')
i=s.rfind('<script>'); s=s[:i+8]+"const LANG='fr',LOC={fr:'fr-FR',en:'en-GB',de:'de-DE',nl:'nl-NL',es:'es-ES',it:'it-IT',ja:'ja-JP'}[LANG]||'fr-FR';"+s[i+8:]
rep("(/fr[-_]fr/i.test(v.lang)?10:0)","(v.lang.replace('_','-').toLowerCase()===LOC.toLowerCase()?10:0)")
rep("filter(v=>/^fr/i.test(v.lang))","filter(v=>v.lang.toLowerCase().startsWith(LANG))",2)
rep("u.lang='fr-FR'","u.lang=LOC")
rep("toLocaleDateString('fr-FR'","toLocaleDateString(LOC",2)
a=s.index('/* --- Source musicale'); b=s.index("window.__radio={RADIOS,playRadio,stopRadio}}")+len("window.__radio={RADIOS,playRadio,stopRadio}}")
NEW=open('/home/claude/intl/mod.js').read().replace('@@GF@@',GF)
s=s[:a]+NEW+s[b:]
open('/home/claude/intl/src.html','w').write(s)
print('ok',len(s))

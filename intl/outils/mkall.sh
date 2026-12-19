set -e
cd /home/claude/intl
python3 mk.py >/dev/null
for l in $(echo $READY | tr ',' ' '); do node build.js $l; python3 -c "import re;s=open('out/$l.html').read();open('/tmp/a.js','w').write(re.findall(r'<script>(.*?)</script>',s,re.S)[-1])"; node --check /tmp/a.js; done
python3 - <<'P'
import os
r=os.environ['READY'].split(',')
s=open('index.html').read().replace("var A=['fr','en','de','nl','es','it','ja'],R=window.__ready||A;","var R="+repr(r).replace("'",'"')+";")
import re
names={'fr':'Français','en':'English','de':'Deutsch','nl':'Nederlands','es':'Español','it':'Italiano','ja':'日本語'}
s=re.sub(r'<p>.*</p>','<p>'+''.join(f'<a href="{c}.html">{names[c]}</a>' for c in r)+'</p>',s)
open('out/index.html','w').write(s)
P

// node build.js <lang>  -> writes out/<lang>.html
const U=require('./units.js');const fs=require('fs');
const lang=process.argv[2];
const FR={};fs.readFileSync('fr_v1.tsv','utf8').split('\n').forEach(l=>{if(!l)return;const i=l.indexOf('\t');FR[l.slice(0,i)]=l.slice(i+1).replace(/\\n/g,'\n')});
const MAP=new Map(),MAPWS=new Map();
if(lang!=='fr'){
 for(const f of fs.readdirSync('.').filter(f=>f.startsWith(lang+'_')&&f.endsWith('.tsv')).sort()){
  for(const l of fs.readFileSync(f,'utf8').split('\n')){if(!l.trim())continue;const i=l.indexOf('\t');if(i<0)continue;const k=l.slice(0,i),v=l.slice(i+1).replace(/\\n/g,'\n');
   if(f.includes('_x')){if(v!=='=')MAP.set(k.replace(/\\n/g,'\n'),v);continue}
   if(!(k in FR)){console.error('unknown id',k,f);continue}if(v!=='='){if(FR[k].startsWith('~'))MAPWS.set(FR[k].slice(1),v);else MAP.set(FR[k],v)}}}}
const RX=lang!=='fr'&&fs.existsSync('rx_'+lang+'.json')?JSON.parse(fs.readFileSync('rx_'+lang+'.json','utf8')):{};
let hits=0;
function trText(seg){const core=seg.trim();if(!core)return seg;let t=MAP.get(core);if(t==null&&core!==seg)t=MAPWS.get(core);if(t==null)return seg;hits++;const a=seg.indexOf(core);return seg.slice(0,a)+t+seg.slice(a+core.length)}
function trStr(str){let out='',ch=false;for(const sg of U.segs(str)){if(sg.t==='txt'){const r=trText(sg.v);if(r!==sg.v)ch=true;out+=r}else{const r=sg.v.replace(U.ATTR,(m,a,v)=>{const t=trText(v);return t===v?m:a+'="'+t+'"'});if(r!==sg.v)ch=true;out+=r}}return ch?out:null}
const {src,code,base,nodes}=U.parse('src.html');
// targets
const T=[];
for(const n of nodes){
 if(n.type==='Literal'){
  if(n.regex){const r=RX[n.regex.pattern];if(r!=null)T.push({s:n.start,e:n.end,render:()=>'/'+r+'/'+n.regex.flags});continue}
  let r=trStr(n.value);if(lang!=='fr'){const b=r!=null?r:n.value;const f=b.replace(/^[ \u00a0\u202f]+(?=[!?:;])/,'').replace(/[ \u00a0\u202f]+([!?:;])(?=[ \u00a0]|$)/g,'$1');if(f!==b||r!=null)r=f}
  if(r!=null)T.push({s:n.start,e:n.end,render:()=>JSON.stringify(r)});}
 else{if(n.quasis.some(q=>q.value.cooked==null))continue;let s='';n.quasis.forEach((q,i)=>{s+=q.value.cooked;if(i<n.expressions.length)s+='\u0001'+i+'\u0002'});
  // translate using {n} markers
  const withB=s.replace(/\u0001(\d+)\u0002/g,'{$1}');const r=trStr(withB);
  T.push({s:n.start,e:n.end,tpl:n,tr:r});}}
T.sort((a,b)=>a.s-b.s||b.e-a.e);
function xform(s,e){ // transform code range
 let out='',p=s;
 for(let i=0;i<T.length;i++){const t=T[i];if(t.s<p||t.e>e||t.s<s)continue;
  out+=code.slice(p,t.s);out+=render(t);p=t.e}
 return out+code.slice(p,e)}
function render(t){
 if(!t.tpl)return t.render();
 const n=t.tpl;const ex=n.expressions.map(x=>xform(x.start,x.end));
 if(t.tr==null){ // keep quasis raw, but transform expressions
  let o='`';n.quasis.forEach((q,i)=>{o+=q.value.raw;if(i<ex.length)o+='${'+ex[i]+'}'});return o+'`'}
 const esc=x=>x.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
 let o='`',last=0;const re=/\{(\d+)\}/g;let m;const str=t.tr;
 while((m=re.exec(str))){const k=+m[1];if(k>=ex.length)continue;o+=esc(str.slice(last,m.index))+'${'+ex[k]+'}';last=m.index+m[0].length}
 return o+esc(str.slice(last))+'`'}
let newCode=xform(0,code.length);
newCode=newCode.replace("const LANG='fr'","const LANG='"+lang+"'");if(lang!=='fr')newCode=newCode.split('</b> : ').join('</b>: ');if(lang==='en'||lang==='ja')newCode=newCode.replace("const fr=(n,d)=>n.toFixed(d).replace('.',',');","const fr=(n,d)=>n.toFixed(d);");
const READY=(process.env.READY||'fr,en,de,nl,es,it,ja').split(',');newCode=newCode.replace("const READY=['fr','en','de','nl','es','it','ja']","const READY="+JSON.stringify(READY));
// static HTML parts
let head=src.slice(0,base),tail=src.slice(base+code.length);
function trHTML(h){return h.replace(/(<script>[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>)|([^]+?)(?=<script>|<style>|<svg|$)/g,(m,keep,txt)=>{if(keep)return keep;const r=trStr(txt);return r==null?txt:r})}
head=trHTML(head).replace('<html lang="fr">','<html lang="'+lang+'">');
head=head.replace(/(<meta name="(?:apple-mobile-web-app-title|claude:search|description)" content=")([^"]*)"/g,(m,a,v)=>{const t=MAP.get(v.trim());return a+(t||v)+'"'});
tail=trHTML(tail);
fs.mkdirSync('out',{recursive:true});
fs.writeFileSync('out/'+lang+'.html',head+newCode+tail);
console.log(lang,'map',MAP.size,'hits',hits);

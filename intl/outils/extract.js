const U=require('./units.js');const fs=require('fs');
const {nodes,src}=U.parse(process.argv[2]||'src.html');
const units=new Map();
function addText(t){const core=t.trim();if(!core||!U.isfr(core))return;if(!units.has(core))units.set(core,units.size)}
function proc(str){for(const sg of U.segs(str)){if(sg.t==='txt')addText(sg.v);else{let m;U.ATTR.lastIndex=0;while((m=U.ATTR.exec(sg.v)))addText(m[2])}}}
const res=[];
for(const n of nodes){if(n.type==='Literal'){if(n.regex){if(/[À-ÿ]|\b(vous|de|du|pour|prend|passe|gagne|Raté|Gage|Bonne)\b/.test(n.regex.pattern))res.push(n.regex.pattern)}else proc(n.value)}else{let s='';n.quasis.forEach((q,i)=>{s+=q.value.cooked==null?q.value.raw:q.value.cooked;if(i<n.expressions.length)s+='{'+i+'}'});proc(s)}}
let body=src.replace(/<script>[\s\S]*?<\/script>/g,'').replace(/<style>[\s\S]*?<\/style>/g,'');
proc(body.replace(/<svg[\s\S]*?<\/svg>/g,''));
let m;const mc=/<title>([^<]*)<|<meta name="(?:description|apple-mobile-web-app-title|claude:search)" content="([^"]*)"/g;while((m=mc.exec(src)))addText(m[1]||m[2]);
const arr=[...units.keys()];
fs.writeFileSync('fr.tsv',arr.map((t,i)=>i+'\t'+t.replace(/\n/g,'\\n')).join('\n')+'\n');
fs.writeFileSync('re.txt',[...new Set(res)].join('\n')+'\n');
console.log(arr.length,arr.reduce((a,t)=>a+t.length,0),res.length);

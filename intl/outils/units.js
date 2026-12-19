// Extract translation units from darts-arena.html
const acorn=require('/opt/node-tools/node_modules/acorn');const walk=require('/opt/node-tools/node_modules/acorn-walk');
const fs=require('fs');
const FRW=/\b(le|la|les|de|des|du|un|une|vous|votre|vos|tu|ton|ta|tes|toi|joueur|joueurs|partie|et|pour|avec|sur|pas|est|en|au|aux|à|ne|plus|il|elle|on|je|mon|ma|qui|que|ce|cette|son|sa|ses|par|dans|ou|si|mais|nous)\b/i;
function isfr(x){x=x.replace(/\{\d+\}/g,'');if(!/[A-Za-zÀ-ÿ]{2,}/.test(x))return false;
 if(/^\s*[\w\-\.\/:#%]+\s*$/.test(x)&&!/[À-ÿ]/.test(x)&&!/^[A-Z][a-z]+$/.test(x.trim()))return false;
 return /[À-ÿ]/.test(x)||/[a-z]{2,} [a-zA-Z]/.test(x)&&FRW.test(x)||/^[A-ZÉ][a-zé]{2,}$/.test(x.trim())}
const TAG=/<[a-zA-Z\/!][^<>]*>/g;
const ATTR=/\b(title|placeholder|aria-label|alt|data-tip|data-t)="([^"]*)"/g;
// split a string (with \u0001N\u0002 markers) into segments; returns list of {t:'tag'|'txt',v}
function segs(s){const out=[];let i=0,m;TAG.lastIndex=0;while((m=TAG.exec(s))){if(m.index>i)out.push({t:'txt',v:s.slice(i,m.index)});out.push({t:'tag',v:m[0]});i=m.index+m[0].length}if(i<s.length)out.push({t:'txt',v:s.slice(i)});return out}
module.exports={isfr,segs,ATTR,parse(file){
 const src=fs.readFileSync(file,'utf8');const re=/<script>([\s\S]*?)<\/script>/g;let m,last;while((m=re.exec(src)))last=m;
 const code=last[1],base=last.index+8;const ast=acorn.parse(code,{ecmaVersion:'latest'});
 const nodes=[];
 walk.fullAncestor(ast,(node,anc)=>{const p=anc[anc.length-2];
  if(node.type==='Literal'&&node.regex){nodes.push(node)}else if(node.type==='Literal'&&typeof node.value==='string'){if(p&&p.type==='Property'&&p.key===node)return;if(p&&p.type==='ImportDeclaration')return;nodes.push(node)}
  else if(node.type==='TemplateLiteral'){if(p&&p.type==='TaggedTemplateExpression')return;nodes.push(node)}});
 return {src,code,base,nodes}}};

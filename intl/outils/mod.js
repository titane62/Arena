/* --- Source musicale : musique du décor ou « Ma musique » (une autre appli) --- */
{const APPS=[['Spotify','https://open.spotify.com'],['Apple Music','https://music.apple.com'],['Deezer','https://www.deezer.com'],['Amazon Music','https://music.amazon.com'],['YouTube Music','https://music.youtube.com'],['Tidal','https://listen.tidal.com'],['SoundCloud','https://soundcloud.com'],['Qobuz','https://play.qobuz.com']];
 const src=()=>P.msrc==='app'||P.msrc==='radio'?'app':'theme';
 function setSession(){try{if(navigator.audioSession){const t=src()==='app'?'ambient':'auto';if(navigator.audioSession.type!==t){navigator.audioSession.type=t;if(ac&&ac.state==='running'){ac.suspend().then(()=>ac.resume()).catch(()=>{})}}}}catch(e){}}
 setSession();document.addEventListener('pointerdown',()=>{setSession();boost()},true);
 /* En mode « Ma musique » : les effets passent par un amplificateur avec limiteur pour rester bien audibles par-dessus la musique */
 let BST=null;
 function boost(){try{if(!ac)return;const g=fxG();if(!g)return;
  if(!BST){const b=ac.createGain(),c=ac.createDynamicsCompressor();c.threshold.value=-16;c.knee.value=8;c.ratio.value=10;c.attack.value=.002;c.release.value=.25;AudioNode.prototype.__cn.call(b,c);AudioNode.prototype.__cn.call(c,ac.destination);BST={b,c,on:null}}
  const on=src()==='app';BST.b.gain.value=on?(P.fxboost||2):1;
  if(BST.on!==on){try{g.disconnect()}catch(e){}AudioNode.prototype.__cn.call(g,on?BST.b:ac.destination);BST.on=on}}catch(e){}}
 window.msrcApply=()=>{setSession();boost();try{musicApply()}catch(e){}};
 const _mA=musicApply;musicApply=function(){if(src()!=='theme'){const sv=P.music;P.music=false;try{_mA.apply(this,arguments)}finally{P.music=sv}return}return _mA.apply(this,arguments)};
 setTimeout(()=>{const m=$('#pmus');if(!m||$('#pmsrc'))return;const lab=m.closest('label');
  lab.insertAdjacentHTML('beforebegin',`<div class="srow" id="pmsrcw"><p>Source de la musique</p><div class="msg" id="pmsrc"><button data-s="theme">🎼 Musique du décor</button><button data-s="app">🎧 Ma musique</button></div><div id="pmsrcx"></div></div>`);
  const draw=()=>{document.querySelectorAll('#pmsrc button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===src()));const x=$('#pmsrcx');
   if(src()==='app')x.innerHTML=`<p class="rmh">Lancez votre musique dans l'appli de votre choix, puis revenez dans Arène : la musique du décor se coupe et les sons du jeu, la voix et les animations se jouent par-dessus.</p><div class="rdl">${APPS.map(([n,u])=>`<a class="sec" style="text-align:center;text-decoration:none" href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</div><label class="tg" style="display:block"><span>Puissance des effets par-dessus la musique<small>Plus fort = les effets et les animations ressortent davantage</small></span><input type="range" id="pfxb" min="1" max="3.5" step="0.1" value="${P.fxboost||2}" style="width:100%"></label><button class="sec" id="pfxbt" style="margin:4px 0 10px">🔊 Tester un effet</button><p class="rmh">💡 Pour que la musique reste en fond : baissez-la directement dans votre appli de musique si elle le permet (par exemple dans Spotify : Réglages → Lecture → Niveau du volume « Faible »). Pendant les annonces, l'iPhone baisse automatiquement la musique.</p><p class="rmh">Arène ne se connecte à aucun compte de musique : aucune donnée n'est échangée avec ces services.<br>Sur certains iPhone et iPad, si votre musique se met en pause quand un son du jeu démarre, relancez-la depuis le Centre de contrôle.</p>`;
   else x.innerHTML='';};
  draw();
  $('#pmsrcw').addEventListener('input',e=>{if(e.target.id==='pfxb'){P.fxboost=+e.target.value;saveP();boost()}});
  $('#pmsrcw').addEventListener('click',e=>{if(e.target.id==='pfxbt'){boost();try{SFX[3]()}catch(_){}}});
  $('#pmsrcw').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){P.msrc=b.dataset.s;if(P.msrc!=='theme'&&P.music===false){P.music=true;const c=$('#pmus');if(c)c.checked=true}saveP();draw();msrcApply();toast(b.textContent.trim());try{window.__msend&&window.__msend({t:'ms',s:P.msrc})}catch(_){}}});
  const mc=$('#pmus');if(mc)mc.addEventListener('change',()=>setTimeout(msrcApply,50));
  setSession()},80);
 window.__radio={APPS}}

/* --- Langue, confidentialité (RGPD) et polices --- */
{const READY=['fr','en','de','nl','es','it','ja'];const LANGS=[['fr','Français'],['en','English'],['de','Deutsch'],['nl','Nederlands'],['es','Español'],['it','Italiano'],['ja','日本語']].filter(([c])=>READY.includes(c));
 const RGPD_CONTACT='';
 const GF='@@GF@@';
 const LS=localStorage;
 const gfOn=()=>{try{return LS.getItem('arene-gf')==='1'}catch(e){return false}};
 function loadFonts(){if(document.getElementById('gfl'))return;const l=document.createElement('link');l.id='gfl';l.rel='stylesheet';l.href=GF;document.head.appendChild(l)}
 if(gfOn())loadFonts();
 function setGF(v){try{LS.setItem('arene-gf',v?'1':'0')}catch(e){}if(v)loadFonts();else{const l=document.getElementById('gfl');if(l)l.remove()}}
 const css=document.createElement('style');css.textContent=`#gdpb{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9000;background:rgba(14,16,26,.97);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:14px 16px;font:500 14px/1.45 Manrope,system-ui,sans-serif;color:#e8ecf5;box-shadow:0 10px 40px rgba(0,0,0,.6);max-width:620px;margin:0 auto}
#gdpb p{margin:0 0 10px}#gdpb .r{display:flex;gap:8px;flex-wrap:wrap}#gdpb button,#gdpv button{flex:1;min-width:120px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#fff;font:700 14px Manrope,system-ui,sans-serif}#gdpb button.ok{background:#2f6bff;border-color:#2f6bff}
#gdpv{position:fixed;inset:0;z-index:9001;background:rgba(5,6,10,.97);overflow:auto;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));color:#e8ecf5;font:500 15px/1.55 Manrope,system-ui,sans-serif}
#gdpv .in{max-width:640px;margin:0 auto}#gdpv h2{font-size:22px;margin:0 0 12px}#gdpv h3{font-size:16px;margin:18px 0 6px;color:#ffd27a}#gdpv p,#gdpv li{color:#c9d0de}#gdpv ul{padding-left:20px;margin:6px 0}#gdpv .r{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}#gdpv button.dng{border-color:#ff4d5e;color:#ff8f99}
#plangw select{width:100%;padding:10px;border-radius:12px;background:rgba(255,255,255,.07);color:#fff;border:1px solid rgba(255,255,255,.2);font:700 15px Manrope,system-ui,sans-serif}`;document.head.appendChild(css);
 function banner(){let c=null;try{c=LS.getItem('arene-gf')}catch(e){}if(c!=null||document.getElementById('gdpb'))return;
  document.body.insertAdjacentHTML('beforeend',`<div id="gdpb" role="dialog"><p>🔒 Arène ne collecte aucune donnée : vos joueurs, photos et statistiques restent sur cet appareil. Voulez-vous charger les polices d'écriture d'Arène depuis Google Fonts ? Cela transmet votre adresse IP à Google.</p><div class="r"><button class="ok" data-g="1">Accepter les polices</button><button data-g="0">Refuser</button><button data-g="i">En savoir plus</button></div></div>`);
  $('#gdpb').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='i'){openPriv();return}setGF(b.dataset.g==='1');$('#gdpb').remove()})}
 setTimeout(banner,1200);
 function exportData(){const o={app:'Arene',date:new Date().toISOString(),localStorage:{}};try{for(let i=0;i<LS.length;i++){const k=LS.key(i);if(/^arene/.test(k))o.localStorage[k]=LS.getItem(k)}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));a.download='arene-data.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
 function eraseAll(){if(!confirm('Effacer définitivement tous les joueurs, photos, statistiques, enregistrements de voix et réglages de cet appareil ? Cette action est irréversible.'))return;
  try{Object.keys(LS).filter(k=>/^arene/.test(k)).forEach(k=>LS.removeItem(k))}catch(e){}
  try{indexedDB.deleteDatabase('arene-voix')}catch(e){}try{sessionStorage.clear()}catch(e){}
  setTimeout(()=>location.reload(),300)}
 function openPriv(){if($('#gdpv'))return;document.body.insertAdjacentHTML('beforeend',`<div id="gdpv" role="dialog" aria-modal="true"><div class="in">
<h2>🔒 Confidentialité et données</h2>
<p>Arène fonctionne sans compte, sans publicité, sans traceur et sans mesure d'audience. Aucun cookie n'est utilisé.</p>
<h3>Ce qui est enregistré, et où</h3>
<p>Les noms des joueurs, leurs photos, les statistiques, les entraînements, les réglages et vos enregistrements de voix sont stockés uniquement dans ce navigateur, sur cet appareil. Ils ne sont envoyés à personne. Vous pouvez les exporter ou les effacer à tout moment ci-dessous.</p>
<h3>Services extérieurs</h3>
<ul><li><b>Polices d'écriture (Google Fonts)</b> : chargées seulement si vous l'acceptez. Google reçoit alors votre adresse IP.</li>
<li><b>Jeu à distance, écran spectateur et télé</b> : seulement quand vous utilisez ces fonctions. Les appareils se relient grâce au serveur public PeerJS, qui voit leur adresse IP et un code de partie ; les outils nécessaires sont téléchargés depuis jsDelivr. Les noms, scores et photos des joueurs passent ensuite directement d'un appareil à l'autre.</li>
<li><b>Hébergement</b> : le site qui fournit Arène peut garder une trace technique des connexions (adresse IP), comme tout site web.</li>
<li><b>Caméra et micro</b> : utilisés seulement quand vous prenez une photo, scannez un code QR ou enregistrez votre voix. Rien n'est envoyé.</li>
<li><b>Ma musique</b> : Arène ne se connecte à aucun compte de musique.</li></ul>
<h3>Vos droits</h3>
<p>Vous pouvez accéder à vos données, les emporter, les corriger et les effacer directement ici. Vous pouvez aussi déposer une réclamation auprès de l'autorité de protection des données de votre pays (en France, la CNIL).</p>${RGPD_CONTACT?`<p>Contact : ${RGPD_CONTACT}</p>`:''}
<div class="r"><button data-p="gf">${gfOn()?'Désactiver les polices Google':'Activer les polices Google'}</button></div>
<div class="r"><button data-p="ex">📥 Exporter mes données</button><button class="dng" data-p="del">🗑 Effacer toutes mes données</button></div>
<div class="r"><button data-p="x">Fermer</button></div></div></div>`);
  $('#gdpv').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;
   if(k==='x'){$('#gdpv').remove();return}if(k==='ex'){exportData();return}if(k==='del'){eraseAll();return}
   if(k==='gf'){setGF(!gfOn());b.textContent=gfOn()?'Désactiver les polices Google':'Activer les polices Google';const bb=$('#gdpb');if(bb)bb.remove()}})}
 window.__priv={openPriv,exportData,eraseAll,setGF};
 setTimeout(()=>{const sb=document.querySelector('#sh-menu .sb');if(!sb||$('#plangw'))return;const h=sb.querySelector('h2');
  h.insertAdjacentHTML('afterend',`<div class="srow" id="plangw"><p>🌐 Langue</p><select id="plang">${LANGS.map(([c,n])=>`<option value="${c}"${c===LANG?' selected':''}>${n}</option>`).join('')}</select></div>`);
  $('#plang').addEventListener('change',e=>{const c=e.target.value;try{LS.setItem('arene-lang',c)}catch(_){}location.href=c+'.html'+location.search+location.hash});
  const ver=$('#aver');const b=document.createElement('button');b.className='sec';b.id='pprivb';b.textContent='🔒 Confidentialité et données';b.onclick=openPriv;if(ver)sb.insertBefore(b,ver);else sb.appendChild(b)},60)}

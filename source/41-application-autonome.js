// application autonome : hors ligne, stockage durable, aide à l’installation
const APPLI=matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone===true||!!window.Capacitor;
if('serviceWorker'in navigator&&!window.Capacitor)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
function info(){const e=$('inst'),ios=/iPhone|iPad|iPod/.test(navigator.userAgent);if(APPLI)$('plein').hidden=true;
 if(!APPLI&&!ios&&!fsOK&&matchMedia('(pointer:coarse)').matches)e.textContent='Pour jouer en plein écran : ouvre le menu du navigateur, puis « Ajouter à l’écran d’accueil ».';
 else{const j=Math.floor((Date.now()-(+ls(COP)||0))/864e5);e.textContent=F.recolte>500&&j>=7?(ls(COP)?'Ta dernière copie de secours a '+j+' jours.':'Tu n’as pas encore de copie de secours.')+' Pense à en enregistrer une dans Sauvegardes.':''}
 e.hidden=!e.textContent}
// la ferme voyage dans l'adresse (après le #, jamais envoyée au serveur) pour arriver dans l'application installée
const flux=async(o,t)=>new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(t)).arrayBuffer());
async function lien(){let b='';for(const c of await flux(JSON.stringify(etat()),new CompressionStream('deflate-raw')))b+=String.fromCharCode(c);return'#ferme='+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function delien(){const m=location.hash.match(/^#ferme=([\w-]+)/);if(!m)return null;try{const o=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));return valide(JSON.parse(new TextDecoder().decode(await flux(o,new DecompressionStream('deflate-raw')))))}catch(e){return null}}
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
async function guide(){save();$('pan').classList.remove('on');$('gE').hidden=!F.recolte;let ok=false;if(F.recolte)try{history.replaceState(null,'',await lien());ok=true}catch(e){}$('gT').textContent=!F.recolte?'':ok?'Ta ferme part avec l’icône. Si elle est vide à l’ouverture, reprends ta copie dans Sauvegardes.':'Enregistre une copie de ta ferme avant : l’icône démarre avec une partie vide.';$('gp').classList.add('on')}
$('gE').onclick=()=>$('sEnv').click();$('gX').onclick=()=>{$('gp').classList.remove('on');ouvre('Ta ferme t’attend.')};
const demarreBase=demarre;demarre=async h=>{let d=null;if(!h&&!ls(CLE))d=await delien();if(APPLI&&location.hash)history.replaceState(null,'',location.pathname);demarreBase(h||d);if(d)save();info();if(IOS&&!APPLI&&!fsOK){$('plein').hidden=false;$('plein').onclick=guide}};$('menuB').addEventListener('click',info);
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>etat());
hot&&hot.ready?hot.ready(demarre):demarre(hot&&hot.data);
})();

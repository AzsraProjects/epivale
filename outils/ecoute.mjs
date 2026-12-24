// Fabrique ecoute-musique.html (à la racine, non suivie) : la musique de Noël du jeu, à écouter seule.
// node outils/ecoute.mjs   (le code de source/24b-musique-de-noel.js y est copié tel quel)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const R = join(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(join(R, 'source/24b-musique-de-noel.js'), 'utf8').replace(/\r\n/g, '\n');
const page = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Epivale : musique de Noël</title>
<style>
body{margin:0;font-family:system-ui,sans-serif;background:linear-gradient(#20324f,#3d5a80 60%,#e8eef5);min-height:100vh;color:#fff}
main{max-width:520px;margin:auto;padding:18px 14px 40px}
h1{font-size:24px;margin:6px 0 2px}p.s{margin:0 0 14px;opacity:.8}
button{display:block;width:100%;text-align:left;border:0;border-radius:18px;margin:9px 0;padding:14px 16px;font:inherit;color:#24344d;background:#f6f8fb;box-shadow:0 3px 0 #9fb3cc;cursor:pointer}
button b{font-size:18px}button span{display:block;font-size:14px;opacity:.75;margin-top:3px}
button.on{background:#ffe9a8;box-shadow:0 3px 0 #d6b04a}
#jeu{background:#d8f0dc;box-shadow:0 3px 0 #7fb88a}#stop{background:#f7d4d4;box-shadow:0 3px 0 #c98a8a;text-align:center}
#etat{background:#ffffff22;border-radius:16px;padding:12px 14px;margin:12px 0;min-height:44px}
#barre{height:8px;border-radius:4px;background:#ffffff33;margin-top:8px;overflow:hidden}#barre i{display:block;height:100%;width:0;background:#ffe9a8}
label{display:flex;gap:10px;align-items:center;padding:10px 4px;font-size:16px}input{width:24px;height:24px}
small{opacity:.7}
</style></head><body><main>
<h1>❄ Musique de Noël</h1><p class="s">Epivale, à écouter avant de l'ajouter au jeu.</p>
<div id="etat">Touche un morceau pour l'écouter.<div id="barre"><i></i></div></div>
<button id="jeu"><b>Comme dans le jeu</b><span>Ordre mélangé, avec les silences entre deux morceaux</span></button>
<label><input type="checkbox" id="court" checked> Silences raccourcis à 3 s pour l'écoute</label>
<div id="liste"></div>
<button id="stop"><b>Stop</b></button>
<p><small id="voix"></small></p>
</main>
<script>
/* cale : ce que le jeu fournit */
const {sin,cos,min,max,abs,PI,hypot,floor,ceil,random}=Math;let AC,mus=true,muet=false;
/* ===== copie exacte de source/24b-musique-de-noel.js ===== */
${code}
/* ===== fin de la copie ===== */
let actif=false,der=0;const $=i=>document.getElementById(i),fmt=s=>floor(s/60)+' min '+String(floor(s%60)).padStart(2,'0');
const D=ZIK.M.map((_,k)=>ZIK.cp(k).du);
ZIK.M.forEach((m,k)=>{const b=document.createElement('button');b.innerHTML='<b>'+m.t+'</b> <small>'+fmt(D[k])+'</small><span>'+m.a+'</span><span>'+m.o+'</span>';b.onclick=()=>part(k);b.id='m'+k;$('liste').append(b)});
function son(){if(!AC)AC=new(window.AudioContext||webkitAudioContext)();AC.resume()}
function part(k){son();ZIK.seul=k>=0?1:0;ZIK.court=$('court').checked?1:0;ZIK.max=0;ZIK.joue(k);actif=true}
$('jeu').onclick=()=>part(-1);$('court').onchange=()=>ZIK.court=$('court').checked?1:0;
$('stop').onclick=()=>{actif=false;if(AC)ZIK.coupe(AC.currentTime)};
function boucle(ms){requestAnimationFrame(boucle);if(actif)airNoel((ms-der)/1e3);der=ms;
 if(ms-(boucle.t||0)<250)return;boucle.t=ms;if(!AC)return;const n=AC.currentTime;let t='Touche un morceau pour l\\'écouter.',p=0;
 if(actif&&ZIK.etat==1&&ZIK.cur>=0){const m=ZIK.M[ZIK.cur],e=max(0,n-ZIK.t0);t='♪ '+m.t+' : '+fmt(e)+' / '+fmt(ZIK.du);p=min(1,e/ZIK.du)}
 else if(actif&&ZIK.etat==2)t='Silence, morceau suivant dans '+max(0,ceil(ZIK.pro-n))+' s';else if(actif)t='Fin du morceau.';
 $('etat').firstChild.textContent=t;$('barre').firstChild.style.width=(p*100)+'%';
 document.querySelectorAll('#liste button').forEach((b,k)=>b.classList.toggle('on',actif&&ZIK.cur==k));
 $('voix').textContent=ZIK.ok?'Oscillateurs actifs : '+ZIK.actifs(n)+' (max '+ZIK.max+')':''}
requestAnimationFrame(boucle);
</script></body></html>
`;
writeFileSync(join(R, 'ecoute-musique.html'), page);
console.log('ecoute-musique.html prête');

/* ========== LE VILLAGE : cellier, repas, chapitres ========== */
// chaque ferme qui a sa comptable envoie des produits au cellier du domaine
const DEBIT=[8,3,1.5,2,.8],CELL=[120,250,500,1000,2000],NOUR=new Set(['oeuf','tarte','lait','gateau','pomme','miel','jus','confiture','tatin','tablette','glace','coffret']);
const capC=()=>CELL[DO.cv],ZDE={};ZN.forEach((q,z)=>q.it.forEach((k,i)=>ZDE[k]=[z,i]));
const Lz=z=>z==Zc?L:ZS[z]&&ZS[z].L,produit=k=>{const[z,i]=ZDE[k],l=ouverte(z)&&Lz(z);return!!l&&(!i||l[PRODB[i]]>0)};
function ranger(k,n){const a=DO.ce[k]||0,m=max(0,min(n,capC()-a));DO.ce[k]=a+m;return m}
function charrettes(dt){if(!DO.vu)return;ouvrage(dt);for(let z=0;z<5;z++){const l=ouverte(z)&&Lz(z);if(!l||!l.compta)continue;ZN[z].it.forEach((k,i)=>{if(!i||l[PRODB[i]]>0)ranger(k,DEBIT[i]*(1+.25*(l.caisse||0))*dt/60)})}}
const aPr=m=>!m||Object.keys(m).every(k=>(DO.ce[k]||0)>=m[k]),payePr=(m,s=-1)=>{if(m)for(const k in m)DO.ce[k]=max(0,(DO.ce[k]||0)+s*m[k])},coPr=m=>m?Object.keys(m).map(k=>CX(k,m[k],DO.ce[k]||0)).join(''):'';
/* repas de midi */
const gout=v=>{const l=[...NOUR].filter(produit);return l.length?l[(v.i*7+3)%l.length]:'oeuf'};
function repas(){let q=0,faim=0;const co=auT('vif')?1.5:3,pa=auT('prod');for(const v of DO.vi){const g=gout(v);let k=(DO.ce[g]||0)>=co?g:[...NOUR].filter(k=>(DO.ce[k]||0)>=co).sort((a,b)=>DO.ce[b]-DO.ce[a])[0];/* le pain de Marius : le blé du cellier nourrit aussi */if(!k&&pa&&(DO.ce.ble||0)>=co*5/3)k='ble';if(k){DO.ce[k]-=k=='ble'&&k!=g?co*5/3:co;v.f=1;const c=k==g?4:2;q+=c;if(dom&&!MI.on){const h=HAB.find(h=>h.v==v);if(h&&!h.in){for(let i=0;i<c;i++)piece(h.x,h.z);GR.push({k,x:h.x,y:2.2,z:h.z,vx:0,vy:4,vz:0,t:1,r:0});q-=c}}}else{v.f=0;faim++}}DO.bo=min(bocalM(),DO.bo+q);if(dom&&DO.vi.length&&!MI.on)flot(faim?'Certains ont encore faim':'Bon appétit !',J.x,3.2,J.z)}
/* chapitres : la carotte. liv = à livrer, hab = habitants, ch = charme, obj = à construire, min = étage de mine */
/* ========== CHAPITRES : ce que tu fais toi-même, pour une vraie récompense ========== */
// rec : à récolter soi-même (en sacs pleins). liv : à porter soi-même au stand du village (en part de sac). st : compteur du jeu
const CHAP=[
 {n:'Un toit et du pain',q:0,h:'Le village a faim. Montre-nous ce que tu sais faire avec une faux !',o:[['rec','ble',12],['liv','oeuf',.5],['hab',1]],c:150,r:'drapeau',t:['tn_fermier']},
 {n:'Le petit marché',q:5,h:'J’ouvre un marché. Il me faut de la farine, beaucoup de farine.',o:[['rec','ble',18],['liv','tarte',.2],['ch',40]],c:250,r:'etal',t:['te_toque','tn_boulanger']},
 {n:'La laiterie',q:1,h:'Les vaches ont besoin de foin pour l’hiver, et nous de lait !',o:[['rec','ble',25],['liv','lait',.4],['obj','vaches']],c:400,t:['te_vache','tn_vache']},
 {n:'Ce qui brille en bas',q:6,h:'La mine n’est pas pour les frileux. Viens casser du caillou avec moi.',o:[['st','bl',300],['min',5],['liv','gateau',.1]],c:550,t:['te_mineur']},
 {n:'La fête des moissons',q:8,h:'Pas de fête sans une montagne de blé. Et je veux voir tes moissons dorées !',o:[['rec','ble',40],['st','fe',8],['liv','gateau',.2]],c:750,r:'manege',t:['te_epis']},
 {n:'L’odeur des pommes',q:9,h:'Le verger déborde. Aide-moi à cueillir, puis allons pêcher.',o:[['rec','pomme',20],['liv','miel',.4],['st','po',20]],c:900,t:['te_peche','tn_peche']},
 {n:'Le garde-manger d’hiver',q:5,h:'L’hiver sera long. Remplissons les étagères à ras bord.',o:[['rec','pomme',30],['liv','confiture',.3],['min',10]],c:1100,t:['do_rouge']},
 {n:'Le premier Noël',q:4,h:'Des sapins pour tout le village, et je m’occupe des lettres !',o:[['rec','sapin',20],['liv','jouet',.25],['hab',8]],c:1400,r:'grandsapin',t:['te_renne','tn_noel']},
 {n:'Le village sous la neige',q:2,h:'Il gèle à pierre fendre. Il nous faut du bois de sapin, vite.',o:[['rec','sapin',35],['liv','couronne',.25],['ch',320]],c:1600,t:['te_pompon','do_hiver']},
 {n:'Le goût du soleil',q:11,h:'Du cacao, du soleil, du poisson grillé. La belle vie !',o:[['rec','cacao',25],['liv','tablette',.3],['st','po',40]],c:1900,t:['te_soleil','tn_plage']},
 {n:'La grande confiserie',q:8,h:'Je prépare un spectacle. Le public adore le chocolat.',o:[['rec','cacao',40],['liv','coffret',.15],['hab',12]],c:2300,r:'montgol',t:['te_hdf','tn_magicien']},
 {n:'Le trésor des profondeurs',q:3,h:'Tout en bas, la pierre chante. Descends l’écouter.',o:[['rec','cristal',30],['st','bl',1500],['min',20]],c:2800,t:['te_cristal','tn_cristal']},
 {n:'Le couronnement',q:0,h:'Tout ça, c’est toi. Il ne manque que la couronne.',o:[['rec','cristal',50],['liv','diademe',.15],['obj','chateau'],['ch',850]],c:5000,r:'artifice',t:['te_roi','tn_or','do_royale']}];
const chapC=()=>{const c=CHAP[DO.cp];if(!c||!DO.vu)return null;if(!DO.c2||DO.c2.i!=DO.cp){const s=max(60,capa()),ro=n=>{const p=10**max(0,floor(Math.log10(n))-1);return ceil(n/p)*p};DO.c2={i:DO.cp,n:c.o.map(o=>o[0]=='rec'||o[0]=='liv'?ro(o[2]*s*(o[0]=='rec'?3.2:2.6)):0),p:c.o.map(()=>0),b:c.o.map(o=>o[0]=='st'?stat(o[1]):0)}}return c};
const avO=i=>{const c=chapC(),[t,k,n]=c.o[i],d=DO.c2;return t=='rec'||t=='liv'?[floor(d.p[i]),d.n[i]]:t=='st'?[stat(k)-d.b[i],n]:t=='hab'?[DO.vi.length,k]:t=='ch'?[chC,k]:t=='min'?[DO.mp,k]:[DO.it.some(q=>q.t==k&&!reste(q))?1:0,1]};
const faitO=i=>{const[a,b]=avO(i);return a>=b},chapPret=()=>{const c=chapC();return!!c&&c.o.every((_,i)=>faitO(i))};
const zoneO=o=>o[0]=='rec'||o[0]=='liv'?ZDE[o[1]][0]:o[0]=='st'&&o[1]=='fe'?0:'dom';
// quoi faire, où, avec quoi : une phrase chacun
const STX={bl:['Casse des blocs dans la mine','Approche-toi d’un bloc, il se creuse tout seul'],fe:['Déclenche des moissons dorées','Récolte sans t’arrêter pour remplir la jauge'],po:['Attrape des poissons','Va au bord de l’eau et touche Pêcher']};
const deO=k=>(({ble:'du ',lait:'du ',cacao:'du ',miel:'du ',jus:'du ',confiture:'de la ',poudre:'de la '})[k]||'des ')+NOM[k];
const diO=o=>{const[t,k]=o;return t=='rec'?['Récolte '+deO(k)+' toi-même','Ce que coupent tes employés ne compte pas.']:t=='liv'?['Apporte '+deO(k)+' au village','Remplis ton sac, puis va au stand du domaine.']:t=='st'?STX[k]:t=='hab'?['Accueille des habitants','Construis des maisons : un lit libre, un habitant.']:t=='ch'?['Atteins '+k+' de charme','Chaque objet posé au domaine en donne.']:t=='min'?['Descends à l’étage '+k+' de la mine','Trouve la trappe pour descendre.']:['Construis : '+CATM[k].nom,'Dans le catalogue du domaine.']};
const icO=o=>o[0]=='rec'||o[0]=='liv'?o[1]:o[0]=='st'?{bl:'piocheI3',fe:'rare0',po:'po_koi'}[o[1]]:o[0]=='hab'?'vi0':o[0]=='ch'?'coeur':o[0]=='min'?'piocheI':'d_'+o[1];
function avanceC(t,k,n){const c=chapC();if(!c||!(n>0))return 0;let r=0;c.o.forEach((o,i)=>{if(o[0]!=t||o[1]!=k)return;const d=DO.c2,m=min(n,d.n[i]-d.p[i]);if(m<=0)return;d.p[i]+=m;r=m;if(d.p[i]>=d.n[i])objFait(o)});return r}
let vuO=null;function objFait(o){fanfare();zoom=1;annonce(icO(o),'Objectif rempli !',diO(o)[0]);eclat('conf',J.x,2,J.z,22,6)}
const manque=k=>{const c=chapC();if(!c)return 0;const i=c.o.findIndex(o=>o[0]=='liv'&&o[1]==k);return i<0?0:max(0,DO.c2.n[i]-DO.c2.p[i])};
function livrer(k,n){return avanceC('liv',k,min(n,ceil(manque(k))))}
let vilT=1;function village(dt){charrettes(dt);if((vilT-=dt)>0)return;vilT=1;const c=chapC();if(!c)return;const f=c.o.map((_,i)=>faitO(i));if(vuO&&vuO.i==DO.cp)f.forEach((v,i)=>{if(v&&!vuO.f[i]&&c.o[i][0]!='rec'&&c.o[i][0]!='liv')objFait(c.o[i])});vuO={i:DO.cp,f}}
/* panneau du chapitre */
const recO=c=>[...c.t.map(k=>[k,nomT(k),'Pour ton personnage']),...MEU.filter(f=>f.ch==CHAP.indexOf(c)+1).map(f=>['mb_'+f.id,f.n,'Pour ta maison']),...(c.r?[['d_'+c.r,CATM[c.r].nom,'Pour le domaine']]:[]),['coeur','+'+fmt(c.c),'Cœurs'],['etoileI','+10','Étoiles'],['cash','+5 %','Ventes, pour toujours']];
const nomT=k=>{const[a,b]=[k.slice(0,2),k.slice(3)];return(a=='te'?CHPX:a=='tn'?TNU:CAPX)[b].n};
const carteR=l=>l.map(([i,n,s])=>`<div class="rc"><img src="${ur(i)}" alt=""><b>${n}</b><span>${s||''}</span></div>`).join('');
/* la récompense se prend en appuyant, et elle se voit */
function recolteR(){const c=chapC();if(!c||!chapPret())return;const l=recO(c),t=c.t;DO.cp++;DO.c2=null;vuO=null;DO.co+=c.c;DO.et=(DO.et||0)+10;if(c.r)DO.inv[c.r]=(DO.inv[c.r]||0)+1;save();$('cn').classList.remove('on');$('rwI').hidden=true;rwF=null;$('rw').querySelector('p').textContent='Chapitre terminé';$('rwT').textContent=c.n;$('rwL').innerHTML=carteR(l);$('rwP').hidden=!t.length;$('rwP').onclick=()=>{for(const k of t)porteT(k);fermeR();ouvreGA()};$('rwN').textContent=chapC()?'Chapitre suivant':'Continuer';$('rw').classList.add('on');
 vib('g');[523,659,784,1047,1319].forEach((f,i)=>bip(f,.35,'triangle',.12,i*.11));l.forEach((_,i)=>setTimeout(()=>{vib('m');tac(.3+i*.2)},260+i*170))}
const fermeR=()=>{$('rw').classList.remove('on');pause=false;zoom=1;for(let i=0;i<4;i++)eclat('conf',J.x+(random()-.5)*5,2,J.z+(random()-.5)*5,20,6)};$('rwN').onclick=()=>{if(rwF){const f=rwF;rwF=null;$('rw').classList.remove('on');return f()}fermeR();ouvreChap()};
/* suivi discret pendant qu'on joue */
const butCh=()=>{const c=chapC();if(!c)return{t:''};if(chapPret())return{t:'Chapitre terminé ! Récupère ta récompense',cp:1};const i=c.o.findIndex((_,i)=>!faitO(i));return{t:'Chapitre '+(DO.cp+1)+' : '+diO(c.o[i])[0].toLowerCase().replace(/^./,x=>x),cp:1}};

/* ========== LE GARDIEN : Barnabé et le niveau du domaine ========== */
// un seul niveau, de 1 à 10 : des habitants, du charme, parfois une chose à faire ailleurs, et le projet du village livré à Barnabé
// d : ce que le niveau débloque [icône, nom, détail]. a : ailleurs ['cm', commandes encaissées] ou ['mp', étage de mine]. r : de chaque rareté des mondes ouverts
const DN=[null,
 {n:'La clairière',d:[]},
 {n:'Le hameau',h:2,ch:25,p:{bois:30,pierre:15},d:[['vi2','Les métiers','Chacun aide mieux à son poste'],['d_cabane','4 habitants','Au plus'],['porteur','Bâtisseurs','À l’atelier'],['cash','Portes −3 %','Mondes moins chers']]},
 {n:'Le village',h:3,ch:60,a:['cm',3],p:{bois:80,pierre:50,oeuf:40},d:[['piocheI','La mine','À l’ouest du domaine'],['d_chemin','Terrain plus grand',''],['d_cabane','5 habitants','Au plus']]},
 {n:'Le bourg',h:5,ch:120,a:['mp',3],p:{bois:150,pierre:120,tarte:60,pomme:40},d:[['d_halle','La halle du marché','Vend ton surplus en cœurs'],['cadeau','4e commande',''],['d_cabane','6 habitants','Au plus']]},
 {n:'Le bourg fleuri',h:6,ch:200,p:{bois:250,pierre:200,gateau:40,confiture:60,'m:cuivre':30},d:[['cash','La diligence','Les coffres des fermes, d’ici'],['d_chemin','Terrain plus grand',''],['d_cabane','8 habitants','Au plus']]},
 {n:'La place du marché',h:8,ch:320,a:['cm',25],p:{bois:400,pierre:300,planche:80,jouet:40,'m:fer':40},d:[['ballonI','L’archipel','Même avant 5 mondes'],['d_cabane','9 habitants','Au plus']]},
 {n:'Le grand village',h:9,ch:450,a:['mp',10],p:{bois:600,pierre:500,tablette:80,couronne:60,'m:or':30},d:[['d_chemin','Terrain plus grand',''],['d_cabane','10 habitants','Au plus']]},
 {n:'La petite ville',h:10,ch:600,p:{bois:800,pierre:700,glace:60,coffret:60,'m:gemme':20},r:1,d:[['compta','Le régisseur','Tes fermes s’améliorent seules'],['d_cabane','11 habitants','Au plus']]},
 {n:'La ville des fêtes',h:11,ch:800,p:{bois:1000,pierre:1000,lingot:80,bague:40},r:3,d:[['d_chemin','Terrain plus grand',''],['d_cabane','12 habitants','Au plus']]},
 {n:'Epivale',h:12,am:6,ch:1000,p:{bois:1500,pierre:1500,diademe:20},r:5,d:[['coffreI','Coffres sans fond','Tes fermes gardent 2 fois plus'],['bn','L’arche d’or','Gardien d’Epivale']]}];
const HC=[0,2,4,5,6,8,9,10,11,12,12],TLV=n=>n>=9?4:n>=7?3:n>=5?2:n>=3?1:0,TI=()=>max(min(3,DO.lvl||0),TLV(DO.dn||0)),capH=()=>HC[min(10,max(1,DO.dn||0))],remP=()=>1-.03*max(0,min(10,DO.dn||0)-1);
const nomG=k=>k=='bois'?'Bois':k=='pierre'?'Pierre':k[1]==':'?(k[0]=='m'?{cuivre:'Cuivre',fer:'Fer',or:'Or',gemme:'Gemmes'}[k.slice(2)]:RARN[+k.slice(2)]):NOM[k],
 icG=k=>k[1]==':'?(k[0]=='m'?k.slice(2):'rare'+k.slice(2)):k,
 dispG=k=>MT.includes(k)?floor(DO.sac[k]+DO.res[k]):k[1]==':'?floor(k[0]=='m'?DO.mi[k.slice(2)]||0:DO.ra[+k.slice(2)]||0):floor(J.bag[k]||0)+floor(DO.ce[k]||0);
function prendG(k,n){let r=n;const de=(o,q)=>{const m=max(0,min(r,floor(o[q]||0)));o[q]-=m;r-=m};if(MT.includes(k)){de(DO.sac,k);de(DO.res,k)}else if(k[1]==':'){if(k[0]=='m')de(DO.mi,k.slice(2));else de(DO.ra,+k.slice(2))}else{de(J.bag,k);de(DO.ce,k)}return n-r}
function projetG(n){const q=DN[n];if(!q||!q.p)return{};const o={...q.p};if(q.r)for(let z=0;z<nMonde();z++)o['r:'+z]=q.r;return o}
function besoinsG(n){const q=DN[n],l=[];if(!q)return l;const li=lits().length-DO.vi.length;
 if(q.h)l.push(['vi0','Habitants',DO.vi.length,q.h,li>0?li+(li>1?' lits libres':' lit libre'):'Construis une maison : un lit, un habitant']);
 if(q.am)l.push(['vi7','Habitants amis',DO.vi.filter(v=>v.a>=3).length,q.am,'Exauce leurs envies']);
 if(q.ch)l.push(['coeur','Charme',chC,q.ch,'Chaque objet fini en donne']);
 if(q.a)l.push(q.a[0]=='cm'?['cadeau','Commandes livrées',stat('cm'),q.a[1],'Encaisse-les dans tes quêtes']:['piocheI','Étage '+q.a[1]+' de la mine',DO.mp,q.a[1],'Trouve la trappe pour descendre']);
 return l}
const resteG=n=>{const p=projetG(n);return Object.keys(p).filter(k=>(DO.dp[k]||0)<p[k])},pretG=()=>{const n=(DO.dn||1)+1;return!!DN[n]&&besoinsG(n).every(r=>r[2]>=r[3])&&!resteG(n).length};
/* une ancienne partie : un niveau de départ généreux, rien ne se perd */
function convDom(){if(DO.dn>0)return;if(!DO.vu){DO.dn=1;return}let n=1;for(let k=2;k<=7;k++){const q=DN[k];if(DO.vi.length>=q.h&&chC>=q.ch)n=k;else break}
 if(NV()>=2||DO.mp>0)n=max(n,3);n=max(n,[1,3,5,7][min(3,DO.lvl||0)]);DO.dn=min(7,n);DO.dp={};const g=rembTer();if(g)GD.rb=g}
// le terrain suit le niveau : une taille déjà payée à l'atelier est rendue quand le niveau la rattrape
function rembTer(){let g=0;const u=UPD.find(u=>u.id=='lvl'),m=min(DO.lvl||0,TLV(DO.dn));while((DO.lr||0)<m){g+=u.c[DO.lr||0];DO.lr=(DO.lr||0)+1}DO.co+=g;return g}
/* Barnabé, à droite de l'arche, côté chemin */
const GD={x:2.9,z:20,ry:-.6,vit:0,ph:0,y:0,pres:false,b:0,ct:0,bang:false,rb:0};
const GDS=(()=>{const b=toile(96,128),x=b.c;x.fillStyle='#ffc52e';x.beginPath();x.arc(48,52,40,0,7);x.fill();x.lineWidth=7;x.strokeStyle='#fff8e6';x.stroke();x.fillStyle='#3b2210';x.font='64px '+PO;x.textAlign='center';x.textBaseline='middle';x.fillText('!',48,56);x.beginPath();x.moveTo(36,88);x.lineTo(60,88);x.lineTo(48,112);x.fill();const s=new T.Sprite(new T.SpriteMaterial({map:b.t,transparent:true,depthTest:false}));s.scale.set(.5,.66,1);s.renderOrder=7;s.visible=false;DG.add(s);return s})();
const BUL=['Ah, te voilà enfin ! Moi, c’est Barnabé. Je garde ce domaine depuis... oh, depuis toujours.','Avant, il y avait un vrai village ici. Il reste une cabane et trois poules, mais la terre est bonne.','Construis des maisons et des gens viendront s’installer. Nourris-les avec ce que font tes fermes : chacun t’aidera dans son métier.','Un jour il y aura une mine, un marché, peut-être même des îles. Reviens me voir, je te dirai ce qui nous manque !'];
function etapeGd(dt){GD.z=gt()+1.8;const d=hypot(J.x-GD.x,J.z-GD.z);if(d<.62&&d>.001){J.x=GD.x+(J.x-GD.x)/d*.62;J.z=GD.z+(J.z-GD.z)/d*.62}
 const p=d<2.2&&!B.on;if(p!=GD.pres){GD.pres=p;if(!p&&!DO.gd)GD.b=0;barre()}
 tourne(GD,p?Math.atan2(J.x-GD.x,J.z-GD.z):-.6,dt);
 if((GD.ct-=dt)<=0){GD.ct=1;GD.bang=!DO.gd||pretG()||DO.dn>=5&&coffresG().some(z=>capC0(ZS[z])>0&&ZS[z].co>=capC0(ZS[z])*.999)}}
function dessineGd(){dessine('bn',GD,'libre');GDS.visible=GD.bang&&!B.on&&!(parle&&parle.h==GD);GDS.position.set(GD.x,2.85+sin(t0*3)*.08,GD.z)}
function parleGd(){if(!DO.gd){if(GD.b<BUL.length){const t=GD.b==1&&DO.it.length>12?'Regarde-moi ça, le village revit déjà ! Il ne lui manquait que toi.':BUL[GD.b];dit(GD,t,40);GD.b++;bip(330,.08,'triangle',.05);bip(262,.1,'triangle',.05,.09);barre();return}DO.gd=1;GD.b=0;parle=null;save();barre()}ouvreGd()}
/* son panneau : le niveau, ce qui manque, ce que ça débloque, ce que le village rapporte */
const PHG=['Belle journée pour poser des pavés.','Gaspard a encore chanté en coupant du bois.','Les poules ont pondu de bonne heure.','Le vent sent le pain chaud.','J’ai vu un renard du côté de l’étang.','Un village, c’est d’abord des voisins.'],PHN=['Il neige sur les toits, c’est beau, non ?','Une lanterne, une écharpe, et tout va bien.','Les enfants veulent un bonhomme de neige à l’entrée.'];
function phraseGd(){if(GD.rb){const g=GD.rb;GD.rb=0;return'Tu avais déjà agrandi ? Tiens, je te rends ça : '+fmt(g)+' cœurs.'}if(DO.dn>=10)return'Epivale est la plus belle des vallées. Merci.';if(pretG())return'Tout y est ! On fête ça ?';if(DO.vi.some(v=>v.f===0))return'Certains ont le ventre vide. Le cellier a besoin de provisions.';if(DO.vi.length<capH()&&lits().length<=DO.vi.length)return'Plus un lit de libre. Une maison, peut-être ?';const l=NOEL?PHN.concat(PHG):PHG;return l[(DO.j+DO.dn)%l.length]}
let gdO='nv';const coffresG=()=>ZS.map((o,z)=>o&&ouverte(z)?z:-1).filter(z=>z>=0);
function ouvreGd(o){if(o)gdO=o;const T0=[['nv','bn','Niveau']];if(DO.dn>=5)T0.push(['fe','cash','Fermes',coffresG().filter(z=>capC0(ZS[z])>0&&ZS[z].co>=capC0(ZS[z])*.999).length||'']);if(!T0.some(t=>t[0]==gdO))gdO='nv';ouvreF('gd');rail('gdO',T0,gdO);vueGd()}
function vueGd(){const e=$('gdL'),n=max(1,DO.dn),q=DN[n],N=DN[n+1];$('gdT').innerHTML=mon('coeur',fmt(DO.co));if(e.dataset.k!=gdO){e.dataset.k=gdO;e.scrollTop=0}
 if(gdO=='fe'){e.innerHTML=vueFermes();return}
 let h=`<div class="cht">${im('bn')}<b>Domaine niveau ${n} · ${q.n}<span>Barnabé : « ${phraseGd()} »</span></b><i>${n} / 10</i></div>`;
 if(N){const B0=besoinsG(n+1),p=projetG(n+1),rs=resteG(n+1),pr=pretG(),pa=rs.some(k=>dispG(k)>0);
  h+=`<div class="chc"><div class="obs">${B0.map(([i,t,a,b,s])=>`<div class="li${a>=b?' fa':''}">${im(i)}<div><b>${t}</b>${jauge(a,b)}${a>=b?'':`<span>${s}</span>`}</div>${a>=b?okT('Fait'):''}</div>`).join('')}<div class="li${rs.length?'':' fa'}">${im('d_cabane')}<div><b>Projet du village</b><span class="pj">${Object.keys(p).map(k=>`<span class="co${(DO.dp[k]||0)>=p[k]?' ok':''}"><img src="${ur(icG(k))}" alt="${nomG(k)}">${fmt(DO.dp[k]||0)} / ${fmt(p[k])}</span>`).join('')}</span></div>${rs.length?`<button data-g="ap" class="or" ${pa?'':'disabled'}>Apporter</button>`:okT('Livré')}</div></div>
  <div class="chd"><b class="gdn">Niveau ${n+1} : ${N.n}</b><div class="rcs">${N.d.map(([i,t])=>`<div class="rc">${im(i)}<b>${t}</b></div>`).join('')}</div><button data-g="up" class="or" ${pr?'':'disabled'}>${pr?'Monter au niveau '+(n+1):'Pas encore prêt'}</button></div></div>`;
  if(n+2<=10)h+=`<div class="gdS">${DN.slice(n+2).map((d,i)=>`<span>${im('cadI')}Niveau ${n+2+i} : ${d.d[0][1]}</span>`).join('')}</div>`}
 else h+=`<div class="vide">${im('bn')}<b>Tu es le gardien d’Epivale</b><span>Le village est au plus haut. Barnabé peut enfin s’asseoir.</span></div>`;
 const nt=DO.vi.filter(v=>auT(VIL[v.i].k)).length,rp=Math.round((1-remP())*100);
 h+=`<div class="gdA"><b>Ton village aujourd’hui</b><span>${im('cash')}Ventes des fermes +${chP()} % grâce au charme</span>${rp?`<span>${im('statue1')}Portes des mondes −${rp} %</span>`:''}<span>${im('vi0')}${DO.vi.length?nt+' habitant'+(nt>1?'s':'')+' au travail sur '+DO.vi.length:'Personne au village pour l’instant'}</span>${halleOK()?`<span>${im('d_halle')}La halle a vendu pour ${fmt(DO.st.hv||0)} cœurs</span>`:''}</div>`;
 e.innerHTML=h}
function vueFermes(){const l=coffresG();let t=0;const h=l.map(z=>{const o=ZS[z],cp=capC0(o),c=floor(o.co||0),pl=cp>0&&(o.co||0)>=cp*.999,r=DO.rg[z];t+=c;return`<div class="li${pl?' pr':''}">${im(ZN[z].it[0])}<div><b>${ZN[z].nom}</b>${jauge(c,max(1,floor(cp)))}<span>${pl?'Coffre plein':'Se remplit sans toi'}</span></div>${DO.dn>=8?`<button data-r="${z}" class="${r?'go':''}">${r?'Régisseur : oui':'Régisseur : non'}</button>`:''}</div>`}).join('');
 return`<div class="cht">${im('cash')}<b>La diligence<span>${DO.dn>=8?'Elle rapporte ici l’argent de tes fermes. Le régisseur en dépense la moitié en améliorations.':'Elle rapporte ici l’argent de tes fermes.'}</span></b></div><div class="obs">${h}</div><button data-c="ou" class="or" ${t>=1?'':'disabled'}>Ouvrir les coffres ${mon('cash',fmt(t))}</button>`}
function apporteGd(b){const n=DO.dn+1,p=projetG(n);let t=0;for(const k of Object.keys(p)){const m=prendG(k,p[k]-(DO.dp[k]||0));if(m>0){DO.dp[k]=(DO.dp[k]||0)+m;t+=m;if(b&&b.isConnected)gicle(b,icG(k),min(8,m),$('gdT'))}}if(!t){if(b)refuse(b);return}fanfare();save();vueGd()}
function monteDom(){if(!pretG())return;const n=++DO.dn,q=DN[n];DO.dp={};const rb=rembTer();charme();bordure();betesDom();carteD();save();$('gd').classList.remove('on');pause=false;const l=[...q.d];if(rb)l.push(['coeur','+'+fmt(rb),'Terrain déjà payé, rendu']);
 fete('Domaine niveau '+n,q.n,l,()=>{},'bn');for(let i=0;i<4;i++)eclat('conf',J.x+(random()-.5)*5,2,J.z+(random()-.5)*5,20,6)}
/* la diligence ramène les coffres ; le régisseur achète l'amélioration la moins chère avec la moitié */
function diligence(b){let g=0,r=0;for(const z of coffresG()){const c=ouvreCoffre(z);if(!c)continue;g+=c.g;if(DO.dn>=8&&DO.rg[z])r+=regisseur(z,floor(c.g/2))}if(!g)return;fanfare();vib('g');if(b&&b.isConnected)gicle(b,'cash',12,$('gdT'));annonce('cash','+'+fmt(g),'Les coffres de tes fermes'+(r?', '+r+(r>1?' améliorations achetées':' amélioration achetée'):''));save();vueGd()}
function regisseur(z,bud){const o=ZS[z],lz=o.L,sv={...L},zc=Zc,zz=Z;let n=0;
 // les conditions des améliorations lisent L et Z : on prête ceux de la ferme le temps du calcul
 try{for(const k in L)L[k]=lz[k]||0;Zc=z;Z=ZN[z];for(let i=0;i<30;i++){let m=null,mc=1e99;for(const id in PADS){if(/^(region|statue|bottes)$/.test(id))continue;const a=PADS[id];if(!a.s())continue;const c=cout(a);if(c!=null&&c<mc){mc=c;m=a}}if(!m||mc>bud||mc>J.arg)break;bud-=mc;J.arg-=mc;L[m.id]++;lz[m.id]=L[m.id];n++}}
 finally{for(const k in L)L[k]=sv[k];Zc=zc;Z=zz}return n}
$('gdO').onclick=e=>{const b=e.target.closest('button');if(b){pop(480);ouvreGd(b.dataset.o)}};$('gdX').onclick=()=>fermeF('gd');
$('gdL').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.c=='ou')diligence(b);else if(d.r!=null){DO.rg[d.r]=DO.rg[d.r]?0:1;bip(520,.06);save();vueGd()}};
/* les métiers : un habitant nourri qui a son lieu de travail au village y travaille vraiment (effet x1,5) */
const LIEU={prod:c=>c.id=='moulin',bebe:c=>c.an&&!c.libre,vif:c=>c.id=='feu'||c.id=='kiosque',charme:c=>c.id=='serre',coeur:c=>c.id=='kiosque',pousse:c=>c.id=='serre'||c.id=='pommier',force:c=>c.id=='forge',prix:c=>c.id=='halle'},
 LIEUN={prod:'un moulin',bebe:'un enclos',vif:'un feu de camp ou un kiosque',charme:'une serre',coeur:'un kiosque',pousse:'une serre ou un pommier',force:'une forge',prix:'la halle du marché',mine:'la mine ouverte'};
function auT(k){const t=performance.now();if(!auT.s||t-auT.t>1000){auT.t=t;const s=auT.s=new Set();if(DO.dn>=2)for(const v of DO.vi){if(v.f===0)continue;const q=VIL[v.i].k,f=LIEU[q];if(q=='mine'?mineOK():!f||DO.it.some(o=>!reste(o)&&CATM[o.t]&&f(CATM[o.t])))s.add(q)}}return auT.s.has(k)}
const amiK=k=>(DO.vi.find(v=>VIL[v.i].k==k)||{a:0}).a;
// ce qu'ils produisent vraiment, en direct comme en absence (appelé par charrettes)
const OUV={bois:0,pierre:0,mine:0};let HV=0;
function ouvrage(dt){if(DO.dn>=2){for(const k of MT)if(auT(k)){OUV[k]+=dt*.1;const m=floor(OUV[k]);if(m){OUV[k]-=m;DO.res[k]=max(DO.res[k],min(RESM(),DO.res[k]+m))}}
  if(auT('mine')&&DO.mp>0){OUV.mine+=dt/600;while(OUV.mine>=1){OUV.mine--;DO.mi[filon(DO.mp,random)]++}}}
 venteHalle(dt)}
/* la halle du marché : vend toute seule ce qui dépasse la moitié du cellier, jamais ce que demande le projet */
const halleOK=()=>DO.dn>=4&&DO.it.some(o=>o.t=='halle'&&!reste(o)),VALH=[.1,.25,.6,.4,1.4];
function venteHalle(dt){HV+=dt;if(HV<60)return;const f=floor(HV/60);HV-=f*60;if(!halleOK())return;const ma=auT('prix')?2*(1+.2*amiK('prix')):1,cap=capC(),bes=projetG(DO.dn+1);let g=0;
 for(let i=0;i<f;i++){let n=Math.round(30*ma);while(n>0){let k=null,m=cap*.5;for(const q in DO.ce)if(ZDE[q]&&!bes[q]&&DO.ce[q]>m+1){m=DO.ce[q];k=q}if(!k)break;const s=min(n,floor(DO.ce[k]-cap*.5));if(s<1)break;DO.ce[k]-=s;n-=s;const[z,j]=ZDE[k];g+=s*VALH[j]*(1+.5*z)}}
 if(g>0){g=Math.round(g);DO.bo=min(bocalM(),(DO.bo||0)+g);DO.st.hv=(DO.st.hv||0)+g}}
// Firmin au stand : la commande est payée tout de suite, en cœurs à ramasser
function paieCmd(c,x,z){const i=DO.cmd.indexOf(c);if(i<0)return;DO.cmd.splice(i,1);plus('cm');cmT=min(cmT,12);const n=min(12,max(1,floor(c.c/5)));for(let j=0;j<n;j++)piece(x,z+1.6,floor(c.c*(j+1)/n)-floor(c.c*j/n));if(random()<.25)DO.et=(DO.et||0)+1;flot('Firmin te paie !',x,3.6,z)}
const nCmd=()=>3+(DO.dn>=4?1:0)+(auT('cmd')?1:0),miU=m=>m&&auT('force')?Object.fromEntries(Object.entries(m).map(([k,v])=>[k,ceil(v*.75)])):m;
// le panneau de l'arche porte le nom du niveau
function panneauA(t){const n=max(1,DO.dn||1),b=toile(512,84),x=b.c;x.fillStyle=n>=10?'#ffe9a0':'#fff1d6';x.fillRect(0,0,512,84);x.fillStyle='#6b3f1f';x.font='50px '+PO;x.textAlign='center';x.textBaseline='middle';const w=x.measureText(DN[n].n).width;if(w>480)x.font=floor(50*480/w)+'px '+PO;x.fillText(DN[n].n,256,46);const m=new T.Mesh(new T.PlaneGeometry(2.78,.46),new T.MeshLambertMaterial({map:b.t}));m.userData.pa=1;m.position.set(0,2,t+.4+.14);return m}

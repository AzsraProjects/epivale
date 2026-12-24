/* ========== SONS D'AMBIANCE ========== */
let bruit=null,mus=true,musT=2,musN=0,ambT=3;
function note(f,d,v,ty='sine'){if(!AC||muet)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
const GAM=[0,2,4,7,9,12,14,16],ACC=[0,-3,5,-5];
function ambiant(dt){if(!AC||muet){if(bruit)bruit.gain.value=0;return}
 if(!bruit&&plu>.05){const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=1500;bruit=AC.createGain();bruit.gain.value=0;s.connect(f).connect(bruit).connect(AC.destination);s.start()}
 if(bruit)bruit.gain.value=MI.on||NOEL?0:plu*.028;
 if((ambT-=dt)<=0){ambT=1.5+random()*4;if(MI.on){if(random()<.6)note(900+random()*500,.5,.012)}else if(nuit>.6&&plu<.3){for(let i=0;i<3;i++)bip(3900,.035,'sine',.006,i*.07)}else if(nuit<.3&&plu<.3){const f=1900+random()*900;for(let i=0;i<2+random()*3;i++)bip(f+random()*300,.07,'sine',.009,i*.11)}}
 if(mus&&NOEL&&!MI.on)airNoel(dt);/* hors de cet appel, la musique de Noël se tait seule en fondu */else if(mus&&(musT-=dt)<=0){const lent=nuit>.5||MI.on,b=(MI.on?196:lent?220:261.6)*2**(ACC[floor(musN/8)%4]/12);if(musN%8==0){note(b/2,4.5,.035);note(b*.75,4,.016)}if(random()<(lent?.6:.78))note(b*2**(GAM[floor(random()*GAM.length)]/12)*(lent?1:1),2.4,.02,'triangle');musN++;musT=lent?.86:.56}}
/* ========== HABITANTS ========== */
const HAB=[];
const lits=()=>DO.it.flatMap(o=>reste(o)?[]:Array(LITS[o.t]||0).fill(o)),effet=k=>{const v=DO.vi.find(v=>VIL[v.i].k==k&&v.f!==0);return v?(1+v.a*.2)*(auT(k)?1.5:1):0};
let arrT=8,envT=3,bbT=60;const niveauZ=()=>ZN.reduce((a,_,z)=>ouverte(z)?z:a,0);
function envie(v){const n={};for(const o of DO.it)if(!reste(o))n[o.t]=(n[o.t]||0)+1;const l=CAT.filter(c=>c.z<=niveauZ()&&!c.plat&&!c.tres&&!c.recomp&&!c.fete&&!c.ra&&!(c.dn>DO.dn)&&(!c.mi||DO.mp>3)&&!DO.vi.some(w=>w.e&&w.e.t==c.id)&&c.co<=120+DO.co+chC*4),neuf=l.filter(c=>!n[c.id]),q=neuf.length?neuf:l;if(!q.length)return;const c=q[floor(random()*min(q.length,8))];v.e={t:c.id,n:(n[c.id]||0)+1}}
function maisons(){const l=lits();HAB.forEach((h,i)=>{h.ho=l[i]||null})}
function peupleHab(){HAB.length=0;const t=TAILLE[TI()];DO.vi.forEach(v=>HAB.push({v,x:(random()-.5)*t,z:(random()-.5)*t,ry:0,ph:0,vit:0,t:random()*3,y:0,cd:0,in:true}));maisons();carteD();HAB.slice().sort((a,b)=>(a.v.j==DO.j)-(b.v.j==DO.j)).slice(0,dehors()).forEach(h=>{h.in=false;h.duree=30+random()*70;for(let i=0;i<30;i++){h.x=(random()-.5)*t*1.4;h.z=(random()-.5)*t*1.4;if(libreD(h.x,h.z))break}})}
const PAR={prod:['Le moulin tourne bien aujourd’hui !','Ça sent la farine, non ?'],bebe:['J’ai soigné un petit agneau ce matin.','Les animaux t’adorent, tu sais.'],bois:['Un bel arbre se coupe en douceur.','Le bois sec chante dans la cheminée.'],pierre:['Chaque pierre a sa place.','J’ai taillé un cœur dans du granit.'],cmd:['Du courrier pour toi : des bisous !','Je connais tous les chemins d’ici.'],vif:['Passe goûter ma soupe ce soir !','Un bon repas et tout va mieux.'],mine:['En bas, écoute bien : ça résonne.','Plus on descend, plus ça brille.'],charme:['Tu as vu mes nouvelles fleurs ?','Ça manque de couleurs par là-bas.'],coeur:['Je compose une chanson sur ta ferme.','La la laaa... pardon !'],pousse:['La terre est bonne cette année.','Un peu de pluie et tout repart.'],force:['Tes outils sont bien affûtés.','Rien ne vaut le chant de l’enclume.'],prix:['Les affaires sont bonnes !','Tes produits partent comme des petits pains.']};
let parle=null;const dit=(h,t,d=3.6)=>{parle={h,t,d};$('dit').textContent=t};
function habitants(dt){const l=lits(),t=TAILLE[TI()]-.6;
 if(DO.vi.length<min(VIL.length,l.length,capH())&&nuit<.5&&(arrT-=dt)<=0){arrT=35;const lib=VIL.map((_,i)=>i).filter(i=>!DO.vi.some(v=>v.i==i)),pr=DO.vi.length<2?lib.slice(0,3):lib,i=pr[floor(random()*pr.length)],v={i,a:0,j:DO.j,e:null};DO.vi.push(v);const h={v,x:0,z:gt()+7,ry:PI,ph:0,vit:0,t:0,y:0,cd:12,oc:[{x:0,z:gt()-3,g:'rien',t:5}]};HAB.push(h);maisons();dit(h,'Bonjour ! Moi c’est '+VIL[i].nom+', '+VIL[i].met+'. Je m’installe chez toi !',6);fanfare();save()}
 if((envT-=dt)<=0){envT=2;maisons();for(const h of HAB){const v=h.v;if(!v.e){if(random()<.12)envie(v)}else if(DO.it.filter(o=>o.t==v.e.t&&!reste(o)).length>=v.e.n){v.a=min(5,v.a+1);v.e=null;if(!h.in){dit(h,'Oh, merci ! C’est exactement ce que je voulais.',4.5);for(let i=0;i<5;i++)piece(h.x,h.z,5)}else DO.co+=25;fanfare();charme();save()}}}
 if(effet('bebe')&&(bbT-=dt)<=0){bbT=110/effet('bebe');const q=DO.it.filter(o=>CATM[o.t].an&&!CATM[o.t].libre&&!reste(o)&&(o.bb||0)<2);if(q.length){const o=q[floor(random()*q.length)];o.bb=(o.bb||0)+1;betesDom();flot('Un petit est né !',o.x,2.4,o.z);for(let i=0;i<4;i++)GR.push({k:'coeur',x:o.x+(random()-.5)*2,y:1,z:o.z+(random()-.5)*2,vx:0,vy:4,vz:0,t:1.2,r:0})}}
 vieHab(dt)}
function dessineHab(){for(const h of HAB)if(!h.in)dessineVie('vi'+h.v.i,h,h.v.i);VIS.forEach((a,i)=>dessineVie(a.v,a,i))}
/* ========== LA VIE DU DOMAINE : chemins, métiers, visites ========== */
// carte des cases libres (demi-mètre) : on contourne maisons, enclos et meubles au lieu de s'y cogner
const GC={n:0,t:0,b:null,cle:'',c:0};
function carteD(){const t=TAILLE[TI()];let k=t+'';for(const o of DO.it)k+=o.t[0]+o.x+','+o.z+','+o.r+(reste(o)?'r':'');if(k==GC.cle)return;GC.cle=k;GC.v=(GC.v||0)+1;const n=GC.n=t*4;GC.t=t;const b=GC.b=new Uint8Array(n*n);
 for(const o of DO.it){const c=CATM[o.t];if(c.plat||o.t=='kiosque')continue;const[w,d]=dims(o),q=reste(o)||c.an&&!c.libre?1:c.solide?min(1.02,c.solide):o.t=='feu'?.42:c.libre?.55:c.cat=='nature'?.8:.6,X=w/2*q+.3,Z=d/2*q+.3;for(let i=max(0,ceil((o.x-X+t)*2-.5));i<=min(n-1,floor((o.x+X+t)*2-.5));i++)for(let j=max(0,ceil((o.z-Z+t)*2-.5));j<=min(n-1,floor((o.z+Z+t)*2-.5));j++)b[j*n+i]=1}}
const caseD=(x,z)=>[max(0,min(GC.n-1,floor((x+GC.t)*2))),max(0,min(GC.n-1,floor((z+GC.t)*2)))],libreD=(x,z)=>{if(!GC.b)carteD();const[i,j]=caseD(x,z);return!GC.b[j*GC.n+i]};
function presL(x,z){const[a,b]=caseD(x,z),n=GC.n;let m=1e9,q=null;for(let r=0;r<14&&!q;r++)for(let j=b-r;j<=b+r;j++)for(let i=a-r;i<=a+r;i++){if(max(abs(i-a),abs(j-b))!=r||i<0||j<0||i>=n||j>=n||GC.b[j*n+i])continue;const d=hypot(i-a,j-b);if(d<m){m=d;q=j*n+i}}return q}
const droit=(ax,az,bx,bz)=>{const l=ceil(hypot(bx-ax,bz-az)*5);for(let i=0;i<=l;i++)if(!libreD(ax+(bx-ax)*i/l,az+(bz-az)*i/l))return false;return true};
function cheminD(ax,az,bx,bz){if(!GC.b)carteD();if(libreD(bx,bz)&&droit(ax,az,bx,bz))return[[bx,bz]];const n=GC.n,s=presL(ax,az),f=presL(bx,bz);if(s==null||f==null)return[[bx,bz]];const g=new Float32Array(n*n).fill(1e9),de=new Int32Array(n*n).fill(-1),fx=f%n,fz=floor(f/n),H=[[0,s]];g[s]=0;let best=s,bd=1e9;
 const po=(v,k)=>{H.push([v,k]);let i=H.length-1;while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pr=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[i][0]<=H[c][0])break;[H[c],H[i]]=[H[i],H[c]];i=c}}return r};
 while(H.length){const k=pr()[1],x=k%n,z=floor(k/n),h=hypot(x-fx,z-fz);if(h<bd){bd=h;best=k}if(k==f)break;if(g[k]<0)continue;const gk=g[k];g[k]=-1;for(let dz=-1;dz<2;dz++)for(let dx=-1;dx<2;dx++){if(!dx&&!dz)continue;const X=x+dx,Z=z+dz;if(X<0||Z<0||X>=n||Z>=n)continue;const q=Z*n+X;if(GC.b[q]||g[q]<0||dx&&dz&&(GC.b[z*n+X]||GC.b[Z*n+x]))continue;const c=gk+(dx&&dz?1.414:1);if(c<g[q]){g[q]=c;de[q]=k;po(c+hypot(X-fx,Z-fz),q)}}}
 const P=[];for(let k=best;k!=-1&&k!=s;k=de[k])P.push([(k%n+.5)/2-GC.t,(floor(k/n)+.5)/2-GC.t]);P.push([(s%n+.5)/2-GC.t,(floor(s/n)+.5)/2-GC.t]);P.reverse();if(best==f&&libreD(bx,bz))P.push([bx,bz]);
 // on tend la corde : de vraies lignes droites, pas des escaliers
 const R1=[];let a=0;if(!libreD(ax,az))R1.push(P[0]);while(a<P.length-1){let b=P.length-1;while(b>a+1&&!droit(...P[a],...P[b]))b--;R1.push(P[b]);a=b}return R1.length?R1:[P[0]]}
function suit(a,x,z,v,dt){if(!a.ch||a.cv!=GC.v||hypot(a.gX-x,a.gZ-z)>.6){a.ch=cheminD(a.x,a.z,x,z);a.cv=GC.v;a.gX=x;a.gZ=z}if(!a.ch.length){a.vit=0;return true}if(marche(a,a.ch[0][0],a.ch[0][1],v,dt)){a.ch.shift();if(!a.ch.length)return true;a.vit=v}return false}
/* une occupation = une suite d'étapes : aller quelque part, y faire quelque chose de lisible */
const auBord=o=>{const[w,d]=dims(o),L0=[];for(let i=0;i<14;i++){const q=i%4,e=.62,x=o.x+(q<2?(q?-1:1)*(w/2+e):(random()-.5)*w*.8),z=o.z+(q>1?(q>2?-1:1)*(d/2+e):(random()-.5)*d*.8);if(abs(x)<GC.t-.3&&abs(z)<GC.t-.3&&libreD(x,z))L0.push([x,z])}return L0.length?L0[0]:null},
 unDe=(...t)=>{const l=DO.it.filter(o=>!reste(o)&&t.includes(o.t));return l[floor(random()*l.length)]},unF=f=>{const l=DO.it.filter(o=>!reste(o)&&f(CATM[o.t],o));return l[floor(random()*l.length)]},
 face=(o,g,t,p)=>{const q=o&&auBord(o);return q?{x:q[0],z:q[1],fx:o.x,fz:o.z,g,t,...p}:null},porteD=o=>{const[x,z]=loc(o,0,dims({...o,r:0})[1]/2+.55);return{x,z,fx:o.x,fz:o.z}};
const comptoirD=(g,t,p)=>{const[x,z]=POSC();return{x:x+(random()-.5)*2,z:z-1.7,fx:x,fz:z,g,t,...p}},depotD=p=>{const[x,z]=POSD();return{x,z:z-1.5,fx:x,fz:z,g:'pose',t:1,...p}};
const ressource=(k,out)=>{const l=RS.filter(a=>a.k==k&&a.g>=1);if(!l.length)return null;const a=l[floor(random()*min(l.length,8))],an=Math.atan2(-a.x,-a.z);return[{x:a.x+sin(an)*1.05,z:a.z+cos(an)*1.05,fx:a.x,fz:a.z,g:out,t:7,ra:a},depotD({p:k,np:4})]};
const METV={
 prod:()=>{const m=unDe('moulin');return m?[face(m,'main',2.5),comptoirD('pose',1.2,{p:'ble',np:7})]:[comptoirD('main',3)]},
 bebe:()=>[face(unF(c=>c.an&&!c.libre),'soin',6),face(unF(c=>c.an),'soin',5)],
 bois:()=>ressource('bois','hache0'),pierre:()=>ressource('pierre','pioche0'),mine:()=>ressource('pierre','pioche0'),
 cmd:()=>{const l=[];for(let i=0;i<3;i++){const o=unF((c,o)=>LITS[o.t]);if(o)l.push({...porteD(o),g:'pose',t:1.6,p:'cadN',np:1})}return[comptoirD('main',1.5),...l]},
 vif:()=>{const b=unDe('kiosque','feu','banc','fontaine');return b?[face(b,'pose',2,{p:'tarte',np:2}),face(b,'rien',5)]:null},
 charme:()=>[0,1,2].map(()=>face(unDe('fleurs','buisson','cerisier'),'eau',4)),pousse:()=>[face(unDe('pommier','chene','serre','buisson'),'eau',5),face(unDe('pommier','serre','fleurs'),'eau',4),comptoirD('pose',1.2,{p:'ble',np:4})],
 coeur:()=>[face(unDe('kiosque','feu','fontaine','banc'),'zic',13)],force:()=>{const f=unDe('forge');return f?[{...porteD(f),g:'pioche0',t:9,et:1}]:ressource('pierre','pioche0')},prix:()=>[comptoirD('main',10)]};
const assise=()=>{const o=unDe('banc');if(!o||HAB.concat(VIS).some(h=>h.et&&h.et.ba==o))return null;const[x,z]=loc(o,0,1);return[{x,z,g:'assis',t:14+random()*10,ba:o}]};
function occupe(h){const k=h.v&&VIL[h.v.i].k,soir=DO.h>18.2,r=random();let l=null;
 if(soir&&r<.6){const f=unDe('feu');l=f&&[face(f,'rien',14+random()*8)]}
 if(!l&&r<.62&&METV[k])l=METV[k]();
 if(!l&&r<.76)l=assise();
 if(!l&&r<.9){const o=HAB.find(o=>o!=h&&!o.in&&o.et&&o.la&&['rien','assis','main','zic'].includes(o.et.g)&&o.et.t>4);if(o){const an=random()*6.3,x=o.x+sin(an)*1.15,z=o.z+cos(an)*1.15;if(libreD(x,z)){o.et.t+=3;l=[{x,z,fx:o.x,fz:o.z,g:'cause',t:6,av:o}]}}}
 if(!l){const o=unF(c=>!c.plat);l=[face(o,'rien',6+random()*6)]}
 return l.filter(Boolean)}
// avance dans la suite d'étapes ; rend vrai quand tout est fait
function agit(h,v,dt){if(!h.et){h.et=(h.oc||(h.oc=[])).shift();h.la=0;if(!h.et)return true;h.et.max=45}const e=h.et;
 if(!h.la){e.max-=dt;if(vaD(h,e.x,e.z,v,dt)){h.la=1;h.sw=0;if(e.ba){const[x,z]=loc(e.ba,random()<.5?.4:-.4,.06);h.x=x;h.z=z;h.ry=-e.ba.r*PI/2;h.y=.06}}else if(e.max<0){h.et=null}return false}
 h.vit=0;e.t-=dt;if(e.fx!=null)tourne(h,Math.atan2(e.fx-h.x,e.fz-h.z),dt);
 if(/^(hache|pioche)/.test(e.g)){h.sw+=dt*1.7;if(h.sw>=1){h.sw=0;const X=h.x+sin(h.ry)*.9,Z=h.z+cos(h.ry)*.9;eclat(e.et?'grain':e.g=='hache0'?'copeau':'gravier',X,.8,Z,4,2.2);if(e.ra)e.ra.w=1}}
 else if(e.g=='eau'){if(random()<dt*9)GR.push({k:'goutte',x:h.x+sin(h.ry)*.8,y:1,z:h.z+cos(h.ry)*.8,vx:sin(h.ry)*1.2+random()-.5,vy:.5,vz:cos(h.ry)*1.2+random()-.5,t:.5,r:0})}
 else if(e.g=='zic'&&(e.b=(e.b||0)-dt)<0){e.b=.6;const d=hypot(h.x-J.x,h.z-J.z);if(d<11)note([392,440,523,587,659][floor(random()*5)],.4,.03*(1-d/11),'triangle');if(random()<.3)GR.push({k:'petale',x:h.x,y:2.2,z:h.z,vx:random()-.5,vy:1,vz:0,t:1.6,r:0,g:.5})}
 if(e.t<=0){if((e.g=='soin'||e.g=='cause')&&random()<.7)GR.push({k:'coeur',x:h.x,y:2.2,z:h.z,vx:0,vy:4,vz:0,t:1,r:0});if(e.ba){const[x,z]=loc(e.ba,0,1);h.x=x;h.z=z;h.y=0}h.et=null;if(e.fin)e.fin()}
 return false}
const debout=h=>{if(h.et&&h.la&&h.et.ba){const[x,z]=loc(h.et.ba,0,1);h.x=x;h.z=z}h.y=0;h.et=null;h.oc=[]};
/* peu de monde dehors à la fois : les autres sont chez eux et sortent à tour de rôle */
const dehors=()=>nuit>.6?0:min(3,2+TI());let sorT=0,carT=0;
function vieHab(dt){if((carT-=dt)<=0){carT=1;carteD()}const nui=DO.h>20.6||DO.h<6.4,pl=plu>.6;let n=0;for(const h of HAB)if(!h.in&&!h.ren)n++;
 if((sorT-=dt)<=0){sorT=3;if(!nui&&!pl&&n<dehors()){const l=HAB.filter(h=>h.in).sort((a,b)=>(a.v.j==DO.j)-(b.v.j==DO.j)||(a.vu||0)-(b.vu||0)),h=l[0];if(h){h.in=false;h.ren=0;const q=h.ho?porteD(h.ho):{x:0,z:gt()+7};h.x=q.x;h.z=q.z;h.ry=h.ho?Math.atan2(q.x-h.ho.x,q.z-h.ho.z):PI;h.y=0;h.et=null;h.oc=[];h.ch=null;h.duree=60+random()*50}}}
 for(const h of HAB){h.cd-=dt;h.vit=0;if(h.in)continue;h.duree=(h.duree??80)-dt;
  const dj=hypot(J.x-h.x,J.z-h.z);if(dj<1.9&&!B.on&&h.cd<=0){h.cd=14;h.arr=3.4;salue(h)}
  if((h.arr=(h.arr||0)-dt)>0&&dj<3){if(!(h.et&&h.et.ba&&h.la))tourne(h,Math.atan2(J.x-h.x,J.z-h.z),dt);continue}
  if(!h.ren&&(nui||pl||h.duree<0&&!(h.et&&h.la))){debout(h);h.ren=1;h.rt=0;h.ch=null}
  if(h.ren){const q=h.ho&&DO.it.includes(h.ho)?porteD(h.ho):{x:0,z:gt()+7};h.rt+=dt;if(vaD(h,q.x,q.z,nui||pl?2.7:1.9,dt)||h.rt>40){h.in=true;h.ren=0;h.vu=T0}continue}
  if(agit(h,1.9,dt))h.oc=occupe(h)}
 const T1=HAB.filter(h=>!h.in).concat(VIS);for(let i=0;i<T1.length;i++)for(let j=i+1;j<T1.length;j++){const a=T1[i],b=T1[j],dx=a.x-b.x,dz=a.z-b.z,d=hypot(dx,dz);if(d<.7&&d>.01){const f=(.7-d)*dt*2;for(const[q,s]of[[a,1],[b,-1]]){if(q.vit<.1)continue;const X=q.x+dx/d*f*s,Z=q.z+dz/d*f*s;if(libreD(X,Z)){q.x=X;q.z=Z}}}}}
function salue(h){const v=h.v,q=VIL[v.i];let tx;if(v.j!=DO.j){v.j=DO.j;for(let i=0;i<3;i++)piece(h.x,h.z);tx=nuit>.5?'Belle nuit, pas vrai ? Tiens, c’est pour toi.':'Bonjour ! Tiens, c’est pour toi.'}else if(v.e&&random()<.6)tx='Je rêve d’avoir ça ici : '+CATM[v.e.t].nom.toLowerCase()+'.';else if(plu>.5&&random()<.5)tx='J’adore l’odeur de la pluie.';else tx=v.f===0?'J’ai un petit creux... Il reste quelque chose au cellier ?':PAR[q.k][floor(random()*2)];dit(h,tx);bip(520+v.i*30,.08,'triangle',.05);bip(640+v.i*30,.08,'triangle',.05,.09)}
/* visiteurs : trois au plus, une vraie visite du portail au portail ; ils valent les cœurs de toute la foule d'avant */
const nbV=()=>nuit>.6?0:min(2+(auT('coeur')?1:0),nbVis());
function visite(a){const v={},l=DO.it.filter(o=>!CATM[o.t].plat&&!reste(o)&&!v[o.t]&&(v[o.t]=1)).sort((a,b)=>CATM[b.t].ch*(.4+random())-CATM[a.t].ch*(.4+random())).slice(0,4).map(o=>{const e=face(o,'rien',3+random()*2.5);if(e)e.fin=()=>{if(random()<.62+effet('coeur')*.12){GR.push({k:'coeur',x:a.x,y:2.2,z:a.z,vx:0,vy:4,vz:0,t:1,r:0});piece(a.x,a.z,max(1,Math.round(nbVis()/max(1,nbV()))))}};return e}).filter(Boolean);const s=random()<.4&&assise();if(s)l.splice(2,0,s[0]);return l}
function vieVis(dt){if(VIS.length<nbV()&&random()<dt*.3)visiteur();for(let i=VIS.length;i--;){const a=VIS[i];a.vit=0;if(!a.part&&nuit>.6){debout(a);a.part=1}if(a.part){if(vaD(a,a.i%2?1:-1,gt()+8,2.1,dt))VIS.splice(i,1);continue}if(!a.oc)a.oc=visite(a);if(agit(a,1.9,dt))a.part=1}}
const poseV=(h,m)=>h.et&&h.la?(h.et.g=='assis'?'assis':/^(hache|pioche)/.test(h.et.g)?'coupe':['soin','eau','pose','zic'].includes(h.et.g)?'porte':'libre'):h.et&&h.et.p?'porte':'libre';
function dessineVie(q,h,i){const pa=plu>.4,m=pa&&poseV(h)!='assis'?'porte':poseV(h);dessine(q,h,m);if(m=='coupe')mainOutil(h.et.g,h);if(pa)put(i%2?'para':'para2',h.x,2.55,h.z,h.ry);else if(h.et&&h.et.p&&I[h.et.p])for(let j=0;j<h.et.np;j++)put(h.et.p,h.x+sin(h.ry)*.52,.76+j*(HT[h.et.p]||.3),h.z+cos(h.ry)*.52,h.ry,h.et.p=='cadN'?.7:1)}

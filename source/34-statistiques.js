/* ========== STATISTIQUES, MOISSON DORÉE, RARETÉS ========== */
const stat=k=>k=='re'?F.recolte||0:k=='ve'?Object.values(F.v).reduce((a,b)=>a+b,0):k=='es'?POIS.filter(q=>DO.po[q.id]).length:k=='cp'?DO.cp||0:k=='mp'?DO.mp||0:k=='il'?DO.ar.il.length:k=='rt'?DO.ra.reduce((a,b)=>a+b,0):DO.st[k]||0,plus=(k,n=1)=>{DO.st[k]=(DO.st[k]||0)+n};
const FV={j:0,t:0,act:0,n:0,g:0},CHC=new T.Color(1.55,1.25,.62),CHB=new T.Color(1,1,1),CHE=new T.Color(.5,.3,.02),CHN=new T.Color(0,0,0),FDUR=11;
function gagneFV(){FV.act=.7}
function fievre(dt){FV.act=max(0,FV.act-dt);if(FV.t>0){FV.t-=dt;if((FV.g-=dt)<=0){FV.g=.12;for(let i=0;i<3;i++){const a=random()*6.3,r=random()*7;GR.length<230&&GR.push({k:random()<.25?'conf':'grain',x:J.x+cos(a)*r,y:6+random()*2,z:J.z+sin(a)*r,vx:0,vy:-2,vz:0,t:1.6,r:random()*6,g:2.5})}if(FV.t>.4)bip([523,659,784,988,1175,1319][FV.n++%6]*(FV.n%12<6?1:1.122),.11,'triangle',.045)}
  if(FV.t<=0){FV.t=0;FV.j=0;$('fv').classList.remove('on');for(let i=0;i<2;i++)naitRare(1);flot('Des raretés brillent !',J.x,3.4,J.z);fanfare();save()}}
 else if(FV.act>0){FV.j=min(1,FV.j+dt/38);if(FV.j>=1){FV.t=FDUR;FV.n=0;plus('fe');$('fv').classList.add('on');fanfare();zoom=1;flot('MOISSON DORÉE !',J.x,3.6,J.z);eclat('conf',J.x,2,J.z,40,7);try{navigator.vibrate&&navigator.vibrate([20,40,20])}catch(e){}for(const a of PL)if(!a.off&&a.g<1&&hypot(a.x-J.x,a.z-J.z)<14)a.g=max(a.g,.6)}}
 else FV.j=max(0,FV.j-dt/160)}
const RAR=[];let rarT=22;
function naitRare(pr){if(RAR.length>4)return;const l=PL.filter(a=>!a.off&&(PLANQ[Zc]?libreQ(a.x,a.z):true)&&hypot(a.x-J.x,a.z-J.z)>(pr?2.5:5)&&hypot(a.x-J.x,a.z-J.z)<(pr?8:13)&&!RAR.some(q=>hypot(q.x-a.x,q.z-a.z)<2));if(!l.length)return;const a=l[floor(random()*l.length)];RAR.push({x:a.x,z:a.z,t:0});for(let i=0;i<4;i++)bip([1319,1568,1976,2637][i],.12,'sine',.04,i*.07)}
function raretes(dt){if(!L.poules||!F.vendu)return;if(!RAR.length&&(rarT-=dt)<=0){rarT=55+random()*35;naitRare()}
 for(let i=RAR.length;i--;){const q=RAR[i];q.t+=dt;if(random()<dt*7&&GR.length<200)GR.push({k:'grain',x:q.x+(random()-.5)*.7,y:.6+random(),z:q.z+(random()-.5)*.7,vx:0,vy:1.6,vz:0,t:.8,r:0,g:0});if(q.t>.4&&hypot(J.x-q.x,J.z-q.z)<1.35){RAR.splice(i,1);const pm=!DO.ra[Zc];DO.ra[Zc]++;plus('ra');fanfare();zoom=1;eclat('conf',q.x,1,q.z,26,5);vole('rare'+Zc,q.x,1.4,q.z,J.x,2.2,J.z,null,.5);flot(RARN[Zc]+' +1',q.x,2.6,q.z);if(pm)annonce('rare'+Zc,RARN[Zc],ZN[Zc].nom);save()}}}
const rayM=new T.Mesh(new T.CylinderGeometry(.55,.2,7,14,1,true),new T.MeshBasicMaterial({color:'#ffe27a',transparent:true,opacity:.34,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));rayM.visible=false;const RAYS=[rayM,...[1,2,3,4].map(()=>rayM.clone())];RAYS.forEach(m=>sc.add(m));
function dessinePlus(dt){const dF=!dom;const f=FV.t>0?1:0;blM.color.lerp(f?CHC:CHB,min(1,dt*5));blM.emissive.lerp(f?CHE:CHN,min(1,dt*5));RAYS.forEach((m,i)=>{const q=dF&&RAR[i];m.visible=!!q;if(q){const s=min(1,q.t*2);m.position.set(q.x,3.5*s,q.z);m.scale.set(s*(1+sin(t0*4+i)*.12),s,s);if(i<3)put('rare'+Zc,q.x,1.35+sin(t0*2.6+i)*.16,q.z,t0*1.8,s*1.25)}});dessinePeche(dt);dessineGas(dt)}
/* petite carte de découverte */
let annT=0;const annQ=[];
let annL=0;function annonce(k,t,s){annQ.push([k,t,s]);if(annQ.length>4)annQ.shift();if(annT<=0)suiteAnn()}
function suiteAnn(){const e=$('ann'),oc=document.querySelector('.fen.on,#pan.on,#rw.on')&&!window.__ann;if(oc&&annQ.length){annT=.5;return}const q=annQ.shift();if(!q){e.classList.remove('on');return}annT=3.4;$('anI').src=url(q[0]);$('anT').textContent=q[1];$('anS').textContent=q[2];e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
/* ========== PÊCHE ========== */
const PE={on:0,ph:'',t:0,q:null,h:0,z:.3,v:0,f:.5,fv:0,p:0,x:0,y:0,b:0},LIEUX=['Étang du domaine','Lac gelé','Grand large'];
const lieuP=()=>dom?MI.on||IL.on||B.on?null:{l:0,x:3,z:gt()+8.3,a:.05,fx:3.2,fz:gt()+12,y:.06}:Zc==2?{l:1,x:3.3,z:-15.15,a:.25,fx:3.62,fz:-13.8,y:.14}:Zc==3?{l:2,x:22,z:3.3,a:.1,fx:22.6,fz:7.6,y:.1}:null;
const condP=c=>!c||(c=='nuit'?nuit>.5:c=='jour'?nuit<.5:plu>.3),dispoP=l=>POIS.filter(q=>q.l==l&&condP(q.q));
function hamecon(){const l=lieuP();if(!l)return stopPeche();const c=dispoP(l.l),w=c.map(q=>[60,24,8,2.2][q.r]*(DO.po[q.id]?1:1.7)),s=w.reduce((a,b)=>a+b,0);let r=random()*s,i=0;while((r-=w[i])>0&&i<c.length-1)i++;PE.q=c[i]||POIS.find(q=>q.l==l.l)}
function pecher(){const l=lieuP();if(!l||PE.on)return;PE.on=1;Object.assign(J,{x:l.x,z:l.z,vx:0,vz:0,vit:0,ry:l.a});PE.fx=l.fx;PE.fz=l.fz;PE.y=l.y;IN.x=IN.y=0;lance();majPeche()}
function lance(){PE.ph='lance';PE.t=0;hamecon();if(!PE.on)return;PE.at=6+random()*11;PE.vide=random()<.14;PE.obj=null;PE.fr=3+random()*4;if(!PE.vide&&random()<.32){const w=OBJ.map(o=>[20,11,4,1][o.r]*(DO.ov[o.id]?1:1.5));let r=random()*w.reduce((a,b)=>a+b,0),i=0;while((r-=w[i])>0&&i<OBJ.length-1)i++;PE.obj=OBJ[i]}bip(420,.12,'triangle',.05);PE.h=0}
function stopPeche(){PE.on=0;PE.ph='';majPeche()}
function toucheP(d){if(!PE.on)return;PE.h=d;if(!d)return;if(PE.ph=='mord'&&PE.obj)trouve();else if(PE.ph=='mord'){PE.ph='lutte';PE.t=0;PE.z=.3;PE.v=0;PE.f=.45;PE.fv=0;PE.ft=0;PE.p=.35;bip(520,.1);bip(780,.12,'sine',.09,.08);majPeche()}else if(PE.ph=='attend'&&PE.t>.4){flot('...',J.x,2.8,J.z)}else if(PE.ph=='prise'&&PE.t>.6)PE.t=9}
function etapePeche(dt){const l=lieuP();if(!PE.on){PE.pres=!!l&&hypot(J.x-l.x,J.z-l.z)<2.1;return false}if(!l){stopPeche();return false}
 IN.x=IN.y=0;J.vx=J.vz=J.vit=0;J.x=l.x;J.z=l.z;J.ry=l.a;PE.t+=dt;
 if(PE.ph=='lance'){if(PE.t>.55){PE.ph='attend';PE.t=0;eclat('flocon',PE.fx,PE.y+.1,PE.fz,6,1.6);bip(300,.1,'sine',.05);majPeche()}}
 else if(PE.ph=='attend'){if(PE.t>PE.fr&&PE.t<PE.at-1.6){PE.fr=PE.t+3+random()*5;PE.fre=.5;eclat('flocon',PE.fx,PE.y+.1,PE.fz,3,1.1);bip(240,.07,'sine',.035)}PE.fre=max(0,(PE.fre||0)-dt);if(PE.t>PE.at&&PE.vide){flot(['Rien cette fois','Ça n’a pas mordu','Le vide complet'][floor(random()*3)],J.x,2.8,J.z);bip(260,.14,'triangle',.04);lance();majPeche()}else if(PE.t>PE.at){PE.ph='mord';PE.t=0;eclat('flocon',PE.fx,PE.y+.1,PE.fz,12,2.6);bip(880,.09,'square',.05);bip(1175,.12,'square',.05,.1);vib('b');majPeche()}}
 else if(PE.ph=='mord'){if(PE.t>1.9){flot('Raté, il est reparti',J.x,2.8,J.z);lance();majPeche()}}
 else if(PE.ph=='lutte'){const q=PE.q,r=q.r,lz=[.4,.34,.29,.25][r];PE.v+=((PE.h?1.9:-1.7)-PE.v*1.6)*dt;PE.z+=PE.v*dt*.8;if(PE.z<0){PE.z=0;PE.v=max(0,-PE.v*.25)}if(PE.z>1-lz){PE.z=1-lz;PE.v=min(0,-PE.v*.25)}
  if((PE.ft-=dt)<=0){PE.ft=[1.3,1,.8,.65][r]*(.6+random()*.8);PE.fc=.06+random()*.88}PE.f+=(PE.fc-PE.f)*min(1,dt*[1.1,1.5,2,2.5][r]);
  const ok=PE.f>PE.z-.02&&PE.f<PE.z+lz+.02;PE.p+=dt*(ok?.33:-.17);PE.ok=ok;if((PE.b-=dt)<=0){PE.b=.13;if(ok)bip(300+PE.p*500,.04,'sine',.03)}if(random()<dt*5)eclat('flocon',PE.fx+(random()-.5)*.6,PE.y+.1,PE.fz+(random()-.5)*.5,2,1.6);
  if(PE.p>=1)attrape();else if(PE.p<=0){flot('Il s’est échappé, on relance',J.x,2.8,J.z);bip(200,.2,'triangle',.06);lance();majPeche()}}
 else if(PE.ph=='prise'){if(PE.t>2.9){lance();majPeche()}}
 dessinJauge();return true}
function trouve(){const o=PE.obj,nv=!DO.ov[o.id];DO.ob[o.id]=(DO.ob[o.id]||0)+1;DO.ov[o.id]=(DO.ov[o.id]||0)+1;plus('ob');PE.ph='prise';PE.t=0;$('peI').src=ur('ob_'+o.id);$('peT').textContent=o.nom;$('peS').textContent=(nv?'Première fois ! ':'')+'Gaston le recycleur en fera quelque chose';eclat('flocon',PE.fx,PE.y+.2,PE.fz,18,3.4);[392,523].forEach((f,i)=>bip(f,.14,'triangle',.08,i*.1));if(o.r>1){fanfare();zoom=1;eclat('conf',J.x,2.6,J.z,24,4)}save();majPeche()}
function attrape(){const q=PE.q,c=random(),cm=Math.round(q.a+(q.b-q.a)*c**1.5),o=DO.po[q.id],nv=!o,rec=o&&cm>o[1];DO.po[q.id]=[(o?o[0]:0)+1,max(cm,o?o[1]:0)];plus('po');const g=Math.round([4,8,18,50][q.r]*(1+c*.5))+(nv?[8,14,30,80][q.r]:0);DO.co+=g;PE.ph='prise';PE.t=0;PE.cm=cm;$('peI').src=url('po_'+q.id);$('peT').textContent=q.nom+', '+cm+' cm';$('peS').textContent=(nv?'Nouveau dans ton album ! ':rec?'Ton record ! ':'')+'+'+g+' cœurs';fanfare();zoom=q.r>1?1:0;eclat('flocon',PE.fx,PE.y+.2,PE.fz,18,3.4);eclat('conf',J.x,2.6,J.z,nv?26:10,4);
 const L0=POIS.filter(a=>a.l==q.l);if(nv&&L0.every(a=>DO.po[a.id])){DO.co+=150;annonce('po_'+q.id,LIEUX[q.l]+' : album complet !','Tu as trouvé ses 6 poissons. +150 cœurs')}save();majPeche()}
function majPeche(){const e=$('pe');e.className=PE.on?'on '+PE.ph:'';$('peA').textContent=PE.ph=='mord'?'!':'';document.body.classList.toggle('peche',!!PE.on);if(PE.on&&PE.ph=='lutte')$('peF').src=url('po_'+PE.q.id)}
function dessinJauge(){if(PE.ph!='lutte')return;const lz=[.4,.34,.29,.25][PE.q.r];$('peZ').style.cssText=`left:${PE.z*100}%;width:${lz*100}%;background:${PE.ok?'#5fcf6a':'#c9b98a'}`;$('peF').style.left=PE.f*100+'%';$('peP').style.width=max(0,PE.p)*100+'%'}
const filM=new T.Line(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array(27),3)),new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.85}));filM.frustumCulled=false;filM.visible=false;sc.add(filM);const RDE=[];let rdT=0;
function dessinePeche(dt){const l=lieuP();filM.visible=false;if(!l||!dom&&l.l!=1&&l.l!=2)return;
 for(let i=0;i<3;i++){const r=l.l==1?.32:1.5,a=t0*(.3+i*.07)*(i%2?-1:1)+i*2.1,x=l.fx+cos(a)*r*(l.l==1?1:1.2),z=l.fz+(l.l?0:1.2)+sin(a)*r;if(l.l!=1)put('ombreP',x,l.y+.015,z,-a+(i%2?PI/2:-PI/2),.7+i*.2)}
 if(!PE.on){if(hypot(J.x-l.x,J.z-l.z)<14&&(rdT-=dt)<=0){rdT=1.6+random()*2;RDE.push({x:l.fx+(random()-.5)*(l.l==1?.3:2),z:l.fz+(random()-.5)*(l.l==1?.3:1.6),t:0})}}
 else{const k=PE.ph=='lance'?min(1,PE.t/.55):1,lu=PE.ph=='lutte',mo=PE.ph=='mord',tr=lu?sin(t0*30)*.05:0,bx=J.x+sin(J.ry)*.45,bz=J.z+cos(J.ry)*.45,in0=PE.ph=='lance'?-.9+k*.35*2:lu?-1.05:-.5,Lg=2.15,tx=bx+sin(J.ry)*cos(in0)*Lg+tr,ty=1.35-sin(in0)*Lg,tz=bz+cos(J.ry)*cos(in0)*Lg;put('canneP',bx,1.35,bz,J.ry,1,in0);
  let X=PE.fx,Z=PE.fz,Y=PE.y;if(k<1){X=tx+(PE.fx-tx)*k;Z=tz+(PE.fz-tz)*k;Y=ty+(PE.y-ty)*k*k}if(lu){X+=(PE.f-.5)*(l.l==1?.4:1.8);Z+=sin(t0*5)*.12}Y+=mo?-.12+sin(t0*22)*.06:sin(t0*2.4)*.025-(PE.fre>0?.09*sin(PE.fre*2*PI):0);if(PE.ph=='attend'&&!PE.vide&&PE.at-PE.t<2.4&&l.l!=1){const q=max(0,PE.at-PE.t)/2.4,a=2.2+q*1.6;put('ombreP',PE.fx+cos(a)*(.35+q*3),l.y+.02,PE.fz+sin(a)*(.35+q*3),PI-a,1.1)}
  if(PE.ph!='prise'){put('flotteur',X,Y,Z,0,1);const a=filM.geometry.attributes.position;for(let i=0;i<9;i++){const q=i/8;a.setXYZ(i,tx+(X-tx)*q,ty+(Y+.3-ty)*q-(lu?0:sin(q*PI)*.35),tz+(Z-tz)*q)}a.needsUpdate=true;filM.visible=true;if((mo||lu||PE.ph=='attend')&&(rdT-=dt)<=0){rdT=mo||lu?.3:1.5;RDE.push({x:X,z:Z,t:0})}}
  else{const s=min(1,PE.t*4),e=PE.obj?1.1:1.1+PE.q.r*.18;put(PE.obj?'ob_'+PE.obj.id:'po_'+PE.q.id,J.x+sin(YAW)*.2,3.1+sin(t0*3)*.08,J.z+cos(YAW)*.2,YAW+sin(t0*2)*.35,s*e,0,sin(t0*9)*.08)}}
 for(let i=RDE.length;i--;){const q=RDE[i];q.t+=dt*.8;if(q.t>1){RDE.splice(i,1);continue}put('rondE',q.x,l.y+.03,q.z,0,(l.l==1?.4:.5)+q.t*(l.l==1?.7:2))}}
/* ---------- le recycleur ---------- */
const GAS={x:0,z:0,ry:.5,vit:0,ph:0,y:0,sw:0},POSR=()=>[5.9,gt()+7.7],nbOb=()=>Object.values(DO.ob).reduce((a,b)=>a+b,0),MESS=['« Si tu lis ceci, c’est que ma bouteille flotte. Je l’avais dit ! »','« Cherche là où la lumière tombe dans les champs. »','« Le roi de l’étang ne sort que par mauvais temps. »','« J’ai mangé toute la réserve de tartes. Ne dis rien à Gaston. »','« La reine des glaces n’aime pas le soleil. »','« Marie-toi avec moi ? Réponse par bouteille. »','« Au fond de la mine, plus c’est loin, plus ça brille. »','« Rends-moi mon canard. »'];
let rouV=0,rcT=0;
function gainOb(o,g){const add=(k,n)=>g[k]=(g[k]||0)+n,u=random();
 if(o.r==0){if(o.id=='boisf')add('bois',4+floor(random()*5));else if(o.id=='algue'){add('coeur',1+floor(random()*3));add('bois',1+floor(random()*2))}else if(o.id=='boite')DO.mp?add('cuivre',1+floor(random()*3)):add('pierre',3);else add(u<.5?'pierre':'bois',2+floor(random()*4));if(random()<.2)add('coeur',3)}
 else if(o.r==1){if(o.id=='bouteille'){g.mess=1;add('coeur',8);if(random()<.5)add('ra',1)}else if(DO.mp){add('cuivre',2+floor(random()*3));add('fer',1+floor(random()*2))}else add('pierre',8);if(o.id=='canard')add('coeur',12)}
 else if(o.r==2){add('coeur',15+floor(random()*10));if(DO.mp){add('fer',2);add('or',1+floor(random()*2))}if(random()<.6)add('ra',1)}
 else{add('coeur',60);add('ra',2);if(DO.mp)add('gemme',2);g.tres=1}}
function recycle(ids){const g={};let n=0;for(const id of ids){const q=DO.ob[id]||0;for(let i=0;i<q;i++){gainOb(OBM[id],g);n++}delete DO.ob[id]}if(!n)return null;const l=[],mess=g.mess;
 for(const k of['bois','pierre'])if(g[k]){const lib=max(0,RESM()-DO.res[k]),a=min(lib,g[k]);DO.res[k]+=a;if(a)l.push([k,'+'+a]);if(g[k]>a)g.coeur=(g.coeur||0)+ceil((g[k]-a)/3)}
 for(const k of MIN)if(g[k]){DO.mi[k]+=g[k];l.push([k,'+'+g[k]])}
 if(g.ra){const o=ZN.map((_,z)=>z).filter(ouverte),c={};for(let i=0;i<g.ra;i++){const z=o[floor(random()*o.length)];DO.ra[z]++;c[z]=(c[z]||0)+1}for(const z in c)l.push(['rare'+z,RARN[z]+' +'+c[z]])}
 if(g.tres){const t=CAT.filter(c=>c.tres),q=t[floor(random()*t.length)];DO.inv[q.id]=(DO.inv[q.id]||0)+1;l.push(['d_'+q.id,q.nom])}
 if(g.coeur){DO.co+=g.coeur;l.unshift(['coeur','+'+g.coeur])}plus('rc',n);save();return{l,n,m:mess&&MESS[floor(random()*MESS.length)]}}

function dessineGas(dt){if(!dom||MI.on||IL.on)return;const[x,z]=POSR();GAS.x=x;GAS.z=z;const d=hypot(J.x-x,J.z-z);let a=d<6?Math.atan2(J.x-x,J.z-z):.6;tourne(GAS,a,dt);dessine('gaston',GAS,'libre');rouV=max(nbOb()?1.2:.4,rouV-dt*7);rcT+=rouV*dt;put('roueR',x+1.75,1.25,z+.98,0,.8,0,rcT);if(rouV>3&&random()<dt*22)GR.push({k:'fum',x:x+1.4,y:3,z:z,vx:(random()-.5)*.6,vy:1.4,vz:0,t:1,r:0,g:0});if(nbOb())put('bulleR',x,3.35+sin(t0*3)*.08,z,YAW,1)}

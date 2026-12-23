/* ========== AMBIANCE : la recette de la mine appliquée dehors ========== */
// peu de lumière partout, beaucoup de lumière là où il se passe quelque chose
const ACHAUD=new T.Color('#ff9a3d'),ABRAISE=new T.Color('#ff6a24'),AOR=new T.Color('#ffc65a'),ALAIT=new T.Color('#ffd9a0');let amb=0,dore=0;
const ambOK=()=>!dom&&!MI.on&&!IL.on&&Zc==0;
function dorure(h){return h<12?1-lisse(7.2,9.8,h):lisse(15.2,18.6,h)}
function ambianceP(dt){const v=ambOK()?1:0;if(MA.on)return ambMA();amb=v?1:0;uAm.value=amb;if(!v)return;dore=dorure(DO.h);const jo=(1-nuit)*(1-dore*.55)*(1-plu*.4);uAm.value=1+jo;const n=nuit,k=CT.k*(cam.userData.d/20),f=max(n,dore*.45,plu*.4);
 uFo.value.set(CP.x,CP.z-1.5*k,6.5*k,(23-6*n)*k);uFc.value.setRGB(.7-.1*dore-.36*n+.24*jo,.66-.12*dore-.3*n+.26*jo,.86-.06*dore-.24*n+.12*jo);
 const l=[],b=pouls(),va=(i,s=.06)=>1-s+s*sin(t0*(5+i*.7)+i*9),aj=(x,y,z,r,c,q)=>{const d=hypot(x-CP.x,z-CP.z);if(q>.02&&d<30*k)l.push([d-r,x,y,z,r,c,q])};
 LFER.forEach(([x,z],i)=>aj(x,2.2,z,7,ACHAUD,1.75*f*va(i)));
 for(const q of PROD)if(L[q.b]>0){const[x,z,r]=POSB[q.b],o=q.b=='four',m=q.on?1:.45;aj(x+sin(r)*2.3,1.1,z+cos(r)*2.3,o?6.5:5.5,o?ABRAISE:ALAIT,(o?.55+1.5*f:.12+1.15*f)*m*(1+(q.on?b*.35:0))*va(x,o?.12:.03))}
 aj(-4.6,1.5,6.6,5.5,ACHAUD,1.15*f*va(3));aj(2.6,1.5,6.6,5.5,ACHAUD,1.15*f*va(4));if(L.statue)aj(PADS.statue.x,2.4,PADS.statue.z,6,AOR,.35+1.1*f);if(L.pause)aj(-11.5,1.8,9,5.5,ACHAUD,1.3*f*va(7));
 l.sort((a,b)=>a[0]-b[0]);for(let i=0;i<NLP;i++){const q=l[i];if(q){LPV[i].set(q[1],q[2],q[3],q[4]);LCV[i].set(q[5].r,q[5].g,q[5].b).multiplyScalar(q[6])}else LCV[i].set(0,0,0)}}
// ciel de la plaine : ombres fraîches, soleil doré dès l'après-midi, nuit bleu profond
const AN=new T.Color('#0e1230');function cielA(){const n=nuit,d=dore,r=plu;sun.color.set('#ffe3b0').lerp(cA.set('#ffb066'),d*.8).lerp(cA.set('#6f88ff'),n*.95);sun.intensity=BS.si*(1.42-.12*d)*(1-.86*n)*(1-.5*r);hemi.color.set('#c3ccff').lerp(cA.set('#a9a0f0'),d*.7).lerp(cA.set('#4b5fd0'),n);hemi.intensity=BS.hi*(.6-.13*d-.12*n)*(1+.2*r);sc.fog.color.copy(BS.f).lerp(cA.set('#b98a90'),d*.6).lerp(AN,n*.96).lerp(cA.set('#7f8fa6'),r*.35*(1-n));sc.background.copy(sc.fog.color);hM.color.copy(BS.g)}
const EVN=['La taupe','L’averse','Le bûcheron','La perle','Les cristaux'],EVI=['taupe','pommeE','hache','perle','g2'];
const EV={on:0,g:-1,k:'',cd:75,n:0,m:null,sc:null,cam:null,ob:[],pa:[],tw:[]};
/* ---------- sur la carte ---------- */
function evFin0(){if(EV.m){sc.remove(EV.m);EV.m=null}EV.k='';EV.q=null;EV.at=0;EV.cd=70+random()*70;$('evB').className=evV=''}
let evV='';function evPlace(){const l=PL.filter(a=>!a.off&&auChamp(a.x,a.z)),b=l.sort((a,b)=>abs(hypot(a.x-J.x,a.z-J.z)-8)-abs(hypot(b.x-J.x,b.z-J.z)-8))[floor(random()*min(12,l.length))]||{x:0,z:-3};return[b.x,b.z]}
function evNait(k){EV.k=k;EV.t=0;EV.m=new T.Group();const f=g=>{const m=new T.Mesh(MDE[g],mat);m.castShadow=true;m.vive=1;EV.m.add(m);return m};if(k=='jeu'){f('borne');EV.jz=evChoix(Zc);[EV.x,EV.z]=evPlace();EV.vie=170}else if(k=='poule'){f('pouleO');EV.x=(random()<.5?-1:1)*6;EV.z=(random()-.5)*6;EV.vie=55;EV.ry=0}else{f('colis');EV.q=f('parach');EV.x=(random()-.5)*12;EV.z=(random()-.5)*7;EV.vie=70}
 EV.m.pop=.01;sc.add(EV.m);[784,988,1319].forEach((q,i)=>bip(q,.16,'triangle',.07,i*.1));vib('l')}
function evCarte(dt){if(EV.on)return;const ok=!dom&&F.vendu&&L.poules>0;if(!ok){if(EV.k)evFin0();return}if(!EV.k){if((EV.cd-=dt)<=0){const s=['jeu','poule','jeu','colis'];evNait(s[EV.n++%4])}return}
 EV.t+=dt;const m=EV.m,d=hypot(J.x-EV.x,J.z-EV.z);if(EV.t>EV.vie){eclat('fum',EV.x,.5,EV.z,8,2);return evFin0()}
 if(EV.k=='jeu'){const h=max(0,9-EV.t*17);if(!h&&!EV.at){EV.at=1;eclat('fum',EV.x,.3,EV.z,10,2.6);bip(120,.2,'sine',.14);secouP(.12,.2);vib('m')}m.position.set(EV.x,.12+h,EV.z);m.rotation.y=YAW+sin(EV.t*2)*.16;const e=EV.t<.9&&!h?1-sin((EV.t-.53)*8.5)*.22:1+abs(sin(EV.t*4))*.05;m.scale.set(2-e,e,2-e);if(random()<dt*4)eclat('grain',EV.x,1,EV.z,1,1.6);const v=d<2.6&&!pause?'on':'';if(v!=evV){evV=v;$('evI').src=ur('ev_'+EVI[EV.jz]);$('evB').className=v}}
 else if(EV.k=='poule'){const f=d<4.2;if(f){const a=Math.atan2(EV.x-J.x,EV.z-J.z)+sin(EV.t*2.3)*.7;EV.vx=sin(a)*5;EV.vz=cos(a)*5}else if((EV.w=(EV.w||0)-dt)<0){EV.w=.8+random();const a=random()*6.3;EV.vx=sin(a)*1.4;EV.vz=cos(a)*1.4}EV.x+=(EV.vx||0)*dt;EV.z+=(EV.vz||0)*dt;if(abs(EV.x)>7.6){EV.x=7.6*Math.sign(EV.x);EV.vx*=-1}if(EV.z>3.4||EV.z<-4.6){EV.z=max(-4.6,min(3.4,EV.z));EV.vz*=-1}m.position.set(EV.x,.12+abs(sin(EV.t*(f?15:7)))*(f?.28:.12),EV.z);const r=Math.atan2(EV.vx||0,EV.vz||1);m.rotation.y+=((r-m.rotation.y+PI*3)%(PI*2)-PI)*min(1,dt*10);if(random()<dt*6)eclat('grain',EV.x,.6,EV.z,1,1.2);EV.pk=max(0,(EV.pk||0)-dt);if(d<1.15&&!EV.pk){EV.pv=(EV.pv||3)-1;if(!EV.pv)return evPrend(1.2);EV.pk=.9;EV.x=J.x>0?alea(-7,-3):alea(3,7);EV.z=alea(-4,3);eclat('fum',J.x,.5,J.z,8,2.6);eclat('fum',EV.x,.5,EV.z,8,2.6);const g=evArg(.15);J.arg+=g;eclat('cash',J.x,1,J.z,5,4);flot('+'+fmt(g),J.x,2.2,J.z);bip(880,.12,'square',.05);vib('m')}}
 else{const h=max(0,15-EV.t*3.2);m.position.set(EV.x,.12+h,EV.z);m.rotation.y=h?sin(EV.t*1.6)*.5:0;EV.q.visible=h>.1;if(h<=0&&!EV.at){EV.at=1;eclat('fum',EV.x,.3,EV.z,8,2.4);bip(160,.12,'sine',.12);secouP(.08,.15)}if(h<.6&&d<1.35){EV.at=0;evPrend(1)}}}
function evPrend(q){const g=random()<.16?{et:1}:{arg:evArg(q*(.7+random()*.7))};const x=EV.x,z=EV.z;donne(g);eclat('conf',x,1,z,26,6);if(g.arg){eclat('cash',x,1,z,12,5);flot('+'+fmt(g.arg),x,2.2,z)}else flot('+1 étoile',x,2.2,z);fanfare();zoom=1;vib('g');secouP(.15,.25);evFin0()}
const evArg=m=>Math.round(max(40,(J.moy||0)*60*m+(passif()*60)*m*.15));
function evGuide(){if(EV.k&&!EV.on&&!dom&&!pause){const dx=EV.x-J.x,dz=EV.z-J.z,d=hypot(dx,dz);if(d>4)put('guide',J.x+dx/d*1.9,.35+sin(t0*5)*.05,J.z+dz/d*1.9,Math.atan2(dx,dz))}}

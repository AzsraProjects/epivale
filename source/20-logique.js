/* ========== LOGIQUE ========== */
const J={arg:0,pile:0,gain:0,bag:{},x:0,z:-1.5,ry:PI,ph:0,vit:0,sw:0,cd:0,vx:0,vz:0,still:0};
const TY=[...ZN[0].it];TY.forEach(k=>J.bag[k]=0);
const palier=k=>{const v=F.v[k]||0;let i=0;while(v>=SEUILS[i])i++;return i};
const tot=b=>TY.reduce((s,k)=>s+(b[k]||0),0),capa=()=>SAC(L.sac),prix=k=>max(1,Math.round(Z.prix[TY.indexOf(k)]*Z.pm*BONUS_PUB**L.pub*BONUS_PALIER**palier(k)*bonus()*arch(Zc)*(1+effet('prix')*.05)*(1+(DO.cp||0)*.05)*(1+.5*max(0,(L.statue||0)-1))));
// stocks : in = on y dépose, out = on y prend
const S=[];
const st=(id,k,x,y,z,mx,dir,bati,px,pz)=>{const c={id,k,x,y,z,mx,dir,bati,px,pz,n:0,vol:0,me:mx,res:0};c.mx=dir=='comptoir'?1e6:dir=='in'?160:200;if(bati&&dir!='comptoir')c.mesh=fixe(cadre(x,z,1.5,1.5,dir=='in'?'#2b7fb8':'#ffc52e'),0,0,0,false);S.push(c);return S[id]=c};
const SLOT=[['ble'],['tarte','four'],['gateau','patis'],['lait','vaches'],['oeuf','poules']].map(([k,b],i)=>st('c_'+k,k,-5.8+i*2.9,1.13,5,48,'comptoir',b,-5.8+i*2.9,3.7));
st('po_b','ble',9.7,.17,1,36,'in','poules',8.9,1);st('po_o','oeuf',9.7,.17,-3,40,'out','poules',8.9,-3);
st('fo_b','ble',-9.7,.17,1.5,36,'in','four',-8.9,1.5);st('fo_o','oeuf',-9.7,.17,-.4,36,'in','four',-8.9,-.4);st('fo_t','tarte',-9.7,.17,-3.2,36,'out','four',-8.9,-3.2);
st('va_b','ble',8.4,.17,-27.4,48,'in','vaches',7.4,-27.4);st('va_o','oeuf',8.4,.17,-29.2,36,'in','vaches',7.4,-29.2);st('va_l','lait',8.4,.17,-31,40,'out','vaches',7.4,-31);
st('pa_b','ble',-9,.17,-26,48,'in','patis',-8,-26);st('pa_o','oeuf',-9,.17,-27.8,36,'in','patis',-8,-27.8);st('pa_l','lait',-9,.17,-29.6,36,'in','patis',-8,-29.6);st('pa_g','gateau',-9,.17,-32,36,'out','patis',-8,-32);
const ROLE={c_ble:0,c_oeuf:1,c_tarte:2,c_lait:3,c_gateau:4,po_b:0,po_o:1,fo_b:0,fo_o:1,fo_t:2,va_b:0,va_o:1,va_l:3,pa_g:4};
const CA=st('camion','ble',13.2,.83,7.6,30,'in',null,10.3,3.1);CA.j=1;CA.e='loin';CA.t=3;
for(const t of TAPIS){S[t.vers].tapis=t.id;S[t.de].tap=t}
const promis=c=>c.tap&&L[c.tap.id]&&S[c.tap.vers].n<140&&!manqueA(c.k)?min(floor(c.tq||0),c.n):0;
const actif=c=>c.j?CA.e=='quai'&&L.quai>0:!c.off&&(!c.bati||L[c.bati]>0);
const PROD=[{b:'poules',u:'upPoules',i:[['po_b',2]],o:'po_o',t:.85,x:12,z:-1},{b:'four',u:'upFour',i:[['fo_b',3],['fo_o',2]],o:'fo_t',t:1.6,x:-12,z:-1},{b:'vaches',u:'upVaches',i:[['va_b',3]],o:'va_l',t:1,x:12,z:-29},{b:'patis',u:'upPatis',i:[['pa_b',3],['pa_o',2],['pa_l',2]],o:'pa_g',t:2.4,x:-12,z:-29}];
PROD.forEach(q=>q.c=0);

SLOT[0].me=150;
/* objets volants et particules */
const FL=[],GR=[];
function vole(k,x,y,z,X,Y,Z,cb,d=.32){if(FL.length>160){cb&&cb();return}FL.push({k,x,y,z,X,Y,Z,cb,t:0,d})}
function eclat(k,x,y,z,n,v=3){for(let i=0;i<n;i++){if(GR.length>200)return;const a=random()*6.3,s=random()*v;GR.push({k,x,y:y+random()*.5,z,vx:cos(a)*s,vy:2+random()*3,vz:sin(a)*s,t:.8+random()*.4,r:random()*6})}}
function pos(c,i){if(c.dir=='comptoir')i=min(i,55);else if(!c.j)i=min(i,62);const t=c.j?[6,4,.5,.44]:c.dir=='comptoir'?[4,2,.46,.42]:[3,3,.45,.42],b=t[0]*t[1],j=i%b;return[c.x+(j%t[0]-(t[0]-1)/2)*t[2],c.y+floor(i/b)*HT[c.k],c.z+(floor(j/t[0])-(t[1]-1)/2)*t[3]]}

/* sons */
let AC,muet=false,sonT=0,gam=0,gamT=0;
function bip(f,d=.09,ty='sine',v=.09,q=0){if(!AC||muet)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+q;o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.25,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
function pop(b=420){if(T0-sonT<.045)return;if(T0-gamT>.5)gam=0;gamT=sonT=T0;gam=min(gam+1,18);vib('l');bip(b*2**(gam/18),.07)}
const fanfare=()=>vib('s')||[523,659,784,1047].forEach((f,i)=>bip(f,.2,'triangle',.13,i*.09));

/* textes flottants */
const FT=[...Array(10)].map(()=>{const e=document.createElement('span');e.className='fl';document.body.append(e);return e});let fi=0;
function flot(txt,x,y,z){V.set(x,y,z).project(cam);if(abs(V.x)>1||abs(V.y)>1)return;const e=FT[fi++%10],X=(V.x+1)/2*LX,Y=(1-V.y)/2*LY;e.textContent=txt;e.animate([{opacity:1,transform:`translate(${X}px,${Y}px) translate(-50%,0) scale(.6)`},{opacity:1,transform:`translate(${X}px,${Y-34}px) translate(-50%,0) scale(1.1)`,offset:.3},{opacity:0,transform:`translate(${X}px,${Y-76}px) translate(-50%,0)`}],{duration:950,easing:'ease-out'})}

/* clients */
const FILE=SLOT.map((s,i)=>{const b=toile(176,144),m=new T.Sprite(new T.SpriteMaterial({map:b.t,transparent:true,depthTest:false}));m.scale.set(1.45,1.19,1);m.renderOrder=5;m.visible=false;sc.add(m);return{s,q:[],out:[],b,m,cd:0,last:''}});
function bulle(f,c){const r=c.k-c.a,key=f.s.k+r+(c.v=='vip'?'v':'');if(key==f.last)return;f.last=key;const x=f.b.c;x.clearRect(0,0,176,144);x.fillStyle=c.v=='vip'?'#ffc52e':'#fffdf5';rr(x,6,6,164,110,30);x.fill();x.beginPath();x.moveTo(70,112);x.lineTo(88,140);x.lineTo(106,112);x.fill();x.drawImage(IC[f.s.k],10,12,96,96);x.fillStyle='#3b2210';x.font=(r>99?40:r>9?54:62)+'px '+PO;x.textAlign='center';x.textBaseline='middle';x.fillText(r,132,64);f.b.t.needsUpdate=true}
function clients(f,dt){const s=f.s;if(!actif(s)){f.m.visible=false;return}
 if(f.q.length<3&&(f.cd-=dt)<=0){f.cd=.25+random()*.3;const v=F.vendu&&random()<.05?'vip':'cl'+floor(random()*4);f.q.push({v,x:s.x,z:14+random()*2,ry:PI,ph:random()*6,vit:0,k:(2+floor(random()*3))*(1+L.caisse)+Zc,a:0,t:0})}
 f.q.forEach((c,i)=>{const z=6.3+i*1.1,d=c.z-z;c.vit=d>.05?min(3.6,d/dt):0;c.z-=c.vit*dt;c.ph+=c.vit*dt*3;c.ry=PI});
 const c=f.q[0];f.m.visible=!!c&&c.z<7.4;if(!f.m.visible)return;f.m.position.set(c.x,2.75,c.z);bulle(f,c);
 if(c.vit<.5&&s.n-s.vol>0&&(c.t-=dt)<=0){c.t=.085;const pr=min(s.n-s.vol,c.k-c.a,ceil(c.k/7));s.n-=pr;c.a+=pr;const q=pos(s,s.n);vole(s.k,...q,c.x,1,c.z,null,.18);
  if(c.a>=c.k){const g=c.k*prix(s.k)*(c.v=='vip'?5:1);J.pile+=g;J.gain+=g;if(!F.vendu){F.vendu=1;maj()}for(let i=0;i<min(6,2+g/10);i++)vole('cash',c.x,1.2,c.z,-6.8+random()-.5,.4,1.9+random()-.5,null,.4+i*.05);flot('+'+fmt(g),c.x,2.4,c.z);bip(c.v=='vip'?1200:880,.12,'triangle',.05);const p0=palier(s.k);F.v[s.k]=(F.v[s.k]||0)+c.k;if(palier(s.k)>p0){DO.co+=10;flot('Palier '+NOM[s.k]+' : prix x'+String(BONUS_PALIER).replace('.',','),c.x,3.6,c.z);fanfare();eclat('conf',c.x,2,c.z-1,24,5)}GR.push({k:'coeur',x:c.x,y:2.3,z:c.z,vx:0,vy:4.2,vz:0,t:1,r:0});f.q.shift();f.out.push(c)}}}
function sortie(f,dt){for(const c of f.out){c.vit=3;c.sa=(c.sa||0)+dt;c.y=c.sa<.7?abs(sin(c.sa*9))*.5:0;c.ph+=dt*9;const X=f.s.x+1.15;if(c.x<X){c.x+=2.4*dt;c.z+=1.2*dt;c.ry=1}else{c.z+=3.2*dt;c.ry=0}}while(f.out[0]&&f.out[0].z>25)f.out.shift()}

/* employés */
const EQ=[];const wcap=()=>10+L.equipe*7,wvit=()=>3.5*(1+effet('vif')*.1)*(1+.28*min(5,L.equipe));
function engage(){for(const t of['moiss','porteur','cariste'])while(EQ.filter(e=>e.t==t).length<(t=='cariste'?min(1,L[t]):L[t]))EQ.push({t,x:(random()-.5)*4,z:-1+random()*2,ry:0,ph:random()*6,vit:0,sw:0,k:TY[0],n:0,cd:0,but:null,src:null,i:EQ.length})}
function va(e,x,z,dt){let X=x,Z=z;if(PLANQ[Zc])[X,Z]=vers(e.x,e.z,x,z);else{const ter=e.z>-5.3&&(e.z>4.9)!=(z>4.9);const tr=(l,gx)=>{if((e.z>l)!=(z>l)&&abs(e.z-l)>.15){X=gx;Z=l+(z>l?.1:-.1);return 1}};
 if(ter){if(e.x>-8.2&&e.z<4.9){X=-8.9;Z=3.3}else{X=-9.1;Z=4.9+(z>4.9?.2:-.2)}}else if(e.z<-20.6?!tr(-20.6,0)&&z>-20.6:0){}else if(e.z>-20.6){if(e.z>-5.3?1:z>-5.3)tr(-5.3,abs(x)>8&&z>-5.3?Math.sign(x)*10.2:abs(e.x)>8&&e.z>-5.3?Math.sign(e.x)*10.2:0);else tr(-20.6,0)}}
 const dx=X-e.x,dz=Z-e.z,d=hypot(dx,dz);if(hypot(x-e.x,z-e.z)<.25){e.vit=0;return true}const v=wvit()*forme(e);e.vit=v;const s=min(1,v*dt/(d||1));e.x+=dx*s;e.z+=dz*s;e.ph+=v*dt*2.6;tourne(e,Math.atan2(dx,dz),dt);return false}
function tourne(e,a,dt){let d=(a-e.ry)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;e.ry+=d*min(1,dt*12)}
const plein=(c,moi)=>(c.n+EQ.reduce((s,e)=>s+(e!=moi&&e.but==c?(e.n||wcap()):0),0))/c.me;
function coupe(x,z,r,place,moi){let n=0,g=0;let co=0;const y=1+L.engrais;for(let i=0;i<PL.length&&g<place;i++){const a=PL[i];if(a.g>=1&&hypot(a.x-x,a.z-z)<r){a.h=(a.h??Z.pv)-(moi?1+L.outil:1+(L.equipe>>1));if(a.h>0){a.r+=.35;plant(i);eclat('grain',a.x,.7,a.z,1,1.6);if(moi)co=1;continue}a.h=Z.pv;a.g=-.15-random()*.1;plant(i);n++;g+=y;if(n<7){eclat('grain',a.x,.6,a.z,3,2.6);if(moi)vole(TY[0],a.x,.8,a.z,J.x-sin(J.ry)*.5,1.2,J.z-cos(J.ry)*.5,null,.25+n*.03)}}}if(co&&!n)bip(190,.05,'triangle',.05);return min(g,place)}
const forme=e=>e.boost>0?1.3+.15*L.pause:1;
const camB=()=>CA.e=='quai'&&L.quai?max(0,CA.mx-CA.n-J.bag[CA.k]-EQ.reduce((a,o)=>a+(o.cam?o.n:0),0)):0;
/* pause : fatigué, on va s'asseoir ; reposé, on file */
function repos(e,dt){e.boost=max(0,(e.boost||0)-dt);e.en=(e.en??15+random()*50)-dt;if(!L.pause){e.rep=0;return false}
 if(!e.rep){if(e.en>0||e.n||e.but)return false;const pris=EQ.filter(o=>o.rep).length,pl=min(8,2+L.pause*2,ceil(EQ.length*.4));if(pris>=pl)return false;for(let i=0;i<pl;i++)if(!EQ.some(o=>o.rep&&o.sg==i)){e.sg=i;break}e.rep=1;e.assis=0;e.pl=null;e.aide=0}
 const[x,z,ry]=SIEGE[e.sg];if(!e.assis){if(va(e,x,z,dt)){e.assis=7.5-L.pause;e.vit=0}return true}
 e.vit=0;e.x=x;e.z=z;e.ry=ry;e.assis-=dt;if(random()<dt*.5)GR.push({k:random()<.5?'coeur':'fum',x,y:1.9,z,vx:0,vy:1.6,vz:0,t:.9,r:0,g:0});if(e.assis<=0){e.assis=0;e.rep=0;e.boost=70+20*L.pause;e.en=e.boost+random()*20;eclat('conf',x,1.6,z,6,2)}return true}
function tacheLivreur(e,cap){let b=.06,r=null;for(const c of S)if(c.dir!='out'&&c.k!=TY[0]&&!c.j&&!(c.tapis&&L[c.tapis])&&actif(c)){const s=S.find(o=>o.k==c.k&&o.dir=='out');if(!s||!actif(s))continue;const dis=s.n-s.res-promis(s)-EQ.reduce((a,o)=>a+(o!=e&&o.src==s&&o.but&&!o.pris&&!o.cam?cap:0),0);if(dis<1)continue;const v=(1-rempli(c,e))*(.35+min(1,dis/cap));if(v>b){b=v;r={but:c,src:s}}}
 if(!L.cariste&&b<.55&&CA.k!=TY[0]&&camB()>0){const s=S.find(o=>o.k==CA.k&&o.dir=='out');if(s&&s.res>=min(cap,camB())&&!EQ.some(o=>o!=e&&o.cam&&!o.pris))return{but:CA,src:s,cam:1}}return r}
/* où déposer ce qu'on porte si la destination a disparu */
function ailleurs(e){const l=S.filter(c=>c.k==e.k&&c.dir!='out'&&!c.j&&actif(c)).sort((a,b)=>plein(a,e)-plein(b,e));e.but=l[0]||null;e.cam=0;e.pris=1}
function employe(e,dt){e.cd-=dt;const cap=wcap()*(e.t=='cariste'?1+L.cariste:1);if(repos(e,dt))return;if(e.but&&(e.but.j?CA.e!='quai'||CA.k!=e.k:!actif(e.but))){e.but=null;e.cam=0;if(e.n)ailleurs(e)}
 if(e.t=='cariste')return quaiMan(e,dt,cap);
 if(e.t=='porteur'&&!e.but&&!e.n&&(e.vu=(e.vu||0)-dt)<=0){e.vu=.4;const t=tacheLivreur(e,cap);e.cam=0;e.src=null;if(t){Object.assign(e,t);e.pris=0;e.k=e.but.k;e.aide=0}else{e.aide=1;e.k=TY[0]}}
 if(e.t=='moiss'||e.aide)moissonne(e,dt,cap);else livre(e,dt,cap)}
/* quand un camion attend, toute la chaîne qui fabrique son produit passe devant */
let chK='',chS=new Set();const chaine=k=>{for(const q of PROD)if(L[q.b]&&S[q.o].k==k)for(const[c]of q.i){chS.add(c);if(S[c].k!=TY[0])chaine(S[c].k)}};
const presse=c=>{if(!L.cariste||CA.k==TY[0]||camB()<=0)return 1;const id=Zc+CA.k+L.poules+L.four+L.vaches+L.patis;if(id!=chK){chK=id;chS=new Set();chaine(CA.k)}return chS.has(c.id)?.25:1};
// un tapis laisse passer les ateliers qui manquent de son produit pour la commande
const manqueA=k=>S.some(c=>c.dir=='in'&&!c.j&&c.k==k&&c.n<10&&actif(c)&&presse(c)<1);
const rempli=(c,e)=>{const q=plein(c,e);return q>=1?q:q*presse(c)};
/* responsable du quai : ne s'occupe que du camion, depuis les bacs ou le comptoir */
function quaiMan(e,dt,cap){
 if(CA.k==TY[0]&&camB()>0&&!e.but&&(e.n==0||e.k==TY[0]||e.aide)){if(S.c_ble.n-S.c_ble.vol<30||e.n){e.k=TY[0];e.aide=1;if(e.n>=min(cap,camB()+e.n)){e.but=CA;e.cam=1;e.pris=1;e.aide=0;return}moissonne(e,dt,cap*2);return}}
 e.aide=0;if(e.n&&!e.but)ailleurs(e);
 if(!e.but){const b=camB();let best=null,m=0;if(b>0)for(const c of S){if(c.k!=CA.k||c.j||!actif(c)||c.dir=='in')continue;const a=c.dir=='out'?min(c.n-c.vol,max(c.res,c.n-8)):c.n-c.vol;if(a>m){m=a;best=c}}
  if(best&&m>=min(b,cap*.4,12)){Object.assign(e,{but:CA,src:best,cam:1,k:CA.k,pris:0})}else{if(va(e,8.7,3.2,dt))tourne(e,.6,dt);return}}
 livre(e,dt,cap)}
function moissonne(e,dt,cap){const f=forme(e);
 if(e.but){if(e.n<=0){e.but=null;e.cam=0;e.aide=0;return}if(va(e,e.but.px,e.but.pz,dt)){tourne(e,Math.atan2(e.but.x-e.x,e.but.z-e.z),dt);if(e.cd<=0){e.cd=.06;if(e.but.n<(e.but.j?e.but.mx:e.but.me+cap))depose(e,e.but,ceil(cap/10));else{e.but=null;e.cam=0}}}return}
 if(e.n>=cap||e.aide&&e.n>=cap*.7){const l=S.filter(c=>c.k==TY[0]&&c.dir!='out'&&!c.j&&actif(c)).map(c=>[rempli(c,e),c]).filter(c=>c[1].n<c[1].me-3);if(CA.k==TY[0]&&camB()>=e.n*.6)l.push([.4,CA]);l.sort((a,b)=>a[0]-b[0]);if(l[0]){e.but=l[0][1];e.cam=e.but.j?1:0}else if(SLOT[0].n<900)e.but=SLOT[0];else e.vit=0;return}
 if(!e.pl||e.pl.g<1){let b=1e9;e.pl=null;for(const a of PL)if(a.g>=1){const d=hypot(a.x-e.x,a.z-e.z)+abs(a.x-((e.i*7)%20-10))*.35+(EQ.some(o=>o!=e&&o.pl==a)?9:0);if(d<b){b=d;e.pl=a}}}
 if(e.pl){if(hypot(e.pl.x-e.x,e.pl.z-e.z)<1){e.vit=0;tourne(e,Math.atan2(e.pl.x-e.x,e.pl.z-e.z),dt);e.sw+=dt*2.6*f;if(e.sw>=1){e.sw=0;e.n+=coupe(e.pl.x,e.pl.z,.85+.2*L.equipe,cap-e.n)}}else va(e,e.pl.x,e.pl.z,dt)}else e.vit=0}
function livre(e,dt,cap){if(!e.but){e.vit=0;return}
 if(!e.pris){if(va(e,e.src.px,e.src.pz,dt)&&e.cd<=0){e.cd=.06;const dis=e.t=='cariste'?max(0,e.src.n-e.src.vol-promis(e.src)):e.cam?min(e.src.n,e.src.res):e.src.n-e.src.res-promis(e.src);if(e.n<cap&&dis>0&&(!e.cam||camB()>0)){const m=min(ceil(cap/14),dis,cap-e.n,e.cam?camB():1e9);for(let i=0;i<m;i++){e.src.n--;vole(e.k,...pos(e.src,e.src.n),e.x,1,e.z,null,.2)}if(e.cam)e.src.res=max(0,e.src.res-m);e.n+=m}else if(e.n)e.pris=1;else{e.but=null;e.cam=0}}return}
 if(va(e,e.but.px,e.but.pz,dt)&&e.cd<=0){e.cd=.06;if(e.n<=0){e.but=null;e.cam=0;return}if(e.but.n<e.but.mx)depose(e,e.but,ceil(cap/10));else ailleurs(e)}}
function depose(e,c,m){m=min(m,e.n,c.mx-c.n);for(let i=0;i<m;i++){const q=pos(c,c.n);c.n++;c.vol++;e.n--;vole(c.k,e.x,1.1+e.n*.1,e.z,...q,()=>c.vol--,.28)}return m}

/* achats */
const CIEL=['#8fd4f0','#f2c9a4','#bcdcf0','#9fe3ea','#54437c'];function finDec(){const d=DEC[Zc];if(!d||d.fini)return;d.fini=1;feteFerme();if(Zc!=3)d.add(ileSol(d));decoupe(d)}
function ambiance(){hM.color.set(Zc==3?'#2fc4c0':Z.h);fM.color.set(Z.f);if(NOEL&&Zc!=2){hM.color.lerp(col.set('#e3edf8'),[.86,.8,0,.12,.34][Zc]);fM.color.lerp(col.set('#dfeef0'),.25)}if(NOEL){sun.color.lerp(col.set('#f4f7ff'),.75);sc.fog.color.lerp(col.set('#dbe7f2'),.6);capt()}feteFerme();sun.color.set(Z.sol);sun.intensity=Z.lum[0];hemi.intensity=Z.lum[1];sc.fog.color.set(CIEL[Zc]);sc.background.set(CIEL[Zc]);capt();YAW=Z.yaw;uV.value=Z.vent;champ.geometry=CULT[Zc];
 if(!DEC[Zc])DEC[Zc]=decor(Zc);finDec();DEC.forEach((d,i)=>{if(d)d.visible=i==Zc});for(let i=0;i<4;i++)I['outil'+i].geometry=OUTG[Zc][i];
 const g=I.grain.geometry.attributes.color;col.set(Z.grain);for(let i=0;i<g.count;i++)g.setXYZ(i,col.r,col.g,col.b);g.needsUpdate=true;
 BATS.forEach((b,i)=>{for(const k in b)b[k].visible=false;OBST[i].visible=false});Object.assign(bat,BATS[Zc]);arbreT=OBST[Zc];
 for(const k in PADS)PADS[k].m.rotation.set(-PI/2,0,YAW,'XYZ');for(const e of ETI){e.m.rotation.set(-PI/2,0,YAW*.4,'XYZ');e.l=''}for(const f of FILE)f.last='';BC.last=BR.last=''}
/* zones : on range l'actuelle, on déplie l'autre ; les zones rangées rapportent à leur rythme */
const ZS=[];
const range=()=>({L:{...L},p:Object.fromEntries(Object.keys(PADS).map(k=>[k,PADS[k].paye])),bag:{...J.bag},moy:J.moy||0,pw:J.pw||0,am:arch(Zc),co:0,ct:0,pile:J.pile,ch:bonus(),s:Object.fromEntries(S.map(c=>[c.id,c.j?0:c.n+TAPIS.reduce((a,t)=>a+(t.vers==c.id?t.it.length:0),0)]))});
const ouverte=z=>!z||(z-1==Zc?L.region:ZS[z-1]&&ZS[z-1].L.region)>0;
let zp=null;
/* ---- chaque monde travaille pour de vrai quand tu n'y es pas, et remplit son coffre ----
   pw : puissance mesurée sur place (argent par seconde) ; co : coffre ; ct : temps accumulé */
// sans toi, une ferme tourne au tiers de ce qu'elle fait quand tu y joues (v29 : une nuit donnait des heures de jeu)
const SANS=.35,pui=o=>max(0,o.pw??o.moy??0),debit=o=>pui(o)*(o.L.compta?SANS:.1)*(o.am?arch(ZS.indexOf(o))/o.am:1),dureeC=o=>(3600*(2+(o.L.cariste||0))+60*min(180,confort()))*(DO.dn>=10?2:1),capC0=o=>debit(o)*dureeC(o),absent=z=>z!=Zc||dom;
function caisses(dt){ZS.forEach((o,z)=>{if(!o||!absent(z))return;const m=capC0(o);if((o.co||0)<m){o.co=min(m,(o.co||0)+debit(o)*dt);o.ct=min(dureeC(o),(o.ct||0)+dt)}})}
const duree=s=>s<90?floor(max(1,s))+' s':s<5400?floor(s/60)+' min':floor(s/3600)+' h '+String(floor(s%3600/60)).padStart(2,'0');
function ouvreCoffre(z){const o=ZS[z];if(!o||!(o.co>=1))return 0;const g=floor(o.co),t=o.ct||0,pl=o.co>=capC0(o)*.999;o.co=o.ct=0;J.arg+=g;return{g,t,pl}}
function fete1(z,c){if(!c)return;fanfare();zoom=1;if(c.t>=60)annonce('cash','+'+fmt(c.g),ZN[z].nom+' : '+duree(c.t)+' de travail sans toi'+(c.pl?', coffre plein':''));const n=min(26,8+floor(c.t/60));for(let i=0;i<n;i++){const a=random()*6.3,d=2.5+random()*3.5;vole('cash',J.x+cos(a)*d,.3+random()*3,J.z+sin(a)*d,J.x,1.5,J.z,i%4?null:()=>bip(700+i*30,.08,'triangle',.05),.45+i*.045)}eclat('conf',J.x,2,J.z,24,6);flot('+'+fmt(c.g),J.x,3,J.z)}
const passif=()=>ZS.reduce((a,o,z)=>a+(o&&absent(z)&&(o.co||0)<capC0(o)*.999?debit(o):0),0);
function pose(z){const o=ZS[z]||{L:{},p:{},s:{},bag:{},moy:0,pile:0},g={bottes:L.bottes};Zc=z;Z=ZN[z];TY.splice(0,5,...Z.it);
 for(const k in L){const a=PADS[k];L[k]=a.glob?g[k]:min(o.L[k]||0,a.inf?999:a.cout.length);if(!a.glob)a.paye=o.p[k]||0;a.m.visible=false}
 for(const c of S){const i=['pa_b','pa_o','pa_l'].indexOf(c.id);if(!c.j){const q=i<0?ROLE[c.id]:Z.pa[i][0];c.k=TY[q];c.off=c.id=='va_o'&&!Z.va[1];c.n=min(c.mx,o.s[c.id]||0)}else{c.k=TY[0];c.n=0}c.vol=c.res=0;c.tq=0;c.ouvert=0;if(c.mesh)c.mesh.visible=false}
 [[['po_b',Z.po]],[['fo_b',Z.fo[0]],['fo_o',Z.fo[1]]],[['va_b',Z.va[0]],['va_o',Z.va[1]]].filter(q=>q[1]),['pa_b','pa_o','pa_l'].map((k,i)=>[k,Z.pa[i][1]])].forEach((q,i)=>{PROD[i].i=q;PROD[i].t=Z.t[i];PROD[i].c=0;PROD[i].on=false});
 TRA.pas.length=TRA.patte.length=PN.g.length=PN.on=0;J.bag={};for(const k of TY)J.bag[k]=(o.bag&&o.bag[k])||0;J.pw=pui(o);J.la0=0;Object.assign(J,{pile:o.pile||0,moy:o.moy||0,du:0,gain:0,x:0,z:-1.5,vx:0,vz:0,still:0,champ:false,pad:null});CP.set(0,0,-1.5);
 for(const f of FILE){f.q=[];f.out=[];f.m.visible=false}EQ.length=FL.length=GR.length=0;for(const t of TAPIS)t.it=[];razPlus();Object.assign(CA,{e:'loin',t:8,n:0,vol:0});disposer();BC.m.visible=BR.m.visible=false;
 ambiance();semer();PL.forEach((a,i)=>{a.g=a.off?-1e12:1;a.h=Z.pv;plant(i)});peuple();maj()}
const PAD0=Object.fromEntries(Object.entries(PADS).map(([k,a])=>[k,[a.x,a.z]])),S0=S.map(c=>[c.x,c.z,c.px,c.pz]),PR0=PROD.map(q=>[q.x,q.z]);
function disposer(){const P=PLANQ[Zc];navK='';for(const k in PADS){const a=PADS[k],[x,z]=P&&P.pads[k]||PAD0[k];a.x=x;a.z=z;a.m.position.set(x,.17,z)}
 S.forEach((c,i)=>{if(c.j||c.dir=='comptoir')return;let[x,z,px,pz]=S0[i];if(P){const b=P.bat[QUI[c.id]],l=P.bacs[c.id];[x,z]=faca(b,l,3.6);[px,pz]=faca(b,l,4.4)}Object.assign(c,{x,z,px,pz});c.mesh.position.set(x-S0[i][0],0,z-S0[i][1])});
 PROD.forEach(q=>{if(P)[q.X,q.Z]=faca(P.bat[q.b],0,1.3);else q.X=q.Z=undefined});TAPIS.forEach((t,i)=>{t.m.visible=false;Object.assign(t,TAPZ[Zc][i])});
 const v=camion.visible;camion.visible=false;camion=CAMS[Zc];camion.position.x=40;camion.visible=v}
let voy=false;
function voyage(z,vite){if(EV.k)evFin0();fermeP();fermeGA();const D=z=='dom';if(voy||(D?dom||!domOK():z==Zc&&!dom||!ouverte(z)))return;const go=()=>{if(!dom){if(L.compta){J.arg+=J.pile;J.pile=0}ZS[Zc]=range()}if(D)entreDom();else{if(dom)quitteDom();const c=ouvreCoffre(z);pose(z);if(c)setTimeout(()=>fete1(z,c),vite?0:750)}save()};if(vite)return go();
 voy=true;IN.x=IN.y=0;const e=$('iris');e.style.background=D?'#86bf46':ZN[z].h;e.textContent=D?'Ton domaine':ZN[z].nom;e.style.color=z==4?'#fff':'#3b2210';e.style.display='grid';bip(330,.25,'triangle',.1);
 const an=(a,b)=>e.animate([{clipPath:`circle(${a}% at 50% 50%)`},{clipPath:`circle(${b}% at 50% 50%)`}],{duration:380,easing:'ease-in-out',fill:'forwards'});
 an(0,75).onfinish=()=>setTimeout(()=>{go();setTimeout(()=>{an(75,0).onfinish=()=>{e.style.display='none';voy=false;pause=false};fanfare()},350)},40)}
function maj(){chKa=amK='';pauseM.visible=L.pause>0;quaiM.visible=L.quai>0;camion.visible=L.quai>0;for(const t of TAPIS)t.m.visible=L[t.id]>0;for(const k in bat)bat[k].visible=L[k]>0;arbreT.visible=!L.arbre;for(const c of S)if(c.mesh)c.mesh.visible=actif(c);engage();for(const k in PADS){const a=PADS[k],v=cout(a)!=null&&!!a.s();a.dispo=v;a.m.visible=false}}
function achete(a){const[ax,az]=ciblP(a);a.paye=0;L[a.id]++;fanfare();zoom=1;anneau.position.set(ax,.25,az);anneau.t=0;vib('g');secouP(.3,.3);setTimeout(()=>{eclat('cash',ax,1.4,az,9,5)},60);eclat('conf',ax,.8,az,26,5);eclat('grain',ax,.8,az,20,5);const b=bat[a.id];if(b)b.pop=.01;flot(val({moiss:'Embauché !',porteur:'Embauché !',compta:'Embauchée !',cariste:'Embauché !'}[a.id]||'Super !'),ax,2.4,az);if(a.id=='statue'){F.fini=1;flot('Statue !',ax,4,az)}maj();save();if(a.id=='region'){Zones('Nouvelle zone débloquée ! '+Z.nom+(L.compta?' continue de tourner toute seule et de te rapporter.':' reste à toi : embauche sa comptable pour qu’elle te rapporte sans toi.'))}}
let zoom=0;

/* pas de simulation */
let T0=0,tick=0,payT=0,encT=0;const IN={x:0,y:0};
function etape(dt){evCarte(dt);etapePeche(dt);if(!dom){fievre(dt);raretes(dt)}temps(dt);pereNoel(dt);gardien(dt);if(dom)return etapeDom(dt);amasse(dt);cmds(dt);T0+=dt;for(const a of BT)vit(a,dt);
 // joueur
 const l=min(1,hypot(IN.x,IN.y)),vmax=(5.4+L.bottes*.9)*l*(FV.t>0?1.25:1),n=hypot(IN.x,IN.y)||1,jx=IN.x/n,jy=IN.y/n;
 const wx=cos(YAW)*jx+sin(YAW)*jy,wz=-sin(YAW)*jx+cos(YAW)*jy,k=min(1,dt*(PLANQ[Zc]&&dansLac(PLANQ[Zc],J.x,J.z)?1.7:12));
 J.vx+=(wx*vmax-J.vx)*k;J.vz+=(wz*vmax-J.vz)*k;J.vit=hypot(J.vx,J.vz);
 const oz=J.z;if(PLANQ[Zc]){const ox=J.x,nx=J.x+J.vx*dt,nz=J.z+J.vz*dt,m=.38,ok=(x,z)=>z<3.8&&libreQ(x,z,m),ici=ok(ox,oz);if(!ici||ok(nx,oz))J.x=nx;else J.vx*=.3;if(!ici||ok(J.x,nz))J.z=nz;else J.vz*=.3;if(!ici&&!ok(J.x,J.z)){carte();const c=casier(ox,oz);if(c>=0){const i=c%NX;J.x+=(NOX+i*.5-J.x)*.2;J.z+=(NOZ+(c-i)/NX*.5-J.z)*.2}}}else{J.x=max(-11.2,min(11.2,J.x+J.vx*dt));J.z=max(L.arbre?-34.8:-19.7,min(3.75,J.z+J.vz*dt));
 for(const[z,a,b]of[[-5.3,2,8.6],[-20.6,1.7,99]])if((oz-z)*(J.z-z)<=0&&oz!=z&&abs(J.x)>a&&abs(J.x)<b)J.z=z+Math.sign(oz-z)*.02;
 if(L.statue){const d=hypot(J.x,J.z+29);if(d<1.7){J.x=J.x/d*1.7;J.z=-29+(J.z+29)/d*1.7}}}
 if(l>.05)tourne(J,Math.atan2(wx,wz),dt);J.ph+=J.vit*dt*2.2;J.still=J.vit<.8?J.still+dt:0;
 // récolte
 J.champ=auChamp(J.x,J.z);J.cd-=dt;const pl=capa()-tot(J.bag);
 if(J.champ){const fv=FV.t>0,r=RAYON[L.outil]*(fv?1.65:1),av=L.outil>2?1.7:L.outil>1?1:.5,X=J.x+sin(J.ry)*av,Z=J.z+cos(J.ry)*av,mot=L.outil>1;
  if((pl>0||fv)&&(FV.t>0||mot||PL.some(a=>a.g>=1&&hypot(a.x-X,a.z-Z)<r))){J.sw+=dt*(mot?12:fv?6.5:2.9);if(J.sw>=1){J.sw=0;const c=coupe(X,Z,r,fv?9999:pl,1);if(c){vib('l');secouP(.035,.12);gagneFV();J.onde=0;const g=min(c,max(0,pl));J.bag[TY[0]]+=g;avanceC('rec',TY[0],fv?c:g);if(c>g)J.arg+=(c-g)*prix(TY[0]);F.recolte+=c;pop(330);bip(140,.05,'sawtooth',.03)}}}
  else{J.sw=0;if(pl<=0&&J.cd<=0){J.cd=1.3;flot('Plein !',J.x,3,J.z);bip(180,.15,'square',.03)}}}else J.sw=0;
 for(let i=0;i<PL.length;i++){const a=PL[i];if(a.g<1){a.g=min(1,a.g+dt/Z.rp*(FV.t>0?5:1)*(1+plu*.5)*(1+effet('pousse')*.1));if(a.g>0)plant(i)}}
 // échanges du joueur
 if((tick-=dt)<=0){tick=.045;for(const c of S){if(!actif(c)||hypot(J.x-c.px,J.z-c.pz)>(c.dir=='comptoir'?2.1:1.5)&&hypot(J.x-c.x,J.z-c.z)>1.25)continue;
  if(c.dir=='out'){const m=min(c.n-c.vol,capa()-tot(J.bag),ceil(c.n/7));for(let i=0;i<m;i++){c.n--;J.bag[c.k]++;vole(c.k,...pos(c,c.n),J.x,1.6,J.z,null,.22)}if(m>0){pop(500);J.onde=0}}
  else{const m=min(J.bag[c.k],c.mx-c.n,ceil(J.bag[c.k]/7));for(let i=0;i<m;i++){const q=pos(c,c.n);c.n++;c.vol++;J.bag[c.k]--;vole(c.k,J.x,1.8,J.z,...q,()=>{c.vol--;if(!(c.onde<8))c.onde=0},.2+i*.012)}if(m>0){pop(440);F.livre=1}}}}
 // caisse
 encT-=dt;const pres=hypot(J.x+6.8,J.z-1.9)<1.6;if(J.pile>0&&encT<=0&&(pres||L.compta)){encT=.04;const m=min(J.pile,max(1,ceil(J.pile/12)));J.pile-=m;J.arg+=m;if(pres){F.encaisse=1;vole('cash',-6.8+random()-.5,.5,1.9+random()-.5,J.x,1.5,J.z,null,.2);pop(620)}}
 // paiement sur un pad
 J.pad=null;
 if(J.pad&&J.still>.18&&(payT-=dt)<=0){payT=.035;const a=J.pad,co=cout(a),m=min(J.arg,co-a.paye,ceil(co/32));if(m>0){J.arg-=m;a.paye+=m;vole('cash',J.x,1.5,J.z,a.x+(random()-.5),.2,a.z+(random()-.5),null,.22);pop(300);a.sale=1;if(a.paye>=co)achete(a)}}
 // production
 for(const q of PROD){if(!L[q.b])continue;const o=S[q.o],ok=q.i.every(([c,n])=>S[c].n-S[c].vol>=n)&&o.n<o.mx;q.on=ok;if(!ok){q.c=0;continue}q.c+=dt*(1+effet('prod')*.15)*1.6**L[q.u];if(q.c>=q.t){q.c=0;for(const[c,n]of q.i)for(let i=0;i<n;i++){S[c].n--;vole(S[c].k,...pos(S[c],S[c].n),q.X??q.x,1,q.Z??q.z,null,.3)}const p=pos(o,o.n);o.n++;o.vol++;o.tr=(o.tr||0)+1;o.tq=min(12,(o.tq||0)+(L.cariste?.17:.5));if(o.res<besR(o.k)&&o.tr%(L.cariste?6:3))o.res++;vole(o.k,q.X??q.x,1.2,q.Z??o.z,...p,()=>{o.vol--;if(!(o.onde<8))o.onde=0},.4);bat[q.b].rebond=1;if(q.b=='four'||q.b=='patis')for(let i=0;i<2;i++)GR.push({k:'fum',x:PLANQ[Zc]?PLANQ[Zc].bat[q.b][0]:q.b=='four'?-13.6:-13.8,y:5.3,z:PLANQ[Zc]?PLANQ[Zc].bat[q.b][1]:q.b=='four'?-3.2:-29,vx:random()-.5,vy:1.5,vz:random()-.5,t:1.6,r:0,g:0})}}
 reserve();for(const t of TAPIS){if(!L[t.id])continue;const a=S[t.de],b=S[t.vers];if((t.cd-=dt)<=0&&!(hypot(J.x-a.x,J.z-a.z)<2.6&&DO.vu&&manque(a.k)>(J.bag[a.k]||0)&&tot(J.bag)<capa())&&!manqueA(a.k)&&((a.n-a.vol-a.res>(Z.pa.some(q=>TY[q[0]]==a.k)||a.k==TY[1]?6:0))||(a.tq||0)>=1&&a.n-a.vol-a.res>0)&&b.n<150){t.cd=.15;a.n--;a.tq=max(0,(a.tq||0)-1);t.it.push(0)}for(let i=0;i<t.it.length;i++)t.it[i]+=dt*3.2;while(t.it[0]>=t.len){t.it.shift();const q=pos(b,b.n);b.n++;b.vol++;vole(b.k,t.sg.at(-1).x,.6,t.sg.at(-1).z,...q,()=>{b.vol--;if(!(b.onde<8))b.onde=0},.2)}}
 camionne(dt);for(const f of FILE){clients(f,dt);sortie(f,dt)}for(const e of EQ)employe(e,dt);
 for(let i=FL.length;i--;){const f=FL[i];f.t+=dt/f.d;if(f.t>=1){f.cb&&f.cb();FL.splice(i,1)}}
 for(let i=GR.length;i--;){const g=GR[i];g.t-=dt;if(g.t<=0){GR.splice(i,1);continue}g.vy-=(g.g??12)*dt;g.x+=g.vx*dt;g.z+=g.vz*dt;g.y=max(.1,g.y+g.vy*dt);g.r+=dt*9}
 {const q=min(J.du||0,(J.du||0)*dt/45);J.du=(J.du||0)-q;J.gain+=q}J.moy=(J.moy||0)+(J.gain/dt-(J.moy||0))*min(1,dt/25);J.gain=0;J.la0=(J.la0||0)+dt;if(J.la0>45)J.pw=(J.pw||0)+(J.moy-(J.pw||0))*min(1,dt/(J.moy>(J.pw||0)?70:260));caisses(dt)}

/* mise de côté pour le camion : ni les tapis ni les livreurs n'y touchent */
const besoin=camB;
const besR=k=>(CA.k==k?besoin():0)+cmdB(k);
function reserve(){for(const c of S)if(c.dir=='out'){const b=besR(c.k);if(b){if(!c.ouvert){c.ouvert=1;c.res=c.n}c.res=min(c.res,b,c.n)}else{c.res=0;c.ouvert=0}}}
/* camion : grosse commande payée triple, sans limite de temps */
const BC={b:toile(176,144),last:'',s:CA};BC.m=new T.Sprite(new T.SpriteMaterial({map:BC.b.t,transparent:true,depthTest:false}));BC.m.scale.set(1.8,1.48,1);BC.m.renderOrder=5;BC.m.visible=false;sc.add(BC.m);
const BR={b:toile(176,144),last:'',s:{k:'camion'}};BR.m=new T.Sprite(new T.SpriteMaterial({map:BR.b.t,transparent:true,depthTest:false}));BR.m.scale.set(1.6,1.31,1);BR.m.renderOrder=5;BR.m.visible=false;sc.add(BR.m);
function camionne(dt){if(!L.quai)return;const c=camion.position;CA.t-=dt;
 if(CA.e=='loin'){c.x=40;if(CA.t<=0){const o=TY.filter(k=>actif(SLOT.find(c=>c.k==k)));CA.k=o[floor(random()*o.length)];CA.n=CA.vol=0;CA.mx=max(15,Math.round(min(capa(),L.cariste?70+L.caisse*8:220)*(CA.k==TY[0]?.9:.4)*(.7+random()*.6)/5)*5);CA.e='vient'}}
 else if(CA.e=='vient'){c.x+=(12.4-c.x)*min(1,dt*2.2);if(c.x<12.55){CA.e='quai';bip(300,.18,'square',.04);bip(300,.25,'square',.04,.22)}}
 else if(CA.e=='quai'){if(CA.n>=CA.mx&&CA.vol<=0){const g=CA.mx*prix(CA.k)*CAMION;J.arg+=g;if(L.cariste)J.du=(J.du||0)+g;for(let i=0;i<30;i++)vole('cash',12+random()*2,1.6,7.6+random()-.5,J.x,1.6,J.z,null,.35+i*.025);flot('+'+fmt(g),J.x,3.4,J.z);fanfare();zoom=1;eclat('conf',12.5,2,7.6,40,6);CA.e='part';CA.t=.7;DO.co+=3;plus('ca')}}
 else{if(CA.t<0)c.x+=min(14,-CA.t*9)*dt;if(c.x>40){CA.e='loin';CA.t=20+random()*15}}
 CA.x=c.x+.75}

/* objectif */
function but(){const plante=()=>{const P=PLANQ[Zc];return P?{x:P.plante[0],z:P.plante[1]}:{x:0,z:-9}};
 if(!F.livre||!F.encaisse&&!J.pile&&S.c_ble.n<2)return tot(J.bag)<16&&!(J.bag.ble&&J.z>-5)?{t:'Glisse le doigt pour avancer et file dans le blé',...plante()}:{t:'Apporte le blé au comptoir',x:-5.8,z:3.6};
 if(!F.encaisse)return J.pile>5?{t:'Ramasse ton argent',x:-6.8,z:1.9}:{t:'Pas besoin d’attendre : les clients se servent',...plante()};
 if(L.quai&&!L.cariste&&CA.e=='quai'){const b=besoin(),q=J.bag[CA.k],c=S.find(c=>c.dir=='out'&&c.k==CA.k&&c.res>0),pl=capa()-tot(J.bag);
  if(q>0&&CA.k!=TY[0]&&(!b||pl<=0))return{t:'Charge le camion',x:10.3,z:3.1};
  if(c&&pl>0&&c.res>=min(b,pl))return{t:'Commande prête : '+NOM[c.k]+' pour le camion',x:c.x,z:c.z}}
 let a=null;for(const k in PADS){const b=PADS[k];if(b.dispo&&!b.att&&(!CHANT.includes(b.id)||!estCh(b)||b==chantierF())&&(!a||cout(b)-b.paye<cout(a)-a.paye))a=b}
 if(!a)return{t:F.fini?'Ferme au complet, bravo !':''};const r=ceil(cout(a)-a.paye),n=val(a.n);
 if(J.arg>=r)return{t:(J.pad==a?'Reste dessus : ':'Achète : ')+n,x:a.x,z:a.z};
 if(L.quai&&!L.cariste&&CA.e=='quai'&&CA.k==TY[0]&&J.bag[CA.k]>0&&(!besoin()||J.bag[CA.k]>40))return{t:'Charge le camion',x:10.3,z:3.1};
 if(!L.compta&&J.pile+J.arg>=r)return{t:'Ramasse ton argent',x:-6.8,z:1.9};
 const o=S.find(c=>c.dir!='out'&&actif(c)&&J.bag[c.k]>0&&c.n<c.mx-4&&(c.dir=='comptoir'||c.j||c.k!=TY[0]||S.c_ble.n>20));
 if(o)return{t:'Encore '+fmt(r-J.arg)+' pour : '+n,x:o.x,z:o.dir=='comptoir'?3.7:o.z};
 const v=S.find(c=>c.dir=='out'&&actif(c)&&c.n>7);if(v&&!L.porteur)return{t:'À vendre : '+NOM[v.k],x:v.x,z:v.z};
 return{t:'Encore '+fmt(r-J.arg)+' pour : '+n,...(L.moiss<2?plante():{})}}

/* sauvegarde */
const CLE='epivale-voxel-1';try{for(const q of['-1','-sens','-image'])if(!localStorage.getItem('epivale-voxel'+q)){const v=localStorage.getItem('faire-du-ble'+q);if(v)localStorage.setItem('epivale-voxel'+q,v)}}catch(e){}let efface=false,pret=false;let AVT=null;try{AVT=JSON.parse(localStorage.getItem(CLE))}catch(e){}
const etat0=()=>{garde();gardeIle();if(!dom)ZS[Zc]=range();else ZS[Zc].bag={...J.bag};return{v:1,e:2,dom:{...DO,l:DO.lvl,it:DO.it.map(o=>[o.t,o.x,o.z,o.r,o.b?o.b.bois:0,o.b?o.b.pierre:0,o.bb||0])},t:Date.now(),z:Zc,arg:J.arg,F:{...F},g:{bottes:[L.bottes,PADS.bottes.paye]},zs:ZS}};

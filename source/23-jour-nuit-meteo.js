/* ========== JOUR, NUIT, MÉTÉO ========== */
const JOURNEE=480; // durée d'un jour complet, en secondes
let BS=null,nuit=0,cre=0,plu=0,meteo=0,metT=70;
const capt=()=>{BS={s:sun.color.clone(),si:sun.intensity,hi:hemi.intensity,f:sc.fog.color.clone(),b:sc.background.clone(),g:hM.color.clone()}};
const lisse=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function temps(dt){const v=DO.h>=20.5||DO.h<6?1.5:.9;DO.h+=dt*24/JOURNEE*v;if(DO.h>=24){DO.h-=24;DO.j++}{const a=DO.h>=12&&DO.h<13;if(a&&DO.rj!=DO.j){DO.rj=DO.j;repas()}}village(dt);
 nuit=DO.h<12?1-lisse(4.8,7,DO.h):lisse(18.8,21.2,DO.h);cre=max(0,1-abs(DO.h-19.4)/1.6)+max(0,1-abs(DO.h-6.4)/1.2);
 if((metT-=dt)<=0){meteo=meteo?0:random()<.42?1:0;metT=meteo?45+random()*35:70+random()*80}
 const ok=meteo&&!MI.on&&(dom||Zc!=4);plu+=((ok?1:0)-plu)*min(1,dt*.7)}
const cA=new T.Color(),NB=new T.Color('#1c2550');
/* nouveau rendu, pour tous depuis la v21 : ?style=1 garde l'ancien sur l'appareil, ?style=2 revient au nouveau. Seul l'affichage change, jamais la partie.
   Lumière : moins d'ambiante, soleil plus chaud et plus fort, côté ombre bleuté. Posé juste autour du rendu puis rendu tel quel, pour ne pas dérégler le jour et la nuit */
const STY2=(()=>{try{const q=new URLSearchParams(location.search).get('style');if(q=='1'||q=='2')localStorage.setItem('epivale-style',q);return localStorage.getItem('epivale-style')!='1'}catch(e){return true}})();
const S2c=new T.Color(),S2h=new T.Color(),S2g=new T.Color(),S2s=new T.Color();let S2i=0,S2j=0,S2on=false;
function styAv(){S2on=STY2&&!MI.on&&!MA.on;if(!S2on)return;S2i=hemi.intensity;S2j=sun.intensity;S2h.copy(hemi.color);S2g.copy(hemi.groundColor);S2s.copy(sun.color);hemi.intensity*=.5;sun.intensity*=1.18;hemi.color.lerp(S2c.set('#7d95ff'),.62);hemi.groundColor.lerp(S2c.set('#54458a'),.55);sun.color.lerp(S2c.set('#ffbf78'),.34)}
function styAp(){if(!S2on)return;hemi.intensity=S2i;sun.intensity=S2j;hemi.color.copy(S2h);hemi.groundColor.copy(S2g);sun.color.copy(S2s)}
function ciel(){if(!BS)return;if(MA.on)return cielMA();if(MI.on){sun.intensity=.06;sun.color.set('#a99cff');hemi.intensity=.3;hemi.color.set('#8f86d8');sc.fog.color.set('#0b0811');sc.background.set('#0b0811');hM.color.set(['#5a4638','#474e60','#4b3c66','#5c302d'][MI.b]);return}
 if(amb)return cielA();const n=nuit,r=plu;sun.color.copy(BS.s).lerp(cA.set('#ff8a3c'),min(1,cre)*.68).lerp(cA.set('#7f9dff'),n*.9);sun.intensity=BS.si*(1.3-.95*n)*(1-.45*r);hemi.color.set('#dbe3ff').lerp(cA.set('#6f86f2'),n).lerp(cA.set('#c9d6e6'),r*.5*(1-n));hemi.intensity=BS.hi*(.8-.2*n)*(1+.12*r);
 sc.fog.color.copy(BS.f).lerp(NB,n*.85).lerp(cA.set('#9fb3c4'),r*.3*(1-n));sc.background.copy(sc.fog.color);hM.color.copy(BS.g)}
/* sources de lumière du lieu courant */
const loc=(o,x,z)=>{const a=o.r*PI/2;return[o.x+x*cos(a)-z*sin(a),o.z+x*sin(a)+z*cos(a)]};
const LFER=[[-8,-5.5],[8,-5.5],[8.4,5.6],[-8.2,5.8],[-2.3,-21.3],[2.3,-21.3]];
function sources(){const l=[];if(MA.on)return lampesMA().map(q=>[q[0],q[1],q[2],q[3]*.42,0,q[4]=='#5fe8dc'||q[4]=='#6ff0e6'||q[4]=='#4fc4f0'?1:0,0]);if(IL.on){l.push([IL.c[0],2,IL.c[1],IL.fini?5:2.6,0,1,0]);if(IL.q.g==1)for(const c of IL.ci)if(c.f)l.push([c.x,2.3,c.z,3.4,0,0,0]);return l}if(MI.on){for(const q of MI.to)l.push([q.x,1,q.z,3.8,0,0,0]);for(const q of MI.ch)if(vuEn(q))l.push([q.x,.4,q.z,2.2,0,1,0]);if(MI.tr&&MI.tr.vu)l.push([MI.tr.x,.4,MI.tr.z,3,0,0,0]);return l}
 if(nuit<.04)return l;if(!dom){for(const[x,z]of PLANQ[Zc]?PLANQ[Zc].lampes:LFER)l.push([x,2.35,z,2.6,0,0,0]);if(L.pause)l.push([-11.5,2,9,4.5,0,0,0]);for(const k in POSB)if(L[k]>0){const[x,z,r]=PLANQ[Zc]?PLANQ[Zc].bat[k]:POSB[k],w=k=='vaches'||k=='patis'?8:7;if(Zc)l.push([x+w*.14*cos(r)+1.55*sin(r),1.3,z-w*.14*sin(r)+1.55*cos(r),2.4,1,0,r,2.1,1]);else l.push([x+1.9*sin(r),1.2,z+1.9*cos(r),3,0,0,0])}return l}
 for(const o of DO.it){const q=LUM[o.t];if(!q||reste(o))continue;if(abs(o.x-CP.x)>22||abs(o.z-CP.z)>26)continue;for(const[x,y,z,s,v,c]of q){if(v&&LITS[o.t]&&!HAB.some(h=>h.ho==o))continue;const[X,Zz]=loc(o,x,z);l.push([X,y,Zz,s,v||0,c||0,-o.r*PI/2,v,v])}}
 l.push([POSC()[0],2.6,POSC()[1]+1,3,0,0,0],[0,2.6,gt(),3,0,0,0],[POSM()[0]-1,1.6,0,3,0,0,0]);return l}
const VIT=new Map(),rayV=new T.Raycaster();function devantV(x,y,z,r,w,h){const k=[x,y,z,r].map(v=>v.toFixed(2)).join();let e=VIT.get(k);if(e!==undefined)return e;const l=(dom?DO.it.map(o=>o.m):Object.values(bat)).filter(m=>m&&m.visible&&hypot(m.position.x-x,m.position.z-z)<9),nx=sin(r),nz=cos(r);e=-9;for(const[a,b]of[[0,0],[.4,.4],[-.4,.4],[0,.42],[.4,.05],[-.4,.05]]){rayV.ray.origin.set(x+nz*a*w+nx*1.2,y+b*h,z-nx*a*w+nz*1.2);rayV.ray.direction.set(-nx,0,-nz);const q=rayV.intersectObjects(l,false)[0];if(q&&q.distance<2&&q.distance>.6)e=max(e,1.2-q.distance)}e=e<-8?.1:e+.035;if(VIT.size>400)VIT.clear();VIT.set(k,e);return e}
function lumieres(){const f=MI.on?1:MA.on?.5+nuit*.4:nuit,l=sources();I.halo.material.opacity=f*.5;I.flaque.material.opacity=f*.2;I.haloC.material.opacity=f*.7;I.luciole.material.opacity=MI.on?0:nuit*(1-plu);
 for(const[x,y,z,s,v,c,r,w,h]of l){const b=1+sin(t0*7+x*3)*.035;put(c?'haloC':'halo',x,y,z,YAW,s*b,-TANGAGE);if(!v)put('flaque',x,.13,z,0,s*1.9*b,-PI/2);if(v&&f>.2){const m=I.vitre;if(m.count<m.cap){const e=devantV(x,y,z,r,w,h);E.set(0,r,0,'YXZ');M.compose(V.set(x+sin(r)*e,y,z+cos(r)*e),Q.setFromEuler(E),W.set(w,h,1));M.toArray(m.instanceMatrix.array,m.count++*16)}}}
 const la=PLUM[0],on=!(dom&&B.on);la.position.set(J.x+sin(J.ry)*.8,2.9,J.z+cos(J.ry)*.8);la.intensity=on?(MI.on?13+DO.la*5:nuit*6):0;la.distance=MI.on?5.5+DO.la*1.7:9;if(MI.on||nuit>.3&&on)put('halo',J.x,1.2,J.z,YAW,MI.on?3.4+DO.la*.8:2.2,-TANGAGE);
 l.sort((a,b)=>hypot(a[0]-CP.x,a[2]-CP.z)-hypot(b[0]-CP.x,b[2]-CP.z));for(let i=0;i<3;i++){const q=l[i],P=PLUM[i+1];if(q){P.position.set(q[0],q[1]+.5,q[2]);P.color.set(q[5]?'#5fe8dc':'#ffb060');P.intensity=f*(MI.on?q[5]?7:24:13)*(1+sin(t0*9+i)*.05)}else P.intensity=0}
 if(!MI.on&&!MA.on&&nuit>.3&&plu<.5&&!(Zc==2&&!dom))for(let i=0;i<(dom?30:10);i++){const a=i*2.399,s=.16+abs(sin(t0*1.6+i*1.7))*.3;put('luciole',CP.x+cos(a)*(2+i%9*1.3)+sin(t0*.4+i)*1.2,.7+sin(t0*.7+i*2)*.5+i%3*.3,CP.z+sin(a)*(2+i%9*1.3)+cos(t0*.33+i)*1.2,YAW,s,-TANGAGE)}
 if((plu>.02||NOEL)&&!MI.on&&!MA.on){const w=(v,c,n)=>((v-c)%n+n)%n-n/2+c,neige=NOEL||Zc==2&&!dom,n=floor((NOEL?max(.55,plu):plu)*(neige?110:140)),ew=LX>LY?34:24;for(let i=0;i<n;i++){const v=neige?1.6:15,h=((i*1.37-t0*v)%11+11)%11,x=w(i*7.77+(neige?sin(t0+i)*.6:h*.12),CP.x,ew),z=w(i*13.13,CP.z,28);put(neige?'flocon':'pluie',x,h,z,0,1,0,neige?0:.12);if(!neige&&h<.5&&i%3==0)put('goutte',x,.12,z,0,1.2)}}}

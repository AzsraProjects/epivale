/* ========== LA MINE ========== */
const MI={on:false,d:1,b:0,g:[],to:[],ch:[],co:[],tr:null,t:0},MN=21,MH=10,MC=1.5,MG=new T.Group();MG.visible=false;sc.add(MG);
const POSM=()=>[-gt()-10,0],mx=i=>(i%MN-MH)*MC,mz=i=>(floor(i/MN)-MH)*MC,mi=(x,z)=>{const a=Math.round(x/MC)+MH,b=Math.round(z/MC)+MH;return a<0||b<0||a>=MN||b>=MN?-1:b*MN+a};
const force=()=>1+DO.ou*.5+DO.pi+Math.round(effet('force'));
function filon(d,random){const r=random();if(d>=11&&r<.16)return'gemme';if(d>=7&&r<.42)return'or';if(d>=3&&r<.72)return'fer';return'cuivre'}
/* mémoire des étages : graine + blocs creusés + zones vues + coffres + torches (environ 300 octets) */
const enBits=f=>{let o='',a=0;MI.g.forEach((c,i)=>{if(f(c))a|=1<<(i&7);if((i&7)==7||i==MI.g.length-1){o+=String.fromCharCode(a);a=0}});return btoa(o)},deBits=(t,f)=>{let o;try{o=atob(t||'')}catch(e){return}MI.g.forEach((c,i)=>{if(o.charCodeAt(i>>3)>>(i&7)&1)f(c,i)})};
function garde(){if(!MI.on||!MI.g.length)return;let n=0,q=0,r=0;for(const c of MI.g){if(c.bord||!c.i)continue;q++;if(!c.s)n++;else if(c.t&&c.vu)r++}DO.mf[MI.d]={g:MI.gr,c:enBits(c=>c.i&&!c.s),v:enBits(c=>c.vu),o:MI.co.flatMap((c,i)=>c.o?[i]:[]),t:MI.to.map(q=>[+q.x.toFixed(2),+q.z.toFixed(2)]),f:MI.tr.vu?1:0,p:Math.round(n/q*100),r}}
function rouvre(m){deBits(m.c,c=>{if(c.i&&!c.bord){c.s=0;c.t=c.trappe?null:c.t;if(c.trappe)MI.tr.vu=1}});deBits(m.v,c=>{c.vu=1;c.o=1});for(const i of m.o||[])if(MI.co[i])MI.co[i].o=1;if(m.t&&m.t.length)MI.to=m.t.map(([x,z])=>({x,z}));MI.fr=max(0,4-MI.to.length)}
function creuse(d){garde();const memo=DO.mf[d],graine=memo?memo.g:1+floor(random()*2147483645);creuse2(d,hasard(graine));MI.gr=graine;for(const c of MI.g)c.i=c.s;if(memo)rouvre(memo);garde()}
function creuse2(d,random){MI.d=d;MI.b=min(3,floor((d-1)/5));MI.g=[];MI.to=[];MI.ch=[];MI.co=[];MI.tr=null;MI.t=0;DO.mp=max(DO.mp,d);const hp=1.6+d*.75,sx=3+floor(random()*(MN-6)),sz=MN-4;
 for(let i=0;i<MN*MN;i++){const a=i%MN,b=floor(i/MN),bord=!a||!b||a==MN-1||b==MN-1;MI.g.push({s:1,bord,t:!bord&&random()<.1?filon(d,random):null,h:hp,w:0,r:floor(random()*4)*PI/2})}
 const ouvre=(a,b,r)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const X=a+x,Y=b+y;if(X>0&&Y>0&&X<MN-1&&Y<MN-1&&abs(x)+abs(y)<=r+.5){const c=MI.g[Y*MN+X];c.s=0;c.t=null}}};
 ouvre(sx,sz,2);for(let n=0;n<6;n++){const a=2+floor(random()*(MN-4)),b=2+floor(random()*(MN-6));ouvre(a,b,1);if(random()<.8)MI.ch.push({x:(a-MH)*MC+.45,z:(b-MH)*MC-.4});if(random()<.4+(d%5==0?.6:0))MI.co.push({x:(a-MH)*MC,z:(b-MH)*MC,o:0})}
 for(let k=0;k<99;k++){const a=2+floor(random()*(MN-4)),b=2+floor(random()*(MN-4)),c=MI.g[b*MN+a];if(c.s&&hypot(a-sx,b-sz)>9){c.t=null;c.trappe=1;MI.tr={x:(a-MH)*MC,z:(b-MH)*MC,vu:0};break}}
 if(!MI.tr){const c=MI.g[2*MN+MH];c.s=1;c.trappe=1;c.t=null;MI.tr={x:0,z:-8*MC,vu:0}}
 MI.to.push({x:(sx-MH)*MC+1,z:(sz-MH)*MC-.8});MI.fr=3;MI.pose=0;MI.ec=0;Object.assign(J,{x:(sx-MH)*MC,z:(sz-MH)*MC,vx:0,vz:0,ry:PI,sw:0,still:0});CP.set(J.x,0,J.z)}
const vuEn=q=>{const i=mi(q.x,q.z);return i>=0&&MI.g[i].vu};
function eclaire(){for(const c of MI.g)c.l=0;const src=[[J.x,J.z,2.1+DO.la*.9],...MI.to.map(q=>[q.x,q.z,4.2])];
 for(const[x,z,R0]of src){const d0=mi(x,z);if(d0<0)continue;const f=[[d0,0]],D=new Map([[d0,0]]);while(f.length){const[i,d]=f.shift();MI.g[i].l=1;const a=i%MN,b=floor(i/MN);for(let y=-1;y<=1;y++)for(let w=-1;w<=1;w++){const X=a+w,Y=b+y;if(X<0||Y<0||X>=MN||Y>=MN)continue;const j=Y*MN+X,c=MI.g[j];c.l=1;if(c.s||x*0||w&&y)continue;const e=d+1;if(e<=R0&&!(D.get(j)<=e)){D.set(j,e);f.push([j,e])}}}}
 for(const c of MI.g)if(c.l)c.vu=1}
const clair=()=>MI.to.some(q=>hypot(q.x-J.x,q.z-J.z)<4.6);
function iris(tx,bg,fg,go){if(voy)return;voy=true;IN.x=IN.y=0;const e=$('iris');e.style.background=bg;e.style.color=fg;e.textContent=tx;e.style.display='grid';const an=(a,b)=>e.animate([{clipPath:`circle(${a}% at 50% 50%)`},{clipPath:`circle(${b}% at 50% 50%)`}],{duration:330,easing:'ease-in-out',fill:'forwards'});an(0,75).onfinish=()=>{go();setTimeout(()=>{an(75,0).onfinish=()=>{e.style.display='none';voy=false}},260)}}
const ETC=['#3a2a20','#232838','#2b2040','#3a1a18'],etc=d=>ETC[min(3,floor((d-1)/5))];
function entreMine(vite,d){if(!d){if(!vite&&DO.mp>1)return etages();d=vite?max(1,floor((DO.mp-1)/5)*5+1):max(1,DO.mp)}const go=()=>{if(MI.on){creuse(d);FL.length=GR.length=0}else{finBat();DG.visible=false;PIE.forEach(q=>DO.co+=q.v);PIE.length=0;FL.length=GR.length=0;parle=null;document.body.classList.add('mine');MI.g=[];MI.on=true;creuse(d)}barre();save()};vite?go():iris('Étage '+d,etc(d),'#ffe9c0',go)}
function sortMine(vite){const go=()=>{garde();MI.on=false;DG.visible=true;FL.length=GR.length=0;document.body.classList.remove('mine');const[x,z]=POSM();Object.assign(J,{x:x+2.6,z,vx:0,vz:0,ry:PI/2,sw:0});CP.set(J.x,0,J.z);barre();save()};vite?go():iris('Ton domaine','#86bf46','#3b2210',go)}
function torche(){if(MI.to.length>=36)return;if(MI.fr>0)MI.fr--;else{if(DO.res.bois+DO.sac.bois<1){flot('Il faut 1 bois',J.x,2.6,J.z);return}DO.res.bois>0?DO.res.bois--:DO.sac.bois--}MI.pose++;MI.ec=0;const tx=J.x-sin(J.ry)*.35,tz=J.z-cos(J.ry)*.35,q={x:plein3(tx,tz)?J.x:tx,z:plein3(tx,tz)?J.z:tz};MI.to.push(q);const k=souffle(q);if(k>0)flot('La flamme se penche...',q.x,2.4,q.z);barre();bip(300,.2,'triangle',.08)}
const souffle=q=>{const t=MI.tr;return t&&!t.vu?max(0,1-hypot(t.x-q.x,t.z-q.z)/(max(4.6,7.4-MI.d*.14)*MC)):0};
const plein3=(x,z)=>{const i=mi(x,z);return i<0||MI.g[i].s};
function casse(i){plus('bl');const c=MI.g[i],x=mx(i),z=mz(i);c.s=0;eclat('gravier',x,.8,z,12,3.2);vib('m');secouP(.1,.18);bip(110,.09,'sawtooth',.05);
 if(c.t){const n=1+(random()<.35?1:0)+(random()<effet('mine')*.5?1:0);DO.mi[c.t]+=n;for(let k=0;k<n+1;k++)vole(c.t,x,.7,z,J.x,1.4,J.z,null,.32+k*.08);pop(520);flot('+'+n,x,1.8,z);J.onde=0}
 if(c.trappe){MI.tr.vu=1;fanfare();flot('La trappe !',x,2,z)}}
function etapeMine(dt){T0+=dt;MI.t+=dt;cmds(dt);caisses(dt);const l=min(1,hypot(IN.x,IN.y)),n=hypot(IN.x,IN.y)||1,jx=IN.x/n,jy=IN.y/n,wx=cos(YAW)*jx+sin(YAW)*jy,wz=-sin(YAW)*jx+cos(YAW)*jy,k=min(1,dt*12),v=4.6*l;
 J.vx+=(wx*v-J.vx)*k;J.vz+=(wz*v-J.vz)*k;J.vit=hypot(J.vx,J.vz);const R0=.42,lib=(x,z)=>!plein3(x-R0,z-R0)&&!plein3(x+R0,z-R0)&&!plein3(x-R0,z+R0)&&!plein3(x+R0,z+R0);
 const nx=J.x+J.vx*dt,nz=J.z+J.vz*dt;if(lib(nx,J.z))J.x=nx;if(lib(J.x,nz))J.z=nz;if(l>.05)tourne(J,Math.atan2(wx,wz),dt);J.ph+=J.vit*dt*2.2;
 // creuser devant soi
 let cib=-1,m=9;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const i=mi(J.x+a*MC,J.z+b*MC);if(i<0||!MI.g[i].s||MI.g[i].bord)continue;const dx=mx(i)-J.x,dz=mz(i)-J.z,d=hypot(dx,dz),f=(dx*sin(J.ry)+dz*cos(J.ry))/d;if(f<.55)continue;const s=d+(1-f)*1.4;if(s<m&&d<1.75){m=s;cib=i}}
 // à l'arrêt : il creuse seul ce qu'il a autour de lui, filons d'abord
 if(l<=.1){cib=-1;let b=1e9;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const i=mi(J.x+x*MC,J.z+y*MC),c=MI.g[i];if(i<0||!c.s||c.bord)continue;const dx=mx(i)-J.x,dz=mz(i)-J.z,d=hypot(dx,dz);if(d>1.75)continue;const s=d+(c.t&&c.vu?-3:0)+(i==MI.der?-1.5:0)+(1-(dx*sin(J.ry)+dz*cos(J.ry))/d)*.4;if(s<b){b=s;cib=i}}if(cib>=0){MI.der=cib;tourne(J,Math.atan2(mx(cib)-J.x,mz(cib)-J.z),dt)}}
 if(cib>=0){if((MI.ec-=dt)<=0){MI.ec=.15;eclaire()}J.sw+=dt*(clair()?4.2:2.7);if(J.sw>=1){J.sw=0;const c=MI.g[cib];c.h-=force();c.w=1;eclat('gravier',mx(cib),.9,mz(cib),4,2);if(c.h<=0){casse(cib);MI.ec=0}else{const cr=!c.trappe&&hypot(mx(cib)-MI.tr.x,mz(cib)-MI.tr.z)<MC*2.3&&!MI.tr.vu||c.trappe;bip(cr?92:170+random()*30,cr?.16:.05,cr?'sine':'triangle',cr?.12:.06);if(cr&&random()<.5)flot('Ça sonne creux',mx(cib),1.9,mz(cib))}}}else{J.sw=max(0,J.sw-dt*4);if((MI.ec-=dt)<=0){MI.ec=.15;eclaire()}}
 for(const c of MI.g)c.o=min(1,(c.o||0)+(c.vu?dt*3.2:0));
 if(!MI.tr.vu&&random()<dt*7){const q=MI.to[floor(random()*MI.to.length)],k=souffle(q);if(k>0){const a=Math.atan2(MI.tr.x-q.x,MI.tr.z-q.z);GR.push({k:'grain',x:q.x,y:1.1,z:q.z,vx:sin(a)*(.8+k*2.4),vy:.7,vz:cos(a)*(.8+k*2.4),t:.7,r:random()*6,g:.6})}}
 for(const c of MI.g)if(c.w>0)c.w=max(0,c.w-dt*5);
 for(const c of MI.co)if(!c.o&&hypot(J.x-c.x,J.z-c.z)<1.3){c.o=1;const h=5+floor(random()*8)+MI.d;DO.co+=h;fanfare();eclat('conf',c.x,.8,c.z,24,4.5);for(let i=0;i<7;i++)GR.push({k:'coeur',x:c.x,y:.8,z:c.z,vx:(random()-.5)*3,vy:4+random()*2,vz:(random()-.5)*3,t:1,r:0});let tx='+'+h+' cœurs';if(random()<.3){const q=CAT.filter(c=>c.tres),t=q[floor(random()*q.length)];DO.inv[t.id]=(DO.inv[t.id]||0)+1;tx='Trésor : '+t.nom}flot(tx,c.x,2.2,c.z);save()}
 if(MI.tr.vu&&hypot(J.x-MI.tr.x,J.z-MI.tr.z)<.75&&!voy){const d=MI.d+1;iris('Étage '+d,['#3a2a20','#232838','#2b2040','#3a1a18'][min(3,floor((d-1)/5))],'#ffe9c0',()=>{creuse(d);save()})}
 particules(dt)}
function dessinMine(){const k0='bl'+MI.b;for(let i=0;i<MI.g.length;i++){const c=MI.g[i],x=mx(i),z=mz(i);if(hypot(x-CP.x,z-CP.z)>16)continue;if((c.o||0)<1)put('ombre',x,.68-(c.o||0)*1.5,z);if(!c.s||!c.vu)continue;const s=c.bord?1.04:1,b=sin(c.w*PI*3)*c.w*.05;put(k0,x+b,0,z,c.r,s);if(c.t&&c.l){if([i-1,i+1,i-MN,i+MN].some(j=>MI.g[j]&&!MI.g[j].s))put('mi_'+c.t,x+b,0,z,0,1.01)}}
 for(const q of MI.to){put('baton',q.x,0,q.z);const k=souffle(q),a=k?Math.atan2(MI.tr.x-q.x,MI.tr.z-q.z):0;put('flamme',q.x,.76,q.z,a+(k?sin(t0*5+q.x)*.12:0),1+sin(t0*13+q.x*5)*.08,k?.35+k*.95+sin(t0*7+q.z)*.08:sin(t0*4+q.x)*.08)}for(const q of MI.ch)if(vuEn(q))put('champi',q.x,0,q.z);for(const q of MI.co)if(!q.o&&vuEn(q))put('coffre',q.x,0,q.z,YAW,1+sin(t0*3)*.02);if(MI.tr.vu)put('trappe',MI.tr.x,0,MI.tr.z)}
function butMine(){const q=MI.tr;if(q.vu)return{t:'Descends par la trappe',x:q.x,z:q.z};if(MI.t<9)return{t:'Approche-toi d’un bloc, il creuse tout seul'};if(!MI.pose&&DO.mp<4)return{t:'Pose une torche : un courant d’air penche la flamme vers la trappe'};return{t:'Trouve la trappe'}}

/* ========== FÊTES : la déco suit le calendrier ========== */
// pour une nouvelle fête : ajouter ses dates dans FETE, puis son habillage ici
const BONN={vache:1,cochon:.9,mouton:.78,renne:.72,chien:.75,chat:.6,tortue:.5,poule:.52,poule2:.52,canard:.52,pingouin:.82,perroquet:.58,crabe:.6,lumi:.8};
if(NOEL){reg('bonnet',bx7([['#ffffff',-6,8,-7,5,8,6],['#d8262f',-6,9,-7,5,9,5],['#d8262f',-5,10,-6,4,11,4],['#d8262f',-3,12,-4,3,12,2],['#b81d28',4,11,-3,6,12,0],['#ffffff',6,9,-3,8,11,0]]).scale(1.025,1.012,1.025),110);
 reg('bonnetA',mg([p(cyl,'#fff',0,.2,0,.4,.1,.4),p(cone,'#d8262f',0,.38,-.02,.4,.38,.4),p(sph,'#fff',.05,.58,-.06,.13)]),60);
 perso('herosN',{haut:'#fff1d6',bas:'#c21f33',sal:1,chev:'#8a3f1d',queue:1},1);
 reg('cadN',mg(cadeauN(0,0,'#e2263a','#ffd23b',.85)),12);reg('cadN2',mg(cadeauN(0,0,'#2f8fd0','#fff',.85)),12);
 reg('traN',mg(traineau()),1);reg('pnoel',mg([p(sph,'#d8262f',0,1.45,0,.75,.8,.65),p(sph,'#f1b98c',0,2,0,.46),p(sph,'#fff',0,1.88,.1,.48,.36,.34),p(cone,'#d8262f',-.03,2.36,0,.44,.46,.44,0,0,.3),p(cyl,'#fff',0,2.17,0,.48,.1,.46),p(sph,'#fff',-.17,2.52,0,.14)]),1)}
/* neige posée sur tout ce qui regarde le ciel */
const NEM=grain(new T.MeshLambertMaterial({color:'#fbfdff',vertexColors:true}));
function neigeGeo(g,y0=.7,ny=.5){const q=g.attributes.position.array,e=g.attributes.eb?.array,O={P:[],N:[],C:[],V:[],E:[]},put3=(l,n,E,c)=>l.forEach((k,j)=>{O.P.push(...k);O.N.push(...n);O.C.push(c,c,c);O.V.push(0);O.E.push(...(E?E[j]:[0,0,0,0]))});
 for(let i=0;i<q.length;i+=9){const ax=q[i+3]-q[i],ay=q[i+4]-q[i+1],az=q[i+5]-q[i+2],bx=q[i+6]-q[i],by=q[i+7]-q[i+1],bz=q[i+8]-q[i+2],nx=ay*bz-az*by,n=az*bx-ax*bz,nz=ax*by-ay*bx,l=hypot(nx,n,nz);if(l<.004||n/l<.9||(q[i+1]+q[i+4]+q[i+7])/3<y0)continue;
  const P=[0,3,6].map(k=>[q[i+k]+nx/l*.02,q[i+k+1]+.07,q[i+k+2]+nz/l*.02]),E=e&&[0,1,2].map(k=>[...e.subarray((i/3+k)*4,(i/3+k)*4+4)]);put3(P,[nx/l,n/l,nz/l],E&&E.map(a=>a.map(v=>v<-5?1:v)),1);
  if(E&&n/l>.95)for(let k=0;k<4;k++){const b=[0,1,2].filter(j=>E[j][k]>-1.01&&E[j][k]<-.45);if(b.length!=2)continue;const A=P[b[0]],B=P[b[1]],L=hypot(A[0]-B[0],A[2]-B[2]);if(L<.17)continue;const s=k&1?1:-1,N=k<2?[0,0,s]:[s,0,0],h=.08,a=[A[0],A[1]-h,A[2]],d=[B[0],B[1]-h,B[2]],t=(B[2]-A[2])*N[0]-(B[0]-A[0])*N[2]>0;put3(t?[A,a,B]:[A,B,a],N,0,.96);put3(t?[a,d,B]:[a,B,d],N,0,.96)}}
 return vGeo(O)}
const enneige=(m,y0,ny)=>{const q=new T.Mesh(neigeGeo(m.geometry,y0,ny),NEM);q.receiveShadow=true;m.add(q);return q};
/* guirlandes : ampoules de couleur et halos la nuit */
const HALM=[0,1].map(()=>new T.PointsMaterial({map:GLT,size:2.1,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,opacity:0,fog:false})),AMPM=new T.MeshBasicMaterial({fog:false});
function ampoules(pts,par){if(!pts.length)return;const m=new T.InstancedMesh(new T.SphereGeometry(.1,7,5),AMPM,pts.length);m.frustumCulled=false;pts.forEach((q,i)=>{M.makeTranslation(q[0],q[1],q[2]);m.setMatrixAt(i,M);m.setColorAt(i,col.set(BOU[i%5]))});par.add(m);for(const k of[0,1]){const P=[],C=[];pts.forEach((q,i)=>{if(i%2!=k)return;P.push(...q);col.set(BOU[i%5]);C.push(col.r,col.g,col.b)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));const h=new T.Points(g,HALM[k]);h.frustumCulled=false;h.renderOrder=3;par.add(h)}}
// une ligne tendue entre deux points, avec du mou ; renvoie les ampoules et ajoute le fil
function ligne(a,b,mou,pas,fil){const l=hypot(b[0]-a[0],b[2]-a[2]),n=max(2,Math.round(l/pas)),o=[];let av=null;for(let i=0;i<=n;i++){const t=i/n,q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sin(t*PI)*mou,a[2]+(b[2]-a[2])*t];o.push(q);if(av&&fil){const d=[q[0]-av[0],q[1]-av[1],q[2]-av[2]],L0=hypot(...d);fil.push(p(cyl6,'#23563c',(q[0]+av[0])/2,(q[1]+av[1])/2+.06,(q[2]+av[2])/2,.045,.045,L0,0,Math.atan2(d[0],d[2]),0));const z=fil[fil.length-1];z.g=box}av=q}return o}
let FEG=null;const HAB_D={cabane:[3.2,1.7,1.72],maison:[5,2.3,2.25],manoir:[8,3.2,2.75],chalet:[6,3.2,2.25],forge:[3.4,1.9,1.75],epice:[3.1,1.6,1.75]};
const facade=(m,w,h,z)=>{const f=[],l=[];for(let i=0;i<4;i++)l.push(...ligne([-w/2+i*w/4,h+.05,z],[-w/2+(i+1)*w/4,h+.05,z],.22,.42,f).slice(i?1:0));const q=new T.Mesh(mg(f),mat);m.add(q);ampoules(l,m)};
function habilleBat(z){const t={poules:[7,1.7],four:[7,2.4],vaches:[8,2.6],patis:[8,2.6]};for(const k in BATS[z]){const m=BATS[z][k];if(m.noel)continue;m.noel=1;enneige(m,k=='statue'?.5:1.1);if(t[k]){const[w,h]=t[k];facade(m,w,h,1.85);const q=new T.Mesh(mg([couronneN(0,h+.75,1.35,.95),canne(-w/2-.1,2,.9,0),canne(w/2+.1,2,.9,PI)]),mat);q.castShadow=true;m.add(q)}}enneige(OBST[z],.8)}
/* ferme : commun aux cinq mondes */
const FEGS=[];
function fetePlan(P){const G=new T.Group(),g=[],b=[],f=[],h=hasard(5+Zc);sc.add(G);
 for(let i=0;i<5;i++)b.push(...ligne([-7.4+i*2.96,1.32,5.72],[-7.4+(i+1)*2.96,1.32,5.72],.3,.37,f).slice(1));
 b.push(...ligne([8,1.02,5.2],[12,1.02,5.2],.3,.45,f));
 let n=0;for(const[x,z,X,Z]of P.seg||[]){const l=hypot(X-x,Z-z),k=Math.round(l/2.2);if(k<1||P.roche&&h()<.55)continue;const y=P.roche?1.7:1.02;for(let i=0;i<k&&n<150;i++,n++)b.push(...ligne([x+(X-x)*i/k,y,z+(Z-z)*i/k],[x+(X-x)*(i+1)/k,y,z+(Z-z)*(i+1)/k],.24,.44,f).slice(1))}
 g.push(f);const C=['#e2263a','#2f8fd0','#4fae5a','#7d4bc4','#ffc52e'];P.noel.forEach(([x,z,s],i)=>{g.push(sapinN(x,z,s));for(let k=0;k<3;k++){const a=.5+k*1.1+h();g.push(cadeauN(x+cos(a)*1.5*s,z+sin(a)*1.5*s,C[(i+k)%5],k%2?'#fff':'#ffd23b',.55+h()*.35))}});
 for(const[x,z]of P.lampes)g.push([0,1,2,3].map(i=>p(cyl,i%2?'#fff':'#e2263a',x,.5+i*.42,z,.17,.2,.17)),p(rbox,'#e2263a',x,2,z+.08,.5,.18,.1),p(rbox,'#ffd23b',x,2,z+.12,.14,.14,.1));
 for(const x of[-7.25,7.6])for(const z of[9.2,13.4,17.6])if(!(P.mer&&x>7))g.push(canne(x,z,.72,z));
 g.push(couronneN(0,.55,5.72,.62),couronneN(-5.8,.55,5.72,.5),couronneN(5.8,.55,5.72,.5),bonhommeN(-15.6,7.2,1.05,.5));
 {const q=P.sol.filter(q=>q[4]=='s'&&q[2]-q[0]>9);for(let i=0;i<14;i++){const a=q[floor(h()*q.length)],hb=h()<.5,x=a[0]+h()*(a[2]-a[0]),z=hb?a[1]+.7:a[1]+h()*(a[3]-a[1]);if(z>-7&&z<5&&abs(x)<9||P.champs.some(c=>dansR(c,x,z))||dansLac(P,x,z,1.5))continue;g.push(p(ico,'#ffffff',x,.02,z,1.8+h()*1.4,.3,1.1+h()*.7))}}
 const m=new T.Mesh(mg(g),mat);m.castShadow=m.receiveShadow=true;G.add(m);ampoules(b,G);return G}
function feteFerme(){if(!NOEL)return;habilleBat(Zc);const d=DEC[Zc];if(d&&!d.noel){d.noel=1;for(const m of[...d.children])if(m.castShadow)Zc==4?enneige(m,1.3,.86):enneige(m,.72,.55)}
 FEGS.forEach(g=>g&&(g.visible=false));FEG=FEGS[Zc]||null;if(!FEG&&PLANQ[Zc])FEG=FEGS[Zc]=fetePlan(PLANQ[Zc]);
 if(!FEG){FEG=FEGS[0]=new T.Group();sc.add(FEG);const g=[],b=[],f=[];
  for(let i=0;i<5;i++)b.push(...ligne([-7.4+i*2.96,1.32,5.72],[-7.4+(i+1)*2.96,1.32,5.72],.3,.37,f).slice(1));
  for(const s of[-1,1])for(let i=0;i<7;i++)b.push(...ligne([s*12.4,1.02,-5.6-i*2.14],[s*12.4,1.02,-7.74-i*2.14],.22,.43,f).slice(1));
  for(let i=0;i<8;i++)b.push(...ligne([-12.4+i*3.1,1.02,-35.6],[-9.3+i*3.1,1.02,-35.6],.22,.45,f).slice(1));
  g.push(f,sapinN(13.4,8.6,.9),sapinN(-15.6,5.4,1.15),sapinN(14.6,-30.4,1),sapinN(-14.8,-27,1),sapinN(0,-34,1.35),sapinN(14.6,2.6,1.1));
  for(const[x,z]of LFER)g.push([0,1,2,3].map(i=>p(cyl,i%2?'#fff':'#e2263a',x,.5+i*.42,z,.17,.2,.17)),p(rbox,'#e2263a',x,2,z+.08,.5,.18,.1),p(rbox,'#ffd23b',x,2,z+.12,.14,.14,.1));
  for(const x of[-7.25,7.6])for(const z of[9.2,13.4,17.6])g.push(canne(x,z,.72,z));
  for(const[x,z,c,r,s]of[[7.9,6,'#2f8fd0','#fff',.8],[9.5,6.2,'#4fae5a','#ffd23b',.65],[8.3,5.9,'#e2263a','#ffd23b',.5],[-14.4,5.9,'#7d4bc4','#ffd23b',.9],[4.3,-22.2,'#e2263a','#fff',.8],[6.3,-22.6,'#ffc52e','#e2263a',.7],[-4.2,-22.2,'#2f8fd0','#ffd23b',.8],[1.5,-33.6,'#e2263a','#ffd23b',1],[-1.5,-33.7,'#4fae5a','#fff',.9],[.9,-32.9,'#2f8fd0','#fff',.6]])g.push(cadeauN(x,z,c,r,s));
  g.push(bonhommeN(-10.6,13.4,1.05,.5),bonhommeN(13.2,-3.2,.8,-.6),bonhommeN(11.8,-22.6,.9,-.5),couronneN(0,.55,5.72,.62),couronneN(-5.8,.55,5.72,.5),couronneN(5.8,.55,5.72,.5));
  for(const[x,z,a]of[[-8.7,8.4,1.7],[9.6,10.2,2],[-12.2,4.2,1.5],[12.6,4.4,1.6],[-9.6,-21.8,1.9],[9.4,-34.4,2],[-10.5,-34.2,1.7],[3.4,-6,1.2],[-3.6,-6,1.1],[12,-6.1,1.4]])g.push(p(ico,'#ffffff',x,.02,z,a*1.6,.34,a));
  const m=new T.Mesh(mg(g),mat);m.castShadow=m.receiveShadow=true;FEG.add(m);ampoules(b,FEG);
  const c=new T.Mesh(mg([p(sph,'#ff2b3d',-2.32,1.12,0,.42),[-1,1].map(s=>[p(cyl,'#8a5a34',-1.55,2.1,s*.5,.09,.8,.09,s*.45),p(cyl,'#8a5a34',-1.55,2.35,s*.82,.08,.5,.08,s*1.1),p(cyl,'#8a5a34',-1.35,2.3,s*.6,.07,.4,.07,s*.2,0,-.7)]),grp(couronneN(0,0,0,.62),-2.28,.98,0,1,-PI/2).slice(0,0),[0,1,2,3,4,5,6,7,8].map(i=>[-1,1].map(s=>p(sph,BOU[i%5],-.8+i*.38,1.36-abs(sin(i*1.2))*.12,s*1.02,.14)))]),mat);camion.add(c);enneige(camion,1.5)}if(!FEG.dc){FEG.dc=1;decoupe(FEG)}FEG.visible=true}
/* domaine : pièces posées, clôture, entrée */
function fetePiece(o){if(!NOEL||reste(o)||CATM[o.t].plat)return;if(CATM[o.t].h0===undefined){CATM[o.t].geo.computeBoundingBox();CATM[o.t].h0=CATM[o.t].geo.boundingBox.max.y}const h=CATM[o.t].h0;if(!CATM[o.t].fete&&!/feu|serre|montgol/.test(o.t))enneige(o.m,h>2?.95:h*.55,.5);const q=HAB_D[o.t];if(q)facade(o.m,...q)}
function feteBord(t){if(!NOEL)return;const f=[],b=[],g=[],q=t+.4,n=Math.round(t/1.5);enneige(bord,.55);
 for(let i=0;i<n;i++){const u=-q+i*2*q/n,v=u+2*q/n;b.push(...ligne([u,1.02,-q],[v,1.02,-q],.24,.42,f).slice(1));for(const s of[-1,1])if(max(abs(u),abs(v))>0&&(u>=2||v<=-2))b.push(...ligne([s*q,1.02,u],[s*q,1.02,v],.24,.42,f).slice(1));if(u>=2||v<=-2)b.push(...ligne([u,1.02,q],[v,1.02,q],.24,.42,f).slice(1))}
 b.push(...ligne([-2.2,3.3,q+.12],[2.2,3.3,q+.12],-.35,.3,f));const[cx,cz]=POSC(),[dx,dz]=POSD();
 g.push(f,couronneN(0,2.9,q+.14,.8),sapinN(-6.6,q+7,1.1),sapinN(7,q+1.6,.85),canne(-2.7,q+.6,1.05),canne(2.7,q+.6,1.05,PI),bonhommeN(1.7,q+7.6,.95,-.4),[[-5.6,6.4,'#e2263a','#ffd23b',.9],[-6.1,8,'#2f8fd0','#fff',.7],[6.2,2,'#4fae5a','#ffd23b',.75],[2.6,7,'#7d4bc4','#ffd23b',.7]].map(([x,z,c,r,s])=>cadeauN(x,q+z,c,r,s)));
 for(const z of[2.6,5.4,8.2])g.push(canne(-2.5,q+z+.4,.7),canne(2.4,q+z+.4,.7,PI));
 for(let i=0;i<10;i++){const a=i*2.4;g.push(p(ico,'#fff',cos(a)*(t+2.2+i%3),.02,sin(a)*(t+2.2+i%3),3,.4,2.2))}
 const G=new T.Group();G.position.set(0,0,0);const m=new T.Mesh(mg(g),mat);m.castShadow=m.receiveShadow=true;G.add(m);ampoules(b,G);bord.add(G)}
/* le Père Noël passe en traîneau et lâche des cadeaux */
const PN={t:25,on:0,x:0,z:0,s:1,g:[]};
function pereNoel(dt){if(!NOEL||MI.on||IL.on)return;PN.t-=dt;if(!PN.on&&PN.t<=0){PN.on=1;PN.s=random()<.5?1:-1;PN.x=J.x-PN.s*20;PN.z=J.z-3-random()*3;PN.l=3;for(let i=0;i<9;i++)bip(2100+(i%2)*420,.09,'sine',.035,i*.17)}
 if(PN.on){PN.x+=PN.s*dt*7.5;if(PN.l>0&&(PN.x-J.x)*PN.s>4-PN.l*3){PN.l--;const lim=dom?TAILLE[DO.lvl]-1:10.5;PN.g.push({x:max(-lim,min(lim,PN.x+random()-.5)),z:max(dom?-lim:-33,min(dom?gt()+6:3.2,J.z+(random()-.5)*6)),y:6,v:0,k:random()<.5?'cadN':'cadN2',t:0});if(!dom&&PLANQ[Zc]){const q=PN.g.at(-1);if(!libreQ(q.x,q.z,.5)||q.z>3.4){q.x=J.x;q.z=J.z}}}if((PN.x-J.x)*PN.s>24){PN.on=0;PN.t=110+random()*70}}
 for(let i=PN.g.length;i--;){const q=PN.g[i];q.t+=dt;if(q.y>.02){q.v-=9*dt;q.y+=q.v*dt;if(q.y<=.02){q.y=.02;q.v=abs(q.v)>2?abs(q.v)*.35:0;if(q.v)q.y=.03;eclat('flocon',q.x,.2,q.z,5,2)}}if(q.t>1&&hypot(J.x-q.x,J.z-q.z)<1.2){PN.g.splice(i,1);const h=3+floor(random()*4),a=Math.round(max(20*(Z.co0||1),revenu()*15));DO.co+=h;J.arg+=a;fanfare();eclat('conf',q.x,.8,q.z,26,5);for(let j=0;j<5;j++)GR.push({k:'coeur',x:q.x,y:.8,z:q.z,vx:(random()-.5)*3,vy:4+random()*2,vz:(random()-.5)*3,t:1,r:0});flot('+'+h+' cœurs, +'+fmt(a),q.x,2.4,q.z)}else if(q.t>120)PN.g.splice(i,1)}}
function dessineFete(){if(!NOEL)return;const f=max(.22,nuit*1.15);HALM[0].opacity=f*(.62+.38*sin(t0*2.6));HALM[1].opacity=f*(.62-.38*sin(t0*2.6));if(MI.on||IL.on)return;
 if(PN.on){const y=6.2+sin(t0*2)*.35,r=PN.s>0?0:PI,b=sin(t0*2+1)*.08;put('traN',PN.x,y,PN.z,r,1,0,b);put('pnoel',PN.x+PN.s*.15,y,PN.z,r+PI/2);for(let i=0;i<2;i++)for(const s of[-1,1]){const a={e:'renne',x:PN.x+PN.s*(2.9+i*1.9),z:PN.z+s*.62,ry:PN.s*PI/2,vit:1,ph:t0*9+i+s,s:.9,gai:0,nez:0,et:'va',vol:y+.1+sin(t0*2+i)*.2};dessineBete(a)}if(random()<.5)GR.push({k:random()<.5?'flocon':'grain',x:PN.x-PN.s*2,y:y+.5,z:PN.z+(random()-.5),vx:-PN.s,vy:0,vz:0,t:1,r:0,g:1.5})}
 for(const q of PN.g)put(q.k,q.x,q.y,q.z,t0*(q.y>.1?4:.6),1+(q.y>.1?0:sin(t0*4)*.05))}
/* airs traditionnels joués en boîte à musique : Vive le vent (1857) et Douce nuit (1818) */
const AIRS=[[[4,1],[4,1],[4,2],[4,1],[4,1],[4,2],[4,1],[7,1],[0,1.5],[2,.5],[4,4],[5,1],[5,1],[5,1.5],[5,.5],[5,1],[4,1],[4,1],[4,.5],[4,.5],[4,1],[2,1],[2,1],[4,1],[2,2],[7,2]],[[7,1.5],[9,.5],[7,1],[4,3],[7,1.5],[9,.5],[7,1],[4,3],[14,2],[14,1],[11,3],[12,2],[12,1],[7,3]]];
let airT=6,airQ=[];function airNoel(dt){if((airT-=dt)>0)return;if(!airQ.length){const i=random()<.6?0:1;airQ=AIRS[i].map(q=>[...q,i?.46:.3]);airT=.1;return}const[n,d,u]=airQ.shift(),f=523.25*2**(n/12);note(f,1.6,.026);note(f*2,.9,.009,'triangle');if(d>1)note(f/2,1.8,.012);airT=airQ.length?d*u:14+random()*16}
/* cadeau du jour, un par date, jusqu'au 6 janvier */
const CADN=['traineau','sucres','boule','perenoel','epice','train'],jourJ=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},cadDispo=()=>NOEL&&F.vendu&&DO.cj!=jourJ();



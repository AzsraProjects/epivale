/* ========== SCULPTURE : petits cubes placés à la main ========== */
// cub(taille,[[couleur,x0,y0,z0,x1,y1,z1,arrondi]]) ; arrondi 'p' = peinture sur les cubes déjà posés
const cub=(v,l,x=0,y=0,z=0)=>l.filter(Boolean).map(([c,a,b,d,e,f,g,r])=>({...p(box,c,(a+e+1)/2*v+x,(b+f+1)/2*v+y,(d+g+1)/2*v+z,(e-a+1)*v-.008,(f-b+1)*v-.008,(g-d+1)*v-.008),fv:v,ar:r=='p'?0:r||0,pt:r=='p'?1:0}));
const rbx=(c,x,y,z,a,b=a,d=a,r=1.5)=>({...p(box,c,x,y,z,a,b,d),ar:r}),pnt=(...a)=>({...p(box,...a),pt:1});
const melA=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString(),fonc=(c,k=.2)=>melA(c,'#3b2140',k),omb=(c,k=.3)=>melA(c,'#14707a',k),sol0=(c,k=.3)=>melA(c,'#f6ff5e',k),clar=(c,k=.2)=>melA(c,'#fff3d8',k),lumi0=c=>{const q=linC(c);return q[0]*.3+q[1]*.6+q[2]*.1},BOISB='#8f5f42',CREM='#fff1da';
// deux yeux : 2 de large, h de haut, un reflet en haut à gauche ; x = bord intérieur
const yeuxC=(x,y,z,h=2,l=2,c='#2b2036')=>[[c,-x-l,y,z,-x-1,y+h-1,z,'p'],[c,x,y,z,x+l-1,y+h-1,z,'p'],['#ffffff',-x-l,y+h-1,z,-x-l,y+h-1,z,'p'],['#ffffff',x,y+h-1,z,x,y+h-1,z,'p']];
// plantation, fleurs
const fleurP=(c,x,y,z)=>[p(box,'#5f9e3f',x,y-.1,z,.07,.16,.07),p(box,c,x,y,z,.24,.08,.08),p(box,c,x,y,z,.08,.08,.24),p(box,'#ffd25a',x,y+.05,z,.08,.08,.08)];
const jardi=(x,y,z,w,cs=['#ff8f7a','#ffd25a','#ff9ac0'])=>[p(box,'#a9714a',x,y,z,w,.22,.28),pnt('#c48a5c',x,y+.08,z,w,.08,.4),p(box,'#6fae48',x,y+.14,z,w-.12,.12,.2),[...Array(max(2,Math.round(w/.3)))].map((_,i,a)=>p(box,cs[i%cs.length],x-w/2+.16+i*(w-.32)/(a.length-1),y+.26,z+(i%2?.05:-.03),.17,.15,.17))];
const touf=(c,x,z,s=1)=>[[0,.4,0],[.13,.27,.06],[-.13,.31,-.05]].map(([a,h,b])=>({...p(box,c,x+a*s,h*s/2,z+b*s,.1,h*s,.1),fv:.1}));
// auvent à rayures, penché vers l'avant
const auvent=(x,y,z,w,a='#fff6e6',b='#e8594e',n=Math.round(w/.42))=>[...Array(n)].map((_,i)=>{const X=x-w/2+(i+.5)*w/n,c=i%2?a:b;return[p(box,c,X,y,z+.12,w/n,.12,.3),p(box,c,X,y-.1,z+.38,w/n,.12,.3),p(box,fonc(c,.08),X,y-.24,z+.52,w/n,.2,.1)]});
// fenêtre profonde : vitre et croisillon dans le même plan, cadre qui dépasse
const vitrine=(x,y,z,w,h,c='#ffe6a0',k=CREM,n=1)=>[p(box,c,x,y,z,w,h,.1),[...Array(n)].map((_,i)=>p(box,k,x-w/2+(i+1)*w/(n+1),y,z,.09,h,.1)),p(box,k,x,y,z,w,.09,.1),[-1,1].map(s=>[p(box,k,x+s*(w/2+.07),y,z+.06,.14,h+.28,.24),p(box,k,x,y+s*(h/2+.07),z+.06,w+.28,.14,.24)]),p(box,fonc(k,.12),x,y-h/2-.18,z+.1,w+.42,.1,.34)];
const BL='#f7b911',BL2='#ffd84a';
reg('ble',mg([p(box,'#cf9a2c',-.2,.08,0,.28,.13,.27),p(box,'#e9ab34',.02,.08,0,.2,.13,.34),p(box,'#ffd05a',.23,.08,0,.27,.13,.4),p(box,'#c4532d',-.08,.08,0,.07,.16,.36)],{v:.07}),1100);
const MOD={oeuf:[['#fff4e4',-3,1,-3,2,3,2,-1],['#fff4e4',-2,0,-2,1,0,1],['#fff4e4',-2,4,-2,1,4,1],['#fff4e4',-2,5,-2,1,5,1],['#f3dcc0',1,1,2,1,1,2,'p'],['#f3dcc0',-2,3,2,-2,3,2,'p'],['#f3dcc0',2,2,-1,2,2,-1,'p']],tarte:[['#c4803c',-4,0,-4,3,0,3,-2],['#e6a955',-5,1,-5,4,2,4,-2.5],['#d8443e',-4,2,-4,3,2,3,'p'],['#efbd74',-3,3,-5,2,3,-5],['#efbd74',-3,3,4,2,3,4],['#efbd74',-5,3,-3,-5,3,2],['#efbd74',4,3,-3,4,3,2],['#ff8272',-3,2,-2,-2,2,-1,'p'],['#ff8272',1,2,1,2,2,2,'p'],['#ff8272',1,2,-3,2,2,-2,'p'],['#ff8272',-3,2,1,-2,2,2,'p'],['#fff1da',-1,3,-1,0,3,0]],lait:[['#fbfdff',-3,0,-3,2,5,2,-1],['#fbfdff',-2,6,-2,1,7,1],['#4a96e0',-2,8,-2,1,8,1],['#4a96e0',-3,1,-3,2,3,2,'p'],['#ffffff',-1,2,2,0,2,2,'p']]};
reg('oeuf',mg(cub(.05,MOD.oeuf)),600);
reg('tarte',mg(cub(.055,MOD.tarte)),400);
reg('lait',mg(cub(.05,MOD.lait)),400);
reg('gateau',mg(cub(.055,[['#f9a9c2',-5,0,-5,4,4,4,-2.5],['#9a5f45',-5,1,-5,4,1,4,'p'],['#fff6e6',-5,4,-5,4,4,4,'p'],['#fff6e6',-4,3,4,-3,3,4,'p'],['#fff6e6',0,3,4,1,3,4,'p'],['#fff6e6',4,3,-3,4,3,-2,'p'],['#fff6e6',4,3,1,4,3,2,'p'],['#fff6e6',-5,3,-1,-5,3,0,'p'],['#e8485a',-1,5,-1,0,6,0],['#ffd6e2',-4,5,-1,-3,5,0],['#ffd6e2',2,5,-1,3,5,0],['#ffd6e2',-1,5,2,0,5,3],['#ffd6e2',-1,5,-4,0,5,-3]])),300);
reg('cash',mg(cub(.055,[['#2aa84c',-5,0,-3,4,1,2],['#1d833a',-5,0,-3,4,0,2,'p'],['#e3cd86',-1,0,-3,0,1,2,'p'],['#7fd98a',2,1,-1,2,1,0,'p'],['#7fd98a',-4,1,-1,-4,1,0,'p']]),{ch:4}),500);
reg('grain',mg([p(ico,BL2,0,0,0,.17,.07,.11)]),220,false);
reg('conf',mg([p(box,'#ff6b57',0,0,0,.16,.03,.1)]),90,false);
reg('fleche',mg([p(cone,'#12d3c2',0,.45,0,1,.9,1,PI),p(cyl,'#12d3c2',0,1.2,0,.46,.7,.46)]),1,false);
reg('guide',mg([p(cone,'#fffbe6',0,0,.45,.7,.7,.16,PI/2),p(box,'#fffbe6',0,0,-.1,.28,.1,.5)]),1,false);
reg('chev',bx7([['#8a8298',-1,0,1,0,0,1],['#8a8298',-2,0,0,-2,0,0],['#8a8298',1,0,0,1,0,0],['#8a8298',-3,0,-1,-3,0,-1],['#8a8298',2,0,-1,2,0,-1]],-.5),260,false);
reg('fum',mg([p(ico,'#fff8ee',0,0,0,.42)]),80,false);
const coeurG=(()=>{const s=new T.Shape();s.moveTo(0,-.24);s.bezierCurveTo(-.12,-.13,-.27,-.03,-.27,.1);s.bezierCurveTo(-.27,.27,-.06,.28,0,.13);s.bezierCurveTo(.06,.28,.27,.27,.27,.1);s.bezierCurveTo(.27,-.03,.12,-.13,0,-.24);const g=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2,curveSegments:7});g.translate(0,0,-.04);return g})();
reg('coeur',mg([p(coeurG,'#ff4d68'),p(sph,'#ffc2cc',-.13,.13,.07,.09,.07,.04,0,0,.6)]),110,false);
const HT={ble:.155,oeuf:.27,tarte:.2,lait:.42,gateau:.34,cash:.1};

/* ---- personnages ---- */
const PV={corps:[0,0,0],tete:[0,1.02,0],jg:[-.13,.48,0],jd:[.13,.48,0],bg:[-.4,.96,0],bd:[.4,.96,0]};
const CH={};
function perso(k,o,n){const P=persoV(o);
 CH[k]=P;reg(k+'C',P.corps,n);reg(k+'T',P.tete,n);reg(k+'J',P.jambe,n*2);reg(k+'B',P.bras,n*2)}
perso('heros',{haut:'#fff1d6',bas:'#2f9e7f',sal:1,chev:'#8a3f1d',queue:1,chapeau:'#f3cf73',ruban:'#e2483d'},1);
perso('moiss',{haut:'#f5e3b5',bas:'#3b6fc9',sal:1,chev:'#3c2415',casq:'#3b6fc9',peau:'#c98a5c'},8);
perso('porteur',{haut:'#e2583d',bas:'#54382a',chev:'#e0a045',casq:'#e2583d',tablier:'#fff1d6'},8);
perso('cariste',{haut:'#ff8f2e',bas:'#2f4a6b',sal:1,chev:'#5b2f1c',casq:'#ffd84a',peau:'#dba078'},1);
perso('compta',{haut:'#6b4bb3',bas:'#30264d',chev:'#d9d4cc',chignon:1,peau:'#e5a87b'},1);
perso('cl0',{haut:'#ef8a2f',bas:'#345c7d',chev:'#2c1b16',chignon:1,peau:'#8f5a3a'},14);
perso('cl1',{haut:'#3fa7c9',bas:'#8a5a34',chev:'#c9642b'},14);
perso('cl2',{haut:'#f0c23b',bas:'#b0406a',chev:'#5b2f1c',queue:1},14);
perso('cl3',{haut:'#7cb342',bas:'#4a3f6b',chev:'#ece2cf',peau:'#dba078'},14);
perso('gaston',{haut:'#e2783d',bas:'#3f6f8f',chev:'#d8d2c8',tablier:'#4a5a66'},1);
perso('vip',{haut:'#26222e',bas:'#26222e',chev:'#6b4a2a',hdf:1,tablier:'#ffffff'},4);
const R=new T.Matrix4();
function part(k,pv,rx,rz=0){E.set(rx,0,rz,'YXZ');M2.compose(V.set(...PV[pv]),Q.setFromEuler(E),W.set(1,1,1)).premultiply(R);const m=I[k];if(m.count<m.cap)M2.toArray(m.instanceMatrix.array,m.count++*16)}
// a : personnage {x,z,ry,ph,vit}, bras : 'libre' | 'porte' | 'coupe' | 'pousse'
/* traces de pas dans la neige : elles s'effacent en une vingtaine de secondes */
/* traces dans la neige : une empreinte douce (ovales flous peints une fois), éclairée comme la neige, au lieu de cubes posés au sol */
function regTrace(k,w,l,ov,n){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');for(const[cx,cy,rx,ry]of ov){x.save();x.translate(cx,cy);x.scale(rx/ry,1);const g=x.createRadialGradient(0,0,0,0,0,ry);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-ry,-ry,ry*2,ry*2);x.restore()}
 const geo=new T.PlaneGeometry(w,l).rotateX(-PI/2),m=new T.InstancedMesh(geo,new T.MeshLambertMaterial({color:'#7d93b8',map:new T.CanvasTexture(c),transparent:true,opacity:.5,depthWrite:false}),n);m.count=0;m.cap=n;m.receiveShadow=true;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(m);I[k]=m}
regTrace('pas',.24,.52,[[32,30,17,22],[32,84,21,34]],420);regTrace('patte',.17,.19,[[32,64,26,48]],260);
const TRA={pas:[],patte:[]},enNeige=(x,z)=>{if(MI.on||IL.on||!(NOEL||Zc==2&&!dom))return false;if(dom)return!DO.it.some(o=>{const[w,d]=dims(o);return abs(o.x-x)<w/2+.05&&abs(o.z-z)<d/2+.05});if(PLANQ[Zc])return!(abs(x)<8.65&&z>-5.35&&z<5.4)&&!auChamp(x,z)&&!dansLac(PLANQ[Zc],x,z,.2)&&(z>5.4||surSol(PLANQ[Zc],x,z,1));return(abs(x)<12.6||z>5.4)&&!(abs(x)<8.65&&z>-5.35&&z<5.4)&&!(abs(x)>1.25&&abs(x)<12.6&&z<-6&&z>-20.65)};
function trace(k,a,l,n){if(a.vit<.3||a.y>.3||a.vol)return;const q=floor(a.ph/PI);if(q===a.tp)return;const d=a.tp!==undefined;a.tp=q;if(!d||!enNeige(a.x,a.z))return;const e=q%2?1:-1,t=TRA[k];t.push([a.x+cos(a.ry)*l*e,a.z-sin(a.ry)*l*e,a.ry,t0]);if(t.length>n)t.shift()}
function traces(){for(const k in TRA){const t=TRA[k];while(t.length&&t0-t[0][3]>22)t.shift();for(const[x,z,r,n]of t){const v=(t0-n)/22;put(k,x,.082,z,r,v>.6?1-(v-.6)/.4*.85:1)}}}
function dessine(k,a,bras){trace('pas',a,.17,420);if(MVPok&&horsVue(a.x,a.y||0,a.z))return;const s=a.vit>.3?sin(a.ph)*.8:0,y=a.vit>.3?abs(cos(a.ph))*.07:0;
 E.set(a.vit>.3?.07:0,a.ry,0,'YXZ');R.compose(V.set(a.x,(a.y||0)+y+.02,a.z),Q.setFromEuler(E),W.set(1.12,1.12,1.12));
 part((NOEL&&k=='heros'&&!DO.moi?'herosN':k)+'C','corps',0);{const q=a.vit>.3?-.05:sin(t0*2+a.x)*.03;part((NOEL&&k=='heros'&&!DO.moi?'herosN':k)+'T','tete',q);if(NOEL&&k!='vip'&&!(k=='heros'&&DO.moi))part('bonnet','tete',q)}
 if(bras=='assis'){part(k+'J','jg',-1.4);part(k+'J','jd',-1.4)}else{part(k+'J','jg',s);part(k+'J','jd',-s)}
 const c=bras=='porte'||bras=='pousse'||bras=='assis'?-1.15:null;
 part(k+'B','bg',c??-s*.8,-.12);part(k+'B','bd',bras=='coupe'?-1.2:c??s*.8,bras=='coupe'?sin(a.sw*PI)*1.6-.5:.12);
}
/* outils */
reg('outil0',mg([p(cyl,'#8a5a34',0,-.42,.12,.07,.3,.07,PI/2),p(tor,'#cfd8dc',0,-.42,.62,.62,.62,.9,PI/2,0,-.6)]),9);
reg('outil1',mg([p(cyl,'#8a5a34',0,-.42,.55,.07,1.3,.07,PI/2),p(tor,'#dfe7ea',-.32,-.42,1.15,1.1,1.1,1,PI/2,0,.4)]),1);
reg('outil2',mg([p(rbox,'#e2483d',0,.34,1.2,.95,.34,.8),p(cyl,'#e8ecef',0,.22,1.68,.42,1.5,.42,0,0,PI/2),[-1,1].map(s=>[p(cyl,'#2d2a2a',s*.55,.2,1,.42,.14,.42,0,0,PI/2),p(cyl,'#4a4a4a',s*.27,.68,.62,.06,1.05,.06,-.95)]),p(cyl,'#4a4a4a',0,.98,.22,.06,.62,.06,0,0,PI/2),p(cyl,'#ffc52e',0,.58,1.2,.3,.16,.3)]),1);
reg('outil3',mg([p(rbox,'#1f9e63',0,.75,-.1,1.35,.6,2),p(rbox,'#1f9e63',0,1.05,.75,1.1,.5,.7),p(box,'#26222e',0,1.1,-.45,.75,.15,.7),p(box,'#26222e',0,1.4,-.85,.75,.6,.12),[-1,1].map(s=>[p(cyl,'#2d2a2a',s*.8,.55,-.6,1.1,.34,1.1,0,0,PI/2),p(cyl,'#ffc52e',s*.9,.55,-.6,.55,.2,.55,0,0,PI/2),p(cyl,'#2d2a2a',s*.7,.36,.75,.72,.26,.72,0,0,PI/2),p(cyl,'#ffc52e',s*.76,.36,.75,.36,.2,.36,0,0,PI/2)]),p(box,'#ffc52e',0,.5,1.55,4.2,.24,.3),p(cyl,'#e2483d',0,.45,1.95,.6,4.2,.6,0,0,PI/2),p(cyl,'#555',.4,1.6,.8,.12,.7,.12),p(tor,'#26222e',0,1.42,.2,.45,.45,.6,-.6)]),1);


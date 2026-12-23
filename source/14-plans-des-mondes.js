/* ========== PLANS DES MONDES ==========
   La plaine (monde 0) garde son plan d'origine. Les autres sont décrits ici :
   sol    : zones où l'on marche [x0,z0,x1,z1,genre] ; genre : s sable, b ponton ; coordonnées par pas de 0,5
   ferme  : zones interdites tant que l'obstacle n'est pas dégagé (numéros dans sol)
   champs : [x0,z0,x1,z1] ; bat : bâtiment [x,z,angle] ; bacs : décalages le long de la façade ; tap : trajets des tapis */
const COUR=[-12,-6,12,4,'s'],PAUSE=[[-10,4,-8,6,'s'],[-14.5,5.5,-8,12.5,'s']];
const PLANQ=[null,
 {sol:[COUR,...PAUSE,[-11.5,-18,2,-6,'s'],[2,-18,5,-6,'s'],[5,-13.5,16,-6,'s'],[2,-30,17.5,-17.5,'s'],[-21,-9.5,-12,4,'s'],[1,-26,2.5,-21.5,'s'],[-18.5,-36.5,1.5,-19.5,'s']],ferme:[8,9],
  champs:[[-11.4,-17.7,1.6,-7.8],[5.6,-29.6,17,-18]],
  bat:{poules:[10.5,-15,0],four:[-16,-11,0],vaches:[-3.5,-38,0],patis:[-13,-38,0]},
  bacs:{po_b:2,po_o:-2,fo_b:-2.5,fo_o:-.6,fo_t:2.2,va_b:-2,va_o:-.1,va_l:2,pa_b:-3.3,pa_o:-1.4,pa_l:.5,pa_g:2.8},
  pads:{tapOeuf:[6.4,-9],engrais:[6.4,-9],tapTarte:[-13.2,-3.6],tapLait:[.1,-32],tapGateau:[-8.3,-32.6],arbre:[4.6,-23.8],statue:[-7,-28],region:[-4.2,-25.4]},
  obst:[1.8,-23.8,PI/2],statue:[-7,-28],plante:[-5,-11],
  tap:{tapOeuf:[[8.5,-10.9],[6.55,-10.9]],tapTarte:[[-13.8,-6.9],[-13.8,-5.5],[-2.15,-5.5]],tapLait:[[-1.5,-33.9],[-1.5,-24.8],[3.65,-24.8]],tapGateau:[[-10.2,-33.9],[-10.2,-22.9],[2.4,-22.9],[2.4,-7.1],[-.75,-7.1]]},
  pres:[[19.6,25.4,-13,-4],[-28.5,-23,-9,2]],lampes:[[8.9,5.6],[-8.2,5.8],[5.2,-7],[1.7,-18.6],[2,-27]],noel:[[-19.6,2.6,1],[15.2,-7.2,.9],[-17.4,-21,1.2],[16.2,-31.4,1],[13.4,8.6,.9]]},
 {sol:[COUR,...PAUSE,[-13,-27,13,-6,'s'],[13,-22,19,-10.5,'s'],[-19,-17,-13,-5.5,'s'],[-2,-28.5,2,-27,'s'],[-12,-40,12,-28.5,'s']],ferme:[6,7],pas:.98,pz:.95,lac:[0,-15.6,6.9,5.6],
  champs:[[-10.9,-26.6,-2.3,-7.6],[2.3,-26.6,10.7,-7.6]],
  bat:{poules:[20.5,-16,-PI/2],four:[-20.5,-11,PI/2],vaches:[6.5,-41.5,0],patis:[-6.5,-41.5,0]},
  bacs:{po_b:-2,po_o:2,fo_b:2.5,fo_o:.6,fo_t:-2.2,va_b:2,va_o:.1,va_l:-2,pa_b:-3.3,pa_o:-1.4,pa_l:.5,pa_g:2.8},
  pads:{tapOeuf:[14.6,-12.2],engrais:[14.6,-12.2],tapTarte:[-14.2,-7.2],tapLait:[2.5,-35.4],tapGateau:[-2.4,-36],arbre:[0,-25.4],statue:[0,-32.6],region:[0,-30.2]},
  obst:[0,-27.6,.08],statue:[0,-34.4],plante:[-8.5,-10],
  tap:{tapOeuf:[[16.4,-14],[11.6,-14],[11.6,-5.2],[6.55,-5.2]],tapTarte:[[-16.4,-8.8],[-11.6,-8.8],[-11.6,-5],[-2.15,-5]],tapLait:[[4.5,-37.4],[4.5,-29.4],[.75,-29.4],[.75,-4.9],[3.65,-4.9]],tapGateau:[[-3.7,-37.4],[-3.7,-29.4],[-.75,-29.4]]},
  pres:[[14.4,20.6,-8,1.6],[-21,-14.6,-3.6,3]],lampes:[[8.9,5.6],[-8.2,5.8],[3,-6.6],[-2.5,-27.4],[2.5,-27.4]],noel:[[-12.2,-38.9,1.2],[12.4,-27.9,1.1],[-18.6,-18.2,1],[18,-9,.9],[13.4,8.6,.9]]},
 {sol:[COUR,...PAUSE,[-2,-10.5,2,-6,'b'],[-13,-28.5,13,-10.5,'s'],[12,-3.5,16.5,0,'b'],[16.5,-7.5,28,4,'s'],[-16.5,-3,-12,.5,'b'],[-24.5,-7.5,-16.5,5,'s'],[13,-19.5,17,-16,'b'],[17,-25.5,25,-10.5,'s'],[-17,-19.5,-13,-16,'b'],[-27,-28.5,-17,-12,'s'],[-4,-38,4,-28.5,'s']],ferme:[9,10,11,12],mer:1,
  champs:[[-12.4,-28,-2.2,-20],[2.2,-28,12.4,-20],[-12.4,-15.6,-2.2,-11],[2.2,-15.6,12.4,-11]],
  bat:{poules:[22,-9,0],four:[-26,-1,PI/2],vaches:[26.5,-17.5,-PI/2],patis:[-22,-30,0]},
  bacs:{po_b:2,po_o:-2,fo_b:2.5,fo_o:.6,fo_t:-2.2,va_b:2,va_o:.1,va_l:-2,pa_b:-3.3,pa_o:-1.4,pa_l:.5,pa_g:2.8},
  pads:{tapOeuf:[18.3,-3],engrais:[18.3,-3],tapTarte:[-18.6,2.8],tapLait:[19.6,-21.8],tapGateau:[-18.6,-22.6],arbre:[10.9,-17.8],statue:[0,-33],region:[0,-30.4]},
  obst:[15,-17.8,PI/2],obst2:[-15,-17.8,PI/2],statue:[0,-35],plante:[-6,-13],
  tap:{tapOeuf:[[20,-4.9],[20,-1.6],[6.55,-1.6]],tapTarte:[[-21.9,1.2],[-17.4,1.2],[-17.4,-2.4],[-2.15,-2.4]],tapLait:[[22.4,-19.5],[18,-19.5],[18,-18.4],[.75,-18.4],[.75,-4.9],[3.65,-4.9]],tapGateau:[[-19.2,-25.9],[-19.2,-18.4],[-.75,-18.4]]},
  pres:[[13.8,20,13.6,20],[-24,-17,9.5,16]],lampes:[[8.9,5.6],[-8.2,5.8],[2.5,-6.6],[12.6,-3.9],[-12.6,-3.4]],noel:[[26.8,2.6,1],[-23.2,-6.4,.9],[-26,-13,1],[23.8,-11.6,.9],[-15.6,6.4,1.1]],
  palmes:[[-11,-27.8,1.1],[11.5,-27.6,1.2],[27.2,-6.6,1],[-17.4,4.2,.9],[24.2,-24.8,1.1],[-26.2,-12.8,1],[3.3,-37.4,1],[-3.4,-37,.8],[-18,17.5,1.2],[-26,8,1.1],[22,12.6,1.2],[24,18,1],[-22,20,1.3]]},
 {sol:[COUR,...PAUSE,[-2,-10,2,-6,'s'],[-4,-24,4,-10,'s'],[-10.5,-10,-6.5,-6,'s'],[-20.5,-21,-5,-10,'s'],[-5,-17,-4,-13,'s'],[6.5,-10,10.5,-6,'s'],[5,-27,22,-10,'s'],[4,-17,5,-13,'s'],[-2,-30,2,-24,'s'],[-14,-43.5,14,-30,'s']],ferme:[11,12],roche:1,pas:1,
  champs:[[-14.4,-20.7,-5.3,-11.8],[5.4,-20.4,21.6,-10.6]],
  bat:{poules:[15,-28.5,0],four:[-22,-15.5,PI/2],vaches:[15.5,-36.5,-PI/2],patis:[-6,-45,0]},
  bacs:{po_b:2,po_o:-2,fo_b:2.5,fo_o:.6,fo_t:-2.2,va_b:-2,va_o:-.1,va_l:2,pa_b:-3.3,pa_o:-1.4,pa_l:.5,pa_g:2.8},
  pads:{tapOeuf:[10.8,-23],engrais:[10.8,-23],tapTarte:[-15.6,-12],tapLait:[9,-32.6],tapGateau:[-.8,-39.4],arbre:[0,-22.6],statue:[4,-38],region:[-5.5,-33.2]},
  obst:[0,-25.2,.05],statue:[4,-39.6],plante:[-9,-14],
  tap:{tapOeuf:[[13,-24.4],[13,-21.4],[8.5,-21.4],[8.5,-4.9],[6.55,-4.9]],tapTarte:[[-17.9,-13.3],[-16.7,-13.3],[-16.7,-10.9],[-8.5,-10.9],[-8.5,-4.9],[-2.15,-4.9]],tapLait:[[11.4,-34.5],[.75,-34.5],[.75,-4.9],[3.65,-4.9]],tapGateau:[[-3.2,-40.9],[-3.2,-35.4],[-.75,-35.4]]},
  pres:[[14.6,20.8,-7.6,1.8],[-21,-14.8,-6.6,2]],lampes:[[8.9,5.6],[-8.2,5.8],[3.4,-10.6],[-3.4,-23.4],[2.6,-30.6]],noel:[[-12.9,-42.4,1.2],[12.6,-31,1],[20.8,-26,1.1],[-19.6,-20.2,1],[13.4,8.6,.9]]}];
// façades : bacs à 3,6 m, on s'arrête à 4,4 m ; bouts de tapis communs jusqu'au comptoir
const QUI={po_b:'poules',po_o:'poules',fo_b:'four',fo_o:'four',fo_t:'four',va_b:'vaches',va_o:'vaches',va_l:'vaches',pa_b:'patis',pa_o:'patis',pa_l:'patis',pa_g:'patis'},BOUT={tapOeuf:[[6.55,4.7]],tapTarte:[[-2.15,4.7]],tapLait:[[3.65,4.7]],tapGateau:[[-.75,4.7]]};
const faca=([x,z,r],lx,lz)=>[x+lx*cos(r)+lz*sin(r),z-lx*sin(r)+lz*cos(r)];
for(const P of PLANQ)if(P)for(const[k,u]of[['poules','upPoules'],['four','upFour'],['vaches','upVaches'],['patis','upPatis']]){P.pads[k]=P.pads[k]||faca(P.bat[k],0,3.6);P.pads[u]=P.pads[u]||faca(P.bat[k],0,6.6)}
const dansR=(q,x,z)=>x>=q[0]&&x<=q[2]&&z>=q[1]&&z<=q[3],dansLac=(P,x,z,m=0)=>P.lac&&((x-P.lac[0])/(P.lac[2]+m))**2+((z-P.lac[1])/(P.lac[3]+m))**2<1;
const surSol=(P,x,z,tout)=>P.sol.some((q,i)=>(tout||L.arbre||!P.ferme.includes(i))&&dansR(q,x,z));
const pres=(P,x,z,m)=>[[0,0],[m,0],[-m,0],[0,m],[0,-m],[m*.7,m*.7],[-m*.7,m*.7],[m*.7,-m*.7],[-m*.7,-m*.7]].some(([a,b])=>surSol(P,x+a,z+b,1));
const libreQ=(x,z,m=.32)=>{const P=PLANQ[Zc];if(L.statue&&hypot(x-P.statue[0],z-P.statue[1])<1.35+m)return false;return surSol(P,x-m,z-m)&&surSol(P,x+m,z-m)&&surSol(P,x-m,z+m)&&surSol(P,x+m,z+m)};
const auChamp=(x,z)=>{const P=PLANQ[Zc];return P?P.champs.some(q=>dansR(q,x,z))&&!dansLac(P,x,z,.3):z<-6&&z>-20.4};
/* recherche de chemin : une carte de distances par destination, gardée en mémoire */
const NX=122,NZ=126,NOX=-30.5,NOZ=-48;let navK='',navL=null,navC=new Map();
const nl=(i,j)=>i>=0&&j>=0&&i<NX&&j<NZ&&navL[j*NX+i];
function carte(){const k=[Zc,L.arbre,L.statue].join();if(k==navK)return;navK=k;navC.clear();const P=PLANQ[Zc];navL=new Uint8Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=NOX+i*.5,z=NOZ+j*.5;navL[j*NX+i]=libreQ(x,z,.3)&&!dansLac(P,x,z,.2)?1:0}}
function casier(x,z){const i=Math.round((x-NOX)*2),j=Math.round((z-NOZ)*2);if(nl(i,j))return j*NX+i;for(let r=1;r<9;r++){let b=-1,d=1e9;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)if(max(abs(a),abs(c))==r&&nl(i+a,j+c)){const e=hypot(NOX+(i+a)*.5-x,NOZ+(j+c)*.5-z);if(e<d){d=e;b=(j+c)*NX+i+a}}if(b>=0)return b}return-1}
function champD(c){let d=navC.get(c);if(d)return d;if(navC.size>400)navC.clear();d=new Int16Array(NX*NZ).fill(-1);const q=new Int32Array(NX*NZ);let a=0,b=0;q[b++]=c;d[c]=0;while(a<b){const n=q[a++],i=n%NX,j=(n-i)/NX,v=d[n]+1;if(nl(i+1,j)&&d[n+1]<0){d[n+1]=v;q[b++]=n+1}if(nl(i-1,j)&&d[n-1]<0){d[n-1]=v;q[b++]=n-1}if(nl(i,j+1)&&d[n+NX]<0){d[n+NX]=v;q[b++]=n+NX}if(nl(i,j-1)&&d[n-NX]<0){d[n-NX]=v;q[b++]=n-NX}}navC.set(c,d);return d}
const vue=(x,z,X,Z)=>{const l=hypot(X-x,Z-z),n=ceil(l/.3);for(let k=1;k<n;k++){const i=Math.round((x+(X-x)*k/n-NOX)*2),j=Math.round((z+(Z-z)*k/n-NOZ)*2);if(!nl(i,j))return false}return true};
// prochain point où aller pour rejoindre (x,z)
function vers(ex,ez,x,z){carte();if(hypot(x-ex,z-ez)<1||vue(ex,ez,x,z))return[x,z];const c=casier(x,z),s=casier(ex,ez);if(c<0||s<0)return[x,z];const d=champD(c);if(d[s]<0)return[x,z];let n=s,bon=s;for(let k=0;k<22&&d[n]>0;k++){let m=n,v=d[n];for(const o of[1,-1,NX,-NX,NX+1,NX-1,-NX+1,-NX-1]){const t=n+o,i=n%NX,j=(n-i)/NX;if(t<0||t>=NX*NZ||d[t]<0||d[t]>=v)continue;if(abs(o)!=1&&abs(o)!=NX){const a=(t%NX)-i,b=o>0?1:-1;if(!nl(i+a,j)||!nl(i,j+b))continue}v=d[t];m=t}if(m==n)break;n=m;const i=n%NX;if(vue(ex,ez,NOX+i*.5,NOZ+(n-i)/NX*.5))bon=n;else if(k>3)break}const i=bon%NX;return[NOX+i*.5,NOZ+(bon-i)/NX*.5]}
/* contour des zones, pour les clôtures et les rochers */
function contour(P){const T=(x,z)=>surSol(P,x,z,1),o=[],bt=Object.entries(P.bat).map(([k,[x,z,r]])=>{const w=(k=='vaches'||k=='patis'?4.3:3.8),d=1.7,s=abs(sin(r))>.5;return[x-(s?d:w),z-(s?w:d),x+(s?d:w),z+(s?w:d)]}),ok=(x,z)=>z<3.6&&!bt.some(q=>dansR(q,x,z));
 const suite=(f,g)=>{let a=null;for(let t=-48;t<=40;t+=.5){const y=t<40&&f(t+.25);if(y&&a===null)a=t;if(!y&&a!==null){if(t-a>=.5)g(a,t);a=null}}};
 for(let u=-46;u<=6;u+=.5)suite(t=>T(t,u-.25)!=T(t,u+.25)&&ok(t,u+(T(t,u-.25)?.6:-.6)),(a,b)=>o.push([a,u,b,u]));for(let u=-31;u<=31;u+=.5)suite(t=>T(u-.25,t)!=T(u+.25,t)&&ok(u+(T(u-.25,t)?.6:-.6),t),(a,b)=>o.push([u,a,u,b]));return o}
const hasard=g=>()=>{g=(g*16807)%2147483647;return g/2147483647};
// semis d'arbres autour des zones, jamais entre la caméra et une zone utile
function semisP(zi,n,ecart,vu){const P=PLANQ[zi],r=hasard(977+zi*131),o=[],Y=ZN[zi].yaw;for(let k=0;k<4000&&o.length<n;k++){const x=(r()-.5)*68,z=-52+r()*50,s=.9+r()*.45;if(pres(P,x,z,2.4)||[...P.pres].some(q=>x>q[0]-2.4&&x<q[1]+2.4&&z>q[2]-2.4&&z<q[3]+2.4)||Object.values(P.bat).some(([a,b])=>hypot(a-x,b-z)<6.2)||o.some(q=>hypot(q[0]-x,q[1]-z)<ecart))continue;let c=false;for(let t=1;t<=vu&&!c;t+=.6)c=surSol(P,x-sin(Y)*t,z-cos(Y)*t,1);if(!c)o.push([x,z,s])}return o}
/* ---- décor ---- */
const solT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),h=hasard(5);g.fillStyle='#f3f3f3';g.fillRect(0,0,256,256);for(let i=0;i<90;i++){const x=h()*256,y=h()*256,r=14+h()*34,v=i%2?255:222;for(const X of[-256,0,256])for(const Y of[-256,0,256]){const q=g.createRadialGradient(x+X,y+Y,0,x+X,y+Y,r);q.addColorStop(0,`rgba(${v},${v},${v},.5)`);q.addColorStop(1,`rgba(${v},${v},${v},0)`);g.fillStyle=q;g.fillRect(0,0,256,256)}}for(let i=0;i<520;i++){g.fillStyle=i%2?'#ffffffb0':'#c9c9c970';g.beginPath();g.ellipse(h()*256,h()*256,.7+h()*1.2,1.6+h()*2.6,h()*3,0,7);g.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(16,16);t.anisotropy=4;return t})(),hM=grain(new T.MeshLambertMaterial({color:'#8cc048',vertexColors:true})),ventA=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float hv=smoothstep(.9,4.,position.y)+step(position.y,.75)*position.y*.8;transformed.x+=sin(uL*1.5+position.x*.55+position.z*.4)*.05*hv;transformed.z+=cos(uL*1.15+position.x*.4)*.035*hv;}').replace('void main() {','uniform float uL;\nvoid main() {')},fM=(ventA.cl=2,grain(new T.MeshLambertMaterial({vertexColors:true}),ventA)),DEC=[];
const NAPPE=(()=>{const pre=new T.Mesh(new T.PlaneGeometry(140,140),hM);{const g=pre.geometry=pre.geometry.toNonIndexed(),n=g.attributes.position.count;g.setAttribute('vs',new T.BufferAttribute(new Float32Array(n).fill(.1),1));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3))}pre.rotation.x=-PI/2;pre.position.set(0,-.002,-8);pre.receiveShadow=true;sc.add(pre);return pre})();
const FETE=(()=>{if(window.__fete!==undefined)return window.__fete;const d=new Date(),m=d.getMonth()+1,j=d.getDate();return m==12||m==1&&j<=6?'noel':''})(),NOEL=FETE=='noel';
const mele=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
/* décor d'un monde décrit par un plan */
function decorPlan(zi,D,sable,ar,po,ln,c,FE,g){const P=PLANQ[zi],[bois,bois2]=D.bois,[brun,rail]=D.brun,mer=!!P.mer,sg=contour(P),r=hasard(41+zi);
 // sols
 if(mer){for(const q of P.sol)if(q[4]=='s'&&q[1]>-40)g.push(p(rbox,'#d8f7ee',(q[0]+q[2])/2,-.035,(q[1]+q[3])/2,q[2]-q[0]+1.7,.09,q[3]-q[1]+1.7));g.push(p(rbox,'#d8f7ee',-10,-.036,25,42.6,.09,43),p(rbox,'#d8f7ee',21,-.037,27.5,24,.09,33));g.push(p(rbox,sable,-10,-.022,25,41,.1,42),p(rbox,sable,21,-.023,27.5,22,.1,31))}
 P.sol.forEach((q,i)=>{const w=q[2]-q[0],d=q[3]-q[1],x=(q[0]+q[2])/2,z=(q[1]+q[3])/2;if(q[4]=='s'){const m=i<3?0:.3;g.push(p(rbox,sable,x,-.02+i*.0012,z,w+m*2,.1,d+m*2))}
  else{const lon=d>w,n=Math.round((lon?d:w)/.55);for(let k=0;k<n;k++){const t=-(lon?d:w)/2+(k+.5)*(lon?d:w)/n;g.push(p(box,k%2?'#c08a55':'#ad7845',lon?x:x+t,.04+k%2*.006,lon?z+t:z,lon?w-.3:.5,.09,lon?.5:d-.3))}
   for(const s of[-1,1])for(let k=0;k<=2;k++){const X=lon?x+s*(w/2-.1):x-w/2+k*w/2,Z=lon?z-d/2+k*d/2:z+s*(d/2-.1);c.push(p(cyl,'#8a5a34',X,.3,Z,.22,1.1,.22),p(sph,'#fff8e6',X,.88,Z,.26))}}});
 // plancher de la boutique
 for(let i=0;i<11;i++)g.push(p(box,i%2?bois:bois2,0,.055,-4.75+i*.92,17,.1,.9));
 g.push(p(rbox,sable,25,-.02,7.6,30,.1,3.4));if(!mer)for(let i=0;i<5;i++)g.push(p(rbox,sable,-5.8+i*2.9,-.02,15,1.9,.1,21));if(!mer)g.push(p(rbox,sable,0,-.03,23,40,.1,5));
 if(mer)g.push(p(rbox,'#2fc4c0',26.5,.025,7.9,31,.1,4.6),p(rbox,'#d8f7ee',26.5,.018,7.9,31.6,.1,5.2));
 if(mer){for(let i=0;i<6;i++)g.push(p(box,i%2?'#c08a55':'#ad7845',22,.07+i%2*.006,3+i*.4,2,.09,.38));for(const s of[-1,1])c.push(p(cyl,'#8a5a34',22+s*1.02,.3,5,.22,1.1,.22),p(sph,'#fff8e6',22+s*1.02,.88,5,.26))}
 // champs et sillons
 for(const q of P.champs){const w=q[2]-q[0],d=q[3]-q[1];g.push(p(rbox,D.terre,(q[0]+q[2])/2,.012,(q[1]+q[3])/2,w+.8,.1,d+.8));for(let z=q[1]+.6;z<q[3]-.2;z+=1.05)g.push(p(box,D.sil,(q[0]+q[2])/2,.058,z,w,.02,.42))}
 if(P.lac){const[x,z,a,b]=P.lac;g.push(p(cyl,NOEL||zi==2?'#ffffff':'#e7c583',x,.03,z,a*2+1.6,.1,b*2+1.6),p(cyl,'#a9dcf0',x,.052,z,a*2,.1,b*2),p(cyl,'#c4eaf7',x-.6,.058,z-.5,a*1.45,.1,b*1.4));for(let i=0;i<7;i++){const w=.5+r()*.8;c.push(rbx('#f4fcff',x+(r()-.5)*a*1.4,.1,z+(r()-.5)*b*1.4,w,.14,w*.8,-1.5))}
  c.push(p(cyl,'#2f6f96',x+3.6,.085,z+1.8,1.5,.06,1.5),p(rbox,'#8a5a34',x+4.9,.28,z+2.3,.6,.5,.6),p(cyl,'#8a5a34',x+4.4,.95,z+2.1,.05,1.7,.05,0,0,.7))}
 // bord : clôtures, rochers ou balises
 const seg=(a,b,x,z)=>{if(P.roche){const l=hypot(x-a,z-b),n=ceil(l/1.25),ho=b==z;for(let i=0;i<=n;i++){const X=a+(x-a)*i/n,Z=b+(z-b)*i/n,sud=ho&&surSol(P,X,Z-.4,1),h=sud?.7+r()*.35:1.2+r()*1.3,w=1.2+r()*.6;c.push(p(ico,i%3?'#4b3d6b':'#5a4a80',X+(r()-.5)*.3,h*.35,Z+(r()-.5)*.3,w,h,w*.95,r()*.4,r()*6));if(r()<.13)c.push(cr(['#5fe8dc','#ff8ae0','#a98bff'][floor(r()*3)],X,h*.8+.2,Z,.35,1.1,(r()-.5)*.8))}}else ln(a,b,x,z)};
 if(!mer)for(const q of sg)seg(...q);
 // enclos des animaux
 P.pres.forEach(([x,X,z,Z],i)=>{const a=(x+X)/2,b=(z+Z)/2,w=X-x+1.6,d=Z-z+1.6,k=[['','#dcb84e','#f4fafc','#e4cf92','#6f5c9c'],['','#b5855a','#dbe6ec','#d2b77e','#5b4b82']][i][zi];g.push(p(rbox,k,a,-.012,b,w,.1,d));if(!mer){const l=[x-.8,z-.8,X+.8,Z+.8];ln(l[0],l[1],l[2],l[1]);ln(l[0],l[3],l[2],l[3]);ln(l[0],l[1],l[0],l[3]);ln(l[2],l[1],l[2],l[3]);c.push(p(rbox,'#8a5a34',a,.25,z+.2,2.2,.4,.7),p(rbox,D.foin[0],a,.42,z+.2,2,.12,.5))}if(i)g.push(p(cyl,['','#7a4a30','#8fd0ea','#2fc4c0','#5fe8dc'][zi],a,.03,b+.6,3.6,.08,3.6))});
 for(const[x,z]of P.lampes)c.push(lamp(x,z));
 // semis
 if(mer)for(const q of P.palmes)ar(...q);else for(const q of semisP(zi,P.roche?34:30,3.2,5.2))ar(...q);
 for(const q of semisP(zi,mer?0:46,2,.6)){const x=q[0]+1.3,z=q[1]+.9;if(!pres(P,x,z,.7))FE.push(touf('#d8d8d8',x,z,1.1),touf('#c4c4c4',x+.4,z+.25,.8)),!NOEL&&zi<4&&zi!=2&&r()<.5&&[0,1,2].map(k=>c.push(fleurP(D.fl[k],x-.5+k*.3,.26,z+.3-(k%2)*.35)))}
 if(zi==1)for(const q of P.champs)for(const[x,z]of[[q[0]-.1,q[3]+.35],[q[2]+.1,q[3]+.35]])c.push([0,1,2,3].map(i=>p(rbox,i%2?'#cfc3a4':'#b9ab8b',x+(i%2-.5)*.5,.16+floor(i/2)*.26,z,.7,.28,.5)));
 for(const[x,z,a]of[[-16.8,14.5,.3],[17.5,11.2,.8]])if(!mer)c.push(p(rbox,D.foin[0],x,.45,z,1.3,.9,.95,0,a),p(box,D.foin[1],x,.46,z,.1,.93,.98,0,a));
 if(P.roche){for(const s of[-.55,.55])g.push(p(box,'#8f97a5',27,.09,7.6+s,30,.07,.1));for(let x=12.5;x<42;x+=.9)g.push(p(box,'#5a4032',x,.05,7.6,.3,.08,1.7))}
 P.seg=mer?P.sol.filter(q=>q[4]=='b').flatMap(q=>q[3]-q[1]>q[2]-q[0]?[[q[0]+.1,q[1],q[0]+.1,q[3]],[q[2]-.1,q[1],q[2]-.1,q[3]]]:[[q[0],q[1]+.1,q[2],q[1]+.1],[q[0],q[3]-.1,q[2],q[3]-.1]]):sg}
const uOX={value:new T.Vector3()},uOY={value:new T.Vector3()};let ombF0=null;function ombF(){if(!ombF0){ombF0=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});ombF0.onBeforeCompile=s=>{s.uniforms.uOX=uOX;s.uniforms.uOY=uOY;s.vertexShader='varying vec2 vOm;uniform vec3 uOX;uniform vec3 uOY;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec3 wo=(modelMatrix*vec4(transformed,1.)).xyz;vOm=vec2(dot(wo,uOX),dot(wo,uOY));}');s.fragmentShader='varying vec2 vOm;\n'+s.fragmentShader.replace('void main() {','void main() {\nvec2 qo=floor(vOm*3.6);if(fract(sin(dot(qo,vec2(12.98,78.23)))*43758.5)>.8)discard;')}}return ombF0}
function decor(zi){DVX=.12;const g0=decorB(zi);DVX=undefined;return g0}
function decorB(zi){const D=ZN[zi],{terre}=D,sable=NOEL?mele(D.sable,'#eaf1fa',[.8,.8,.75,.6,.5][zi]):D.sable,[bois,bois2]=D.bois,[brun,rail]=D.brun,FE=[];GP=new T.Group();
 const g=[],flp=[],PZ=PLANQ[zi];if(!PZ){
 g.push(p(rbox,sable,25,-.02,7.6,30,.1,3.4));
 g.push(p(rbox,terre,0,-.02,-13.3,25,.1,14.6));
 g.push(p(rbox,sable,0,.01,-14,2.5,.1,18));
 g.push(p(rbox,sable,0,-.015,-28.7,24.5,.1,13.6));
 g.push(p(rbox,sable,0,-.01,-1,24.5,.1,10.4));
 for(let i=0;i<5;i++)g.push(p(rbox,sable,-5.8+i*2.9,-.02,15,1.9,.1,21));
 g.push(p(rbox,sable,0,-.03,23,40,.1,5));
 // plancher
 for(let i=0;i<11;i++)g.push(p(box,i%2?bois:bois2,0,.05,-4.75+i*.92,17,.1,.9));
 // sillons
 for(let i=0;i<12;i++)g.push(p(box,D.sil,0,.035,-7.3-i*1.05,23,.02,.42));
 // cailloux et touffes
 for(let i=0;i<120;i++){const x=(random()-.5)*60,z=9+random()*22;if(abs((x+5.8+1.45*11)%2.9)<0)continue;const X=random()<.5?-1:1;for(const[a,b]of[[X*(9+random()*18),X>0?12+random()*18:z],[X*(17+random()*14),-38+random()*46]]){FE.push(touf('#d8d8d8',a,b,.9+random()*.5));if(!NOEL&&i%3==0)for(let k=0;k<3;k++)flp.push(fleurP(D.fl[(i/3+k)%3],a+.4+k*.33,.26,b+(k%2-.3)*.4))}}
}
 // clôtures
 const c=[],po=(x,z)=>c.push(p(box,brun,x,.44,z,.25,.88,.25),p(box,mele(brun,'#fff1da',.75),x,.93,z,.33,.12,.33)),ln=(x,z,X,Z)=>{const n=max(1,Math.round(hypot(X-x,Z-z)/2)),a=Math.atan2(X-x,Z-z);for(let i=0;i<=n;i++)po(x+(X-x)*i/n,z+(Z-z)*i/n);for(const y of[.35,.7])c.push(p(box,y>.5?mele(rail,'#fff1da',.12):rail,(x+X)/2,y,(z+Z)/2,.1,.16,hypot(X-x,Z-z),0,a))};
 if(!PZ){fixe(g,0,0,0,false);ln(-12.4,-5.6,-12.4,-20.6);ln(12.4,-5.6,12.4,-20.6);ln(-12.4,-20.6,-1.7,-20.6);ln(12.4,-20.6,1.7,-20.6);ln(-10.3,5.2,-14.4,5.2);ln(8.8,5.2,12.4,5.2);
 ln(-12.4,-35.6,12.4,-35.6);ln(-12.4,-20.6,-12.4,-24);ln(12.4,-20.6,12.4,-24);ln(-12.4,-33.6,-12.4,-35.6);ln(12.4,-33.6,12.4,-35.6);ln(-8.5,-5.3,-2,-5.3);ln(2,-5.3,8.5,-5.3);
 ln(12.4,-5.6,20.4,-5.6);ln(20.4,-5.6,20.4,-20.4);ln(12.4,-20.4,20.4,-20.4);ln(-12.4,-5.6,-20.4,-5.6);ln(-20.4,-5.6,-20.4,-20.4);ln(-12.4,-20.4,-20.4,-20.4);
 c.push(p(rbox,['#9fd45c','#dcb84e','#f4fafc','#e4cf92','#6f5c9c'][zi],16.4,-.0,-13,7.8,.06,14.6),p(rbox,['#b98f5e','#b5855a','#dbe6ec','#d2b77e','#5b4b82'][zi],-16.4,-.0,-13,7.8,.06,14.6),p(cyl,['#7a5233','#7a4a30','#8fd0ea','#2fc4c0','#5fe8dc'][zi],-16.6,.03,-14.4,4.4,.05,5),p(rbox,'#8a5a34',17.8,.25,-17.8,2.2,.4,.7),p(rbox,['#5fc0e6','#5fc0e6','#bfe8f5','#5fc0e6','#b8fff6'][zi],17.8,.42,-17.8,2,.06,.5),p(rbox,'#8a5a34',-17.6,.2,-7.4,2.2,.32,.6),p(rbox,D.foin[0],-17.6,.32,-7.4,2,.12,.42));
 for(const[x,z]of LFER)c.push(lamp(x,z));}else{ln(-10.3,5.2,-14.4,5.2);ln(8.8,5.2,12.4,5.2)}
 // bottes de paille, tonneaux, fleurs
 if(!PZ)for(const[x,z,r]of[[-16.2,8,.2],[-16.6,10,.9],[18.6,-7.6,.4],[18.9,-9,1],[-18.8,-18.6,.3]])c.push(p(rbox,D.foin[0],x,.45,z,1.3,.9,.95,0,r),p(box,D.foin[1],x,.46,z,.1,.93,.98,0,r));
 for(const[x,z]of[[-16.4,6.2]])c.push(p(cyl,'#9c5c2e',x,.5,z,.9,1,.9),p(cyl,'#e9e4d6',x,.35,z,.93,.1,.93),p(cyl,'#e9e4d6',x,.75,z,.93,.1,.93),p(cyl,'#5b3420',x,1.0,z,.74,.02,.74));
 if(!PZ)for(const x of[-6.2,6.2]){c.push(p(box,'#c3b6a6',x,.2,-6,2.6,.4,.9),pnt('#a89a8c',x-.5,.2,-6,.4,.2,1),pnt('#d9cdbd',x+.6,.3,-6,.4,.12,1),p(box,'#74ad4c',x,.4,-6,2.4,.16,.7));for(let i=0;i<8;i++)c.push(fleurP(D.fl[i%3],x-1.05+i*.3,.68+(i%3)*.05,-6+(i%2-.5)*.34))}
 // arbres
 const ar=(x,z,s)=>{const r=random()*6;
  if(zi==2){c.push(p(box,'#7d4c34',x,.4*s,z,.44*s,.9*s,.44*s));const n=5,H=.78,w=2.7;for(let i=0;i<n;i++){const W=w*(1-i/n*.86)*s,y=(.7+(i+.5)*H)*s;FE.push(rbx(i%2?'#ffffff':'#dcdcdc',x,y,z,W,H*1.02*s,W,2));c.push(rbx('#fbfdff',x,y+H*.42*s,z,W*.74,H*.36*s,W*.74,1.5))}}
  else if(zi==3){for(let i=0;i<5;i++)c.push(p(box,i%2?'#b57f50':'#9d6a42',x+i*i*.05*s,(.45+i*.8)*s,z,(.46-i*.03)*s,.86*s,(.46-i*.03)*s));for(let i=0;i<8;i++){const a=i*.785+.2;[[.5,4.45,.8],[1.2,4.3,.66],[1.75,3.95,.5],[2.05,3.55,.34]].forEach(([q,y,l])=>FE.push(rbx(i%2?'#ffffff':'#d8d8d8',x+(.8+cos(a)*q)*s,(y-(i%2)*.14)*s,z+sin(a)*q*s,l*s,.2*s,l*s,1)))}for(let i=0;i<3;i++)c.push(rbx('#8a5a36',x+(.8+cos(i*2)*.34)*s,3.9*s,z+sin(i*2)*.34*s,.42*s,.42*s,.42*s,1.4))}
  else if(zi==4){c.push(rbx('#584a80',x,.2*s,z,2.4*s,.7*s,2*s,2));[['#6fece0',0,2,1.1,4.4,0],['#b79bff',.9,1.3,.8,2.9,-.45],['#ff9fe6',-.9,1.3,.8,2.8,.45],['#9a84ff',.2,1,.6,2,0]].forEach(([k,a,y,w,h,t],i)=>c.push(p(oct,k,x+a*s,y*s,z+(i==3?.8*s:0),w*s,h*s,w*s,i==3?.4:0,r,t)))}
  else{const ti=[['#ffffff','#e2ffd2','#fbffb0','#fbffa8'],['#fff0c8','#fff6c0','#fffbb0','#ffffa0'],['#c8f4e8','#d6ffe0','#ecffc4','#faffa8'],['#e6ffb4','#f0ffb0','#ffffa8','#f4ffa4']][floor(random()*4)],g0=.86+random()*.3;s*=g0;const O0='#7fa8b0';c.push(p(box,'#9a6242',x,.9*s,z,.46*s,1.8*s,.46*s),pnt('#c08552',x+.14*s,.8*s,z+.14*s,.12*s,1.3*s,.4*s),p(box,'#84503a',x,.1*s,z,.74*s,.2*s,.74*s));FE.push(rbx(melA(ti[0],O0,.28),x,2.45*s,z,2.8*s,1.6*s,2.7*s,2.4),pnt(melA(ti[0],O0,.7),x,1.72*s,z,3.4*s,.3*s,3.4*s),rbx(melA(ti[0],O0,.5),x+.95*s,2*s,z-.6*s,1.4*s,1*s,1.3*s,2),rbx(ti[1],x-.95*s,2.1*s,z+.75*s,1.3*s,1*s,1.3*s,2),rbx(ti[2],x-.15*s,3.5*s,z,2*s,1.1*s,1.9*s,2.4),pnt(ti[2],x,3.18*s,z,2.6*s,.17*s,2.6*s),rbx(ti[3],x-.3*s,4.05*s,z+.1*s,1.15*s,.55*s,1.05*s,1.6),[[.9,2.95,.9],[-.8,3,1.15],[.4,2.4,1.35],[1.38,2.5,.3]].map(([a,b,d])=>pnt(ti[2],x+a*s,b*s,z+d*s,.3*s,.18*s,.34*s)))}};
 if(PZ){decorPlan(zi,D,sable,ar,po,ln,c,FE,g);fixe(g,0,0,0,false)}else for(const[x,z,s]of[[-14.5,14,1.1],[14.5,13,1.2],[-17,5,1],[17.5,5,1.1],[-22.5,-8,1],[23,-11,1.2],[-22.6,-15,1.3],[22.6,-19,1],[-16,-22.6,1.1],[-8,-38.4,1.3],[-1.5,-38.6,1.1],[6,-38.8,1.4],[12.5,-38,1],[-14,-37.6,1.2],[17,-35,1.2],[-19,-28,1.3],[19,-27,1.2],[-20,-2,1.3],[21,-3,1.2]])ar(x,z,s);
 if(!PZ){for(const q of flp)c.push(q)}
 fixe(c);const fe=new T.Mesh(mg(FE,{v:.16,sansDessous:1,sansDos:1}),fM);fe.customDepthMaterial=ombF();fe.castShadow=fe.receiveShadow=true;GP.add(fe);
 // comptoir
 const k=[];k.push(p(rbox,'#f4e3bd',0,.5,5,15,.9,1.1),p(rbox,D.cp,0,1,5,15.3,.16,1.4));for(let i=0;i<5;i++)k.push(p(rbox,'#f7f2e4',-5.8+i*2.9,1.05,5,2.1,.12,1.1));for(let i=0;i<15;i++)k.push(p(box,i%2?D.cp:'#fff8e6',-7+i,.5,5.57,1,.86,.03));
 fixe(k)
 if(zi==3&&!PZ){const e=new T.MeshLambertMaterial({color:'#2fc4c0'}),f=new T.MeshLambertMaterial({color:'#d8f7ee'});for(const[x,z,w,h]of[[0,-62,140,40],[-44,-8,50,140]]){for(const[m,o,y]of[[f,.9,.012],[e,0,.03]]){const q=new T.Mesh(new T.PlaneGeometry(w+o,h+o),m);q.rotation.x=-PI/2;q.position.set(x,y,z);q.receiveShadow=true;GP.add(q)}}}
 const G=GP;GP=null;sc.add(G);return G}
const cadre=(x,z,w,d,c='#14c4b4')=>{const g=[];g.push(p(rbox,c,x,.1,z,w,.06,d),p(rbox,'#5a4a3a',x,.115,z,w-.16,.06,d-.16));return g};
const FERME=fixe(cadre(-6.8,1.9,2.6,1.9),0,0,0,false);

/* bâtiments : façade tournée vers +z local */
const grp=(l,x=0,y=0,z=0,s=1,ry=0)=>{const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new T.Vector3(s,s,s));return l.flat(9).map(a=>({...a,m:a.m.clone().premultiply(m)}))};
const mur=(w,h,d,c)=>{const cl=lumi0(c)<.34,po=cl?CREM:BOISB,l=[p(box,c,0,h/2,0,w,h,d),p(box,'#b3a79d',0,.14,0,w+.2,.28,d+.2),p(box,po,0,h-.1,0,w+.12,.2,d+.12),[-1,1].map(s=>[-1,1].map(q=>p(box,po,s*w/2,h/2,q*d/2,.28,h,.28)))];
 for(let y=.55,i=0;y<h-.3;y+=.4,i++)l.push(pnt(cl?clar(c,.09):fonc(c,.09),0,y,0,w,.1,d));
 for(let i=0;i<w*1.3;i++){const x=-w/2+.35+(i*.77*1.3)%(w-.5);l.push(pnt(i%2?'#cabfb2':'#9d9088',x,.1+(i%3?.1:0),0,.38,.11,d+.4))}return l};
const toit=(w,d,y,c,c2)=>{const g=[],r=d/2+.4,n=max(3,Math.round(r/.3)),dz=r/n,dy=dz*.714,T3=[c,c2,clar(c,.13),fonc(c2,.1),c],lw=w+.7,m=max(4,Math.round(lw/.72)),q=lw/m,riv=lumi0(c)>.6?'#c98d5e':CREM;
 for(let i=0;i<n;i++){const Y=y-.04+(i+.5)*dy,D=2*(r-(i+1)*dz);if(D>.1)g.push(p(box,i%2?'#f6e3bf':'#eed6ab',0,Y,0,w-.1,dy+.02,D));for(const s of[-1,1]){const Z=s*(r-(i+.5)*dz-.05);for(let k=0;k<=m;k++){const a=max(-lw/2,-lw/2+(k-(i%2)/2)*q),b=min(lw/2,-lw/2+(k+1-(i%2)/2)*q);if(b-a>.05)g.push(p(box,T3[(k*3+i*2+(s>0?1:0)+(k*i)%4)%5],(a+b)/2,Y,Z,b-a,dy+.09,dz+.1))}
   for(const e of[-1,1])g.push(p(box,riv,e*(lw/2-.02),Y,Z,.16,dy+.09,dz+.1))}}
 g.push(p(box,fonc(c2,.12),0,y+r*.714+.04,0,lw+.2,.2,.42));return g};
const enseig=(k,v,h)=>[p(box,CREM,0,h+1.3,.6,2.2,.24,1.7),p(box,'#e8cfa4',0,h+1,.6,1.8,.5,1.4),cub(v,MOD[k],0,h+1.42,.6)];
const POUC=(c,c2)=>[[c,-4,0,-5,3,6,4,1.6],[c2,-5,2,-3,-5,5,1],[c2,4,2,-3,4,5,1],[c2,-2,5,-7,1,8,-6],[c2,-2,4,-6,1,6,-6]],POUT=c=>[[c,-3,0,-2,2,6,2],['#ffab3a',-1,2,3,0,3,4],['#ec5148',-1,7,-2,0,8,1],['#ec5148',-1,0,3,0,1,3],['#2b2036',-3,3,2,-3,4,2,'p'],['#2b2036',2,3,2,2,4,2,'p'],['#ffb0a0',-3,2,2,-3,2,2,'p'],['#ffb0a0',2,2,2,2,2,2,'p']];
const poule=(x,y,z,c,s=1)=>grp([cub(.055,POUC(c,fonc(c,.1))),cub(.055,POUT(c),0,.44,.12)],x,y,z,s);
const VACC=[['#fffaf2',-6,6,-10,5,15,8,2.2],['#6a4a3c',2,9,-8,5,15,-2,'p'],['#6a4a3c',-6,8,0,-3,14,6,'p'],['#6a4a3c',-4,13,-5,1,15,0,'p'],['#6a4a3c',-6,11,-10,-2,15,-7,'p'],['#f7b3ad',-2,5,-5,1,5,-2],['#fffaf2',-1,9,-11,0,13,-11],['#6a4a3c',-1,6,-12,0,8,-11],['#e8594e',-4,9,9,3,10,9],['#ffc845',-1,7,9,0,8,10]],
 VACT=[['#fffaf2',-5,-4,-3,4,5,5,1],['#6a4a3c',0,1,-3,4,5,5,'p'],['#f9b8b0',-5,-6,4,4,-2,7,1.4],['#d07f78',-3,-4,7,-3,-4,7,'p'],['#d07f78',2,-4,7,2,-4,7,'p'],['#f1dfbd',-5,6,0,-4,7,1],['#f1dfbd',3,6,0,4,7,1],['#fffaf2',-8,2,-1,-6,3,1],['#6a4a3c',5,2,-1,7,3,1],['#fffaf2',-2,6,1,1,6,4],...yeuxC(2,0,5,3)],
 VACP=[['#fffaf2',-2,-6,-2,1,1,1],['#6a4a3c',-2,-7,-2,1,-6,1]];
const vache=(x,z,r)=>grp([cub(.07,VACC),cub(.07,VACT,0,.98,.63),[-1,1].map(a=>[-1,1].map(b=>cub(.07,VACP,a*.21,.49,b*.42)))],x,0,z,1,r);
const bat={
 poules:fixe([mur(7,1.7,2.6,'#d8503f'),toit(7,2.6,1.7,'#f09a48','#e2803a'),[-2.4,-.8,.8,2.4].map((x,i)=>[p(box,'#54303a',x,1.02,1.3,1.1,1,.12),[-1,1].map(s=>p(box,CREM,x+s*.6,1.02,1.38,.12,1.24,.2)),p(box,CREM,x,1.6,1.38,1.3,.12,.2),p(box,'#a9714a',x,.5,1.5,1.3,.22,.5),p(box,'#f4c95a',x,.64,1.5,1.1,.14,.42),poule(x,.68,1.5,['#ffffff','#c9703f','#6a6280','#f4ddb5'][i],1.05)]),enseig('oeuf',.22,1.7),[-1,1].map(s=>[p(box,'#f0c050',s*3.05,.4,1.75,.6,.5,.5),pnt('#d59a35',s*3.05,.4,1.75,.12,.6,.6)])],13.3,-1,-PI/2),
 four:fixe([mur(7,2.4,2.8,'#f6e0b4'),toit(7,2.8,2.4,'#5fa3bd','#4a8dab'),p(box,'#a9623a',-2.2,1,1.42,1.1,1.8,.12),[-.27,.27].map(x=>pnt('#8f4f30',-2.2+x,1,1.42,.09,1.8,.2)),p(box,'#fff1da',-2.2,1.5,1.42,.5,.4,.14),p(box,'#9fdcec',-2.2,1.5,1.42,.34,.26,.16),[-1,1].map(s=>p(box,BOISB,-2.2+s*.62,1.02,1.46,.16,2.04,.24)),p(box,BOISB,-2.2,2,1.46,1.4,.16,.24),
  p(cyl,'#c9775a',1,1.05,1.42,2.4,.3,2.4,PI/2),[0,1,2,3,4,5,6].map(i=>p(box,i%2?'#e2a184':'#b5614a',1+cos(i*.52)*1.08,1.05+sin(i*.52)*1.08,1.56,.32,.32,.16)),p(cyl,'#4b2634',1,1,1.56,1.6,.14,1.6,PI/2),p(box,'#4b2634',1,.55,1.56,1.6,.8,.14),p(box,'#ff9a3a',1,.62,1.58,1.2,.7,.16),p(box,'#ffd25a',.9,.5,1.6,.7,.5,.16),p(box,'#fff0b0',.85,.38,1.62,.3,.24,.16),p(box,'#b3a79d',1,.2,1.85,2.2,.36,.6),
  p(box,'#c9775a',2.2,4,-.3,.8,2,.8),[0,1,2,3].map(i=>pnt(i%2?'#e2a184':'#b5614a',2.2+(i%2?.2:-.15),3.35+i*.4,-.3,.35,.1,1)),p(box,'#fff1da',2.2,5.05,-.3,1,.2,1),auvent(-2.2,2.3,1.45,2.1,'#fff6e6','#e8594e',5),enseig('tarte',.2,2.4)],-13.3,-1,PI/2),
 vaches:fixe([mur(8,2.6,2.8,'#c2473a'),toit(8,2.8,2.6,'#8a6257','#76524c'),p(box,'#4b2a3a',0,1.1,1.4,2.8,2.1,.12),[-1,1].map(s=>[p(box,CREM,s*1.5,1.12,1.5,.18,2.24,.24),p(box,'#d8604f',s*2.35,1.1,1.5,1.4,2.05,.14),[-1,1].map(q=>[p(box,CREM,s*2.35+q*.66,1.1,1.56,.14,2.05,.16),p(box,CREM,s*2.35,1.1+q*.96,1.56,1.4,.14,.16),p(box,CREM,s*2.35,1.1,1.56,1.9,.13,.14,0,0,q*.95)])]),p(box,CREM,0,2.26,1.5,3.2,.18,.24),p(box,'#4b2a3a',0,3.2,1.42,.9,.7,.7),p(box,'#f4c95a',0,2.98,1.6,.9,.3,.5),[-1,1].map(s=>p(box,CREM,s*.52,3.2,1.7,.14,.84,.2)),p(box,CREM,0,3.6,1.7,1.18,.14,.24),enseig('lait',.19,2.6),vache(-2.6,2.6,0),vache(2.9,2.6,0)],13.8,-28.7,-PI/2),
 patis:fixe([mur(8,2.6,2.8,'#f9bfce'),toit(8,2.8,2.6,'#fff3e2','#ffdbe2'),p(box,'#b5587a',-2.4,1,1.42,1.1,1.9,.12),p(box,'#ffe6a0',-2.4,1.4,1.42,.6,.7,.14),[-1,1].map(s=>p(box,CREM,-2.4+s*.62,1.02,1.46,.16,2.04,.24)),p(box,CREM,-2.4,2.02,1.46,1.4,.16,.24),vitrine(1.2,1.3,1.42,3.2,1.1,'#bfeaf0',CREM,2),[0,1,2,3].map(i=>p(box,['#f9a9c2','#fff1da','#a9714a','#ffd25a'][i],.05+i*.76,.92,1.48,.36,.3,.12)),jardi(1.2,.46,1.72,3),auvent(0,2.4,1.45,7.8,'#fff6e6','#e87a9c',17),
  rbx('#f9a9c2',0,4.62,0,1.9,.8,1.9,2),rbx('#fff6e6',0,5.05,0,2,.22,2,2),[-.7,-.1,.5].map((x,i)=>[p(box,'#fff6e6',x,4.88-i%2*.08,.94,.24,.3,.1),p(box,'#fff6e6',.96,4.88-i%2*.08,x,.1,.3,.24)]),rbx('#f9a9c2',0,5.45,0,1.2,.6,1.2,2),rbx('#fff6e6',0,5.78,0,1.3,.2,1.3,2),rbx('#e8485a',0,6.12,0,.5,.5,.5,1.5)],-13.8,-28.7,PI/2),
 statue:fixe([rbx('#ddd3c2',0,.3,0,2.5,.6,2.5,-2.5),rbx('#c9bdaa',0,.72,0,1.9,.3,1.9,-2),pnt('#efe7d8',0,.5,0,.9,.14,3),pnt('#efe7d8',0,.5,0,3,.14,.9),[[0,0,1],[-.62,.1,.78],[.62,.1,.78],[-.3,-.5,.66],[.35,-.5,.7],[0,.55,.62]].map(([x,z,h],k)=>[p(box,'#d89a1c',x*.75,.8+h*1.1,z*.75,.16,h*2.3,.16),[0,1,2,3].map(j=>[rbx(j%2?'#ffdb66':'#ffc93a',x,.95+h*2.2+j*.34,z,j==3?.34:.56,.34,j==3?.34:.56,1),j<3&&[-1,1].map(q=>p(box,'#ffe99a',x+q*.3,1.1+h*2.2+j*.34,z,.12,.2,.2))])]),p(box,'#e8594e',0,1.7,0,1.35,.3,1.2),p(box,'#ff8a7a',0,1.7,.62,.4,.4,.14)],0,-29)
};
let arbreT=fixe([p(cyl,'#7a4726',0,.75,0,1.3,7,1.3,0,0,PI/2-.05),p(cyl,'#e3b678',-3.5,.95,0,1.25,.06,1.25,0,0,PI/2-.05),p(cyl,'#7a4726',1,1.7,.2,.4,2,.4,.4,0,-.5),p(ico,'#4f9a34',3.4,1.2,0,3,2.5,3),p(ico,'#68b540',4,1.9,.5,2,1.7,2),p(ico,'#68b540',1.4,2.6,.6,1.2)],-.2,-21,.12);

let camion=fixe([p(rbox,'#e2583d',-1.55,1.05,0,1.2,1.35,1.8),p(rbox,'#bfe8f2',-1.75,1.4,0,.95,.55,1.84),p(rbox,'#fff8e6',-2.15,.6,0,.2,.3,1.9),p(sph,'#ffd84a',-2.2,.85,.6,.28),p(sph,'#ffd84a',-2.2,.85,-.6,.28),p(rbox,'#8a5a34',.75,.72,0,3.3,.2,2),[-1,1].map(q=>p(rbox,'#b57a45',.75,1.05,q*.98,3.3,.55,.1)),p(rbox,'#b57a45',2.38,1.05,0,.1,.55,2),[-1.4,.2,1.6].map(x=>[-1,1].map(q=>[p(cyl,'#2d2a2a',x,.42,q*.85,.84,.32,.84,PI/2),p(cyl,'#e9e4d6',x,.42,q*.98,.4,.1,.4,PI/2)]))],40,7.6);
const bac=c=>[p(rbox,'#8a5a34',.75,.72,0,3.3,.2,2),[-1,1].map(q=>p(rbox,c,.75,1.05,q*.98,3.3,.55,.1)),p(rbox,c,2.38,1.05,0,.1,.55,2)];
const CAMS=[camion,camion,
 fixe([bac('#c9342f'),[-1,1].map(q=>[p(cyl,'#ffc52e',.6,.16,q*.8,.12,4.4,.12,0,0,PI/2),p(tor,'#ffc52e',-1.75,.5,q*.8,.8,.8,1,0,0,PI*.55),[-.5,.8,2].map(x=>p(cyl,'#ffc52e',x,.4,q*.8,.09,.5,.09))]),p(rbox,'#a3183f',-1.35,.95,0,.9,.9,1.8),p(rbox,'#e2483d',-1.05,1.5,0,.25,.7,1.7),[-.55,.55].map(q=>[p(sph,'#a5703f',-3.6,1.15,q,1.35,.75,.62),p(sph,'#a5703f',-4.35,1.7,q,.55,.5,.45),p(sph,'#e2263a',-4.65,1.66,q,.16),p(sph,'#fff',-2.95,1.3,q,.25),[-1,1].map(a=>[p(cyl,'#8a5a34',-4.2,2.1,q+a*.16,.06,.55,.06,a*.4),p(cyl,'#8a5a34',-4.2,2.3,q+a*.3,.05,.32,.05,a*1.1)]),[-3.2,-4].map(x=>[-.16,.16].map(a=>p(cyl,'#7d5230',x,.42,q+a,.13,.85,.13)))]),p(cyl,'#6b3a2a',-2.4,.95,0,.06,1.6,.06,0,0,PI/2)],40,7.6),
 fixe([bac('#fff8e6'),p(rbox,'#e2583d',.2,.42,0,5.2,.7,2.5),p(rbox,'#fff8e6',.2,.72,0,5.3,.14,2.6),p(cone,'#e2583d',-2.95,.42,0,.7,1.5,2.4,0,0,PI/2),p(rbox,'#fff',-1.35,1.45,0,1.2,1.3,1.6),p(rbox,'#5fc0e6',-1.75,1.6,0,.5,.5,1.64),p(rbox,'#2f8fd0',-1.35,2.18,0,1.5,.18,1.9),p(cyl,'#ffc52e',-1.1,2.6,.3,.35,.8,.35),[-1,1].map(q=>[0,1,2].map(i=>p(tor,'#ffc52e',-.6+i*1.2,.5,q*1.3,.5,.5,.8)))],40,7.6),
 fixe([bac('#6d5a99'),p(rbox,'#4b3d6b',-1.4,.85,0,1.7,.7,1.4),p(cyl,'#ffc52e',-1.7,1.2,0,.9,1.4,.9,0,0,PI/2),p(cyl,'#26222e',-2.15,1.85,0,.35,.7,.35),p(rbox,'#ffc52e',-.85,1.7,0,.7,1,1.4),p(rbox,'#5fe8dc',-.85,1.8,0,.74,.4,1.1),p(sph,'#5fe8dc',-2.5,1.2,0,.4),[-1.7,-.6,.2,1.6].map(x=>[-1,1].map(q=>[p(cyl,'#2d2a2a',x,.36,q*.62,.62,.2,.62,PI/2),p(cyl,'#c9d0da',x,.36,q*.72,.3,.1,.3,PI/2)]))],40,7.6)];
const quaiM=fixe([cadre(10.3,3.1,2.3,1.9,'#e2583d'),p(rbox,'#ffc52e',10.3,.155,3.1,.35,.03,.9),p(new T.ConeGeometry(.5,1,3),'#ffc52e',10.3,.16,3.75,.9,.6,.04,PI/2,0,0)],0,0,0,false);
const anneau=new T.Mesh(new T.RingGeometry(.82,1,40),new T.MeshBasicMaterial({color:'#fff6c9',transparent:true,depthWrite:false}));anneau.rotation.x=-PI/2;anneau.visible=false;sc.add(anneau);
/* tapis roulants : du stock de sortie jusqu'au comptoir */
const trajet=pt=>{
 const g=[],sg=[];let len=0;for(let i=1;i<pt.length;i++){const[a,b]=pt[i-1],[x,z]=pt[i],l=hypot(x-a,z-b),an=Math.atan2(x-a,z-b);sg.push({a,b,x,z,l,d:len,an});len+=l;g.push(p(box,'#5c5668',(a+x)/2,.17,(b+z)/2,.56,.1,l+.56,0,an),[-1,1].map(q=>p(box,'#e9dcc0',(a+x)/2+cos(an)*.33*q,.2,(b+z)/2-sin(an)*.33*q,.09,.16,max(.1,l-.5),0,an)));g.push(p(box,'#5c5668',x,.17,z,.56,.1,.56))}
 const m=fixe(g,0,0,0,false);m.visible=false;return{sg,len,m}};
const TAPD=[['tapOeuf','po_o','c_oeuf',[[9.3,-3],[6.55,-3],[6.55,4.7]]],['tapTarte','fo_t','c_tarte',[[-9.3,-3.2],[-2.15,-3.2],[-2.15,4.7]]],['tapLait','va_l','c_lait',[[8,-31],[2.7,-31],[2.7,-22.3],[.75,-22.3],[.75,-4.9],[3.65,-4.9],[3.65,4.7]]],['tapGateau','pa_g','c_gateau',[[-8.6,-32],[-2.7,-32],[-2.7,-22.3],[-.75,-22.3],[-.75,4.7]]]],TAPIS=TAPD.map(([id,de,vers,pt])=>({id,de,vers,...trajet(pt),it:[],cd:0})),TAPZ=PLANQ.map((P,z)=>P?TAPD.map(([id])=>trajet([...P.tap[id],...BOUT[id]])):TAPIS.map(({sg,len,m})=>({sg,len,m})));
function surTapis(t,d){let q=t.sg[0];for(const a of t.sg)if(d>=a.d)q=a;const f=min(1,(d-q.d)/q.l);return[q.a+(q.x-q.a)*f,q.b+(q.z-q.b)*f,q.an]}

/* ---- plants de blé ---- */
const PL=[];for(let i=0;i<21;i++)for(let j=0;j<12;j++){const x=-11+i*1.1,z=-7.3-j*1.05;if(abs(x)<1.7)continue;PL.push({x:x+(random()-.5)*.3,z:z+(random()-.5)*.25,r:random()*6,g:1,s:1.15+random()*.3})}
const blM=new T.MeshLambertMaterial({vertexColors:true}),uT={value:0},uV={value:1};
grain(blM,s=>{s.uniforms.uT=uT;s.uniforms.uV=uV;s.vertexShader='uniform float uT;uniform float uV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=instanceMatrix[3][0]*.5+instanceMatrix[3][2]*.35;transformed.x+=uV*sin(uT*1.8+ph)*.1*position.y;transformed.z+=uV*cos(uT*1.3+ph)*.06*position.y;')});
const champ=new T.InstancedMesh(mg([[-.3,-.22,1.05,0],[.08,-.3,.92,1],[.32,-.06,1.12,0],[-.12,.1,1.16,1],[.2,.28,1,0],[-.34,.32,.9,1]].map(([x,z,h,k])=>[p(box,k?'#d0b04c':'#e0ba54',x,h/2-.05,z,.07,h-.1,.07),p(box,k?'#ffc954':'#f2b23e',x,h,z,.15,.36,.15),p(box,'#ffe48c',x+(k?.04:-.03),h+.22,z,.07,.12,.07)]),{v:.08,sansDessous:1,sansDos:1}),blM,PL.length);
champ.receiveShadow=true;champ.frustumCulled=false;sc.add(champ);
const PL0=PL.map(a=>({...a})),PLM=new Float32Array(PL.length*16);
function semer(){const P=PLANQ[Zc];if(!P){PL.forEach((a,i)=>Object.assign(a,PL0[i],{off:0}));return}const h=hasard(77+Zc),l=[],T0=Object.values(P.tap).concat();const br=Object.entries(P.tap).map(([k,q])=>[...q,...BOUT[k]]),pas=P.pas||1.1,pz=P.pz||(P.pas?1:1.05),pads=[P.pads.arbre,P.pads.region];for(const q of P.champs)for(let z=q[1]+.6;z<=q[3]-.4;z+=pz)for(let x=q[0]+.6;x<=q[2]-.4;x+=pas){if(dansLac(P,x,z,.95)||br.some(b=>b.some((w,i)=>{if(!i)return false;const[a,c]=b[i-1],[d,e]=w;return x>min(a,d)-.85&&x<max(a,d)+.85&&z>min(c,e)-.85&&z<max(c,e)+.85}))||pads.some(([a,b])=>abs(a-x)<1.7&&abs(b-z)<1.9))continue;l.push({x:x+(h()-.5)*.3,z:z+(h()-.5)*.25})}const n=l.length;while(l.length>PL.length)l.splice(floor(h()*l.length),1);P.plants=n;PL.forEach((a,i)=>Object.assign(a,l[i]?{x:l[i].x,z:l[i].z,r:h()*6,s:1.15+h()*.3,off:0}:{x:0,z:60,off:1}))}
function plant(i){const a=PL[i],s=a.g<=0?.001:a.s*(a.g<1?.15+.85*a.g*a.g:1);E.set(0,0,0);M.compose(V.set(a.x,0,a.z),Q.setFromEuler(E),W.set(s,s,s));M.toArray(PLM,i*16)}
function trieChamp(){const a=champ.instanceMatrix.array;let n=0;for(let i=0;i<PL.length;i++){const q=PL[i];if(q.off||q.g<=0||horsVue(q.x,.6,q.z))continue;const j=i*16;for(let k=0;k<16;k++)a[n*16+k]=PLM[j+k];n++}champ.count=n;champ.instanceMatrix.needsUpdate=true}
PL.forEach((_,i)=>plant(i));

/* ---- objets des nouvelles zones ---- */
const oct=new T.OctahedronGeometry(.5),gem=new T.CylinderGeometry(.5,.32,1,6),anl=new T.TorusGeometry(.5,.13,7,18),pot=new T.CylinderGeometry(.5,.38,1,12);
const bocal=(c,k)=>[p(box,c,0,.14,0,.32,.28,.32),p(box,CREM,0,.14,0,.2,.12,.34),p(box,clar(c,.35),-.12,.2,.12,.05,.1,.1),p(box,k,0,.32,0,.26,.1,.26)];
const cr=(c,x,y,z,s,h,rz=0,rx=0)=>p(oct,c,x,y,z,s,h,s,rx,.4,rz);
const OB={
 pomme:[p(sph,'#e0322e',0,.15,0,.33,.3,.33),p(cyl,'#6b3a2a',0,.32,0,.03,.1,.03),p(sph,'#7cb342',.07,.34,0,.14,.04,.08,0,0,.4)],
 miel:bocal('#ffae1a','#e8792b'),
 jus:[p(box,'#ffa544',0,.16,0,.28,.32,.28),p(box,'#ffd09a',0,.37,0,.14,.12,.14),p(box,'#8a5a44',0,.45,0,.16,.07,.16),p(box,CREM,0,.16,0,.2,.14,.3),p(box,'#ffe3b8',-.1,.24,.1,.05,.1,.1)],
 confiture:bocal('#b3163c','#fff8e6'),
 tatin:cub(.055,[['#cf9048',-5,0,-5,4,2,4],['#f2a94a',-4,2,-4,3,2,3,'p'],['#f8c878',-3,3,-3,-2,3,0],['#f8c878',1,3,-1,2,3,2],['#f8c878',-1,3,-4,2,3,-3],['#f8c878',-2,3,2,-1,3,3],['#fff1da',-1,3,-1,0,3,0]]),
 sapin:cub(.055,[['#8a5a3c',-1,0,-1,0,1,0],['#46a176',-4,2,-4,3,3,3,1],['#54b286',-3,4,-3,2,5,2,1],['#fbfdff',-2,6,-2,1,6,1],['#fbfdff',-1,7,-1,0,7,0]]),
 planche:[p(box,'#d9a066',0,.05,-.13,.66,.09,.2),p(box,'#c98d52',0,.05,.1,.66,.09,.2),p(box,'#e8b57c',.334,.05,-.13,.01,.08,.18)],
 jouet:cub(.055,[['#ec5148',-5,1,-2,4,3,1,1],['#4a96e0',-4,4,-2,0,5,1,1],['#dff2ff',-3,4,1,-1,4,1,'p'],['#ffc845',2,4,-1,3,5,0],['#4a4058',-4,0,-3,-2,2,2,1],['#4a4058',1,0,-3,3,2,2,1],['#ffd25a',-3,1,2,-3,1,2,'p'],['#ffd25a',2,1,2,2,1,2,'p']]),
 couronne:[p(anl,'#2f8f5b',0,.07,0,.44,.44,.6,PI/2),[0,1,2,3,4].map(a=>p(sph,'#e2483d',cos(a*1.257)*.22,.13,sin(a*1.257)*.22,.08)),p(box,'#e2483d',0,.12,.24,.2,.07,.08),p(sph,'#ffc52e',0,.15,.25,.08)],
 cadeau:cub(.055,[['#4a96e0',-4,0,-4,3,3,3],['#5fa8ea',-4,4,-4,3,5,3,1],['#ffc845',-1,0,-4,0,5,3,'p'],['#ffc845',-4,0,-1,3,5,0,'p'],['#ffc845',-3,6,-1,-2,7,0],['#ffc845',1,6,-1,2,7,0],['#ffd97a',-1,6,-1,0,6,0]]),
 cacao:[p(sph,'#d9742b',0,.12,0,.52,.24,.25),p(sph,'#b9541c',0,.13,0,.5,.255,.12),p(cyl,'#6b8f2f',.27,.13,0,.05,.1,.05,0,0,PI/2)],
 poudre:[p(sph,'#c9a06a',0,.15,0,.42,.32,.36),p(cyl,'#c9a06a',0,.31,0,.25,.1,.25),p(sph,'#5b2f1c',0,.35,0,.23,.12,.23)],
 tablette:[p(box,'#5b2f1c',.1,.05,0,.42,.08,.36),[0,1,2].map(i=>[-1,1].map(q=>p(box,'#74402a',i*.13,.095,q*.08,.1,.03,.13))),p(box,'#ffc52e',-.19,.055,0,.24,.1,.38),p(box,'#e2483d',-.25,.055,0,.14,.105,.385)],
 glace:[p(pot,'#ff8fb0',0,.1,0,.34,.2,.34),p(sph,'#74402a',-.07,.25,.03,.24),p(sph,'#fff1d6',.08,.25,-.03,.24),p(sph,'#e2483d',0,.38,0,.1),p(cyl,'#e0a045',.1,.38,-.06,.04,.24,.04,0,0,-.4)],
 coffret:[p(rbox,'#a3183f',0,.08,0,.58,.16,.46),p(box,'#ffc52e',0,.085,0,.09,.17,.47),p(box,'#ffc52e',0,.085,0,.59,.17,.09),p(sph,'#ffd84a',0,.18,0,.16,.08,.16)],
 cristal:[cr('#5fe8dc',0,.2,0,.26,.4),cr('#b8fff6',.12,.13,.05,.15,.26,-.4),cr('#38c4d6',-.12,.13,-.03,.15,.27,.4)],
 gemme:[p(gem,'#ff5bb0',0,.13,0,.36,.05,.36),p(new T.ConeGeometry(.5,1,6),'#e0348f',0,.06,0,.36,.12,.36,PI),p(gem,'#ff9ad0',0,.17,0,.25,.05,.25)],
 bague:[p(anl,'#ffc52e',0,.17,0,.29,.29,.4),p(gem,'#5fe8dc',0,.37,0,.17,.08,.17),p(cone,'#38c4d6',0,.31,0,.15,.09,.15,PI)],
 lingot:cub(.055,[['#f0b030',-5,0,-3,4,0,2],['#ffc845',-5,1,-3,4,1,2],['#ffe38a',-4,2,-2,3,2,1]]),
 diademe:cub(.055,[['#ffc845',-4,0,-4,3,2,3,1],['#8d4bb8',-3,1,-3,2,3,2],['#ffc845',-4,3,-1,-4,4,0],['#ffc845',3,3,-1,3,4,0],['#ffc845',-1,3,3,0,4,3],['#ffc845',-1,3,-4,0,4,-4],['#ff7ac0',-1,5,3,0,5,3],['#6fece0',-4,5,-1,-4,5,0],['#6fece0',3,5,-1,3,5,0],['#ff7ac0',-1,1,3,0,1,3,'p']])
};
Object.assign(HT,{pomme:.29,miel:.37,jus:.48,confiture:.37,tatin:.2,sapin:.24,planche:.1,jouet:.33,couronne:.14,cadeau:.35,cacao:.24,poudre:.36,tablette:.11,glace:.4,coffret:.17,cristal:.36,gemme:.21,bague:.38,lingot:.155,diademe:.27});
Object.assign(NOM,{pomme:'pommes',miel:'miel',jus:'jus',confiture:'confitures',tatin:'tartes tatin',sapin:'sapins',planche:'planches',jouet:'jouets',couronne:'couronnes',cadeau:'cadeaux',cacao:'cacao',poudre:'poudre',tablette:'tablettes',glace:'glaces',coffret:'coffrets',cristal:'cristaux',gemme:'gemmes',bague:'bagues',lingot:'lingots',diademe:'diadèmes'});
for(const k in OB)reg(k,mg(OB[k],{v:.05}),500);
for(const q of ZN)if(q.amb)reg('amb'+ZN.indexOf(q),mg([p(q.vent?ico:oct,q.amb,0,0,0,q.nom=='Le verger'?.2:.1,.1,.1)]),60,false);

/* ---- outils des nouvelles zones ---- */

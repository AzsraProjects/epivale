/* ========== SCEAU DES SAUVEGARDES ========== */
// une sauvegarde retouchée à la main n'a plus le bon sceau. Le jeu ne la détruit jamais : il reprend une copie saine, ou ramène l'argent à une valeur possible.
const SHK=(()=>{const k=[],e=[];let n=2;const f=x=>((x-floor(x))*4294967296)|0;while(k.length<64){let ok=true;for(let i=2;i*i<=n;i++)if(n%i==0){ok=false;break}if(ok){if(e.length<8)e.push(f(n**.5));k.push(f(n**(1/3)))}n++}return{k,e}})();
function sha2(o){const H=SHK.e.slice(),l=o.length,n=((l+8>>6)+1)*64,b=new Uint8Array(n);b.set(o);b[l]=128;const v=new DataView(b.buffer);v.setUint32(n-8,floor(l/536870912));v.setUint32(n-4,l<<3>>>0);const w=new Int32Array(64),r=(x,k)=>x>>>k|x<<32-k;for(let p=0;p<n;p+=64){for(let i=0;i<16;i++)w[i]=v.getInt32(p+i*4);for(let i=16;i<64;i++){const a=w[i-15],c=w[i-2];w[i]=w[i-16]+(r(a,7)^r(a,18)^a>>>3)+w[i-7]+(r(c,17)^r(c,19)^c>>>10)|0}let[a,c,d,e,f,g,h,j]=H;for(let i=0;i<64;i++){const t=j+(r(f,6)^r(f,11)^r(f,25))+(f&g^~f&h)+SHK.k[i]+w[i]|0,u=(r(a,2)^r(a,13)^r(a,22))+(a&c^a&d^c&d)|0;j=h;h=g;g=f;f=e+t|0;e=d;d=c;c=a;a=t+u|0}[a,c,d,e,f,g,h,j].forEach((x,i)=>H[i]=H[i]+x|0)}const q=new Uint8Array(32);new DataView(q.buffer);H.forEach((x,i)=>{q[i*4]=x>>>24;q[i*4+1]=x>>>16;q[i*4+2]=x>>>8;q[i*4+3]=x});return q}
const CLS=(()=>{const a=[73,18,201,144,57,232,90,7,166,33,119,250,12,184,65,98,211,39,140,5,176,223,81,60,29,197,108,242,150,71,3,135];return a.map((x,i)=>x^(i*37+91&255))})(),EXT=new TextEncoder();
function hmac(t){const m=EXT.encode(t),a=new Uint8Array(64+m.length),b=new Uint8Array(96);for(let i=0;i<64;i++){a[i]=(CLS[i]||0)^54;b[i]=(CLS[i]||0)^92}a.set(m,64);b.set(sha2(a),64);let s='';for(const x of sha2(b).subarray(0,16))s+=x.toString(16).padStart(2,'0');return s}
const scelle=e=>{delete e.sg;e.sg=hmac(JSON.stringify(e));return e},sain=d=>{if(!d||!d.sg)return false;const{sg,...r}=d;return hmac(JSON.stringify(r))==sg};
// plafond : trois jours de revenus de toute la ferme. Personne n'y perd, sauf les milliards inventés
function assainit(d){let r=0;const nb=(x,m)=>typeof x=='number'&&isFinite(x)?max(0,min(m,x)):0;for(const o of d.zs||[])if(o){o.moy=nb(o.moy,1e5);if(o.pw!=null)o.pw=nb(o.pw,1e5);r+=max(o.moy,o.pw||0);for(const k in o.L||{})o.L[k]=floor(nb(o.L[k],60))}const mx=max(2e6,r*3600*72);d.arg=nb(d.arg,mx);for(const o of d.zs||[])if(o){o.pile=nb(o.pile,mx/10);if(o.co)o.co=nb(o.co,mx)}const D=d.dom;if(D){D.co=nb(D.co,60000);for(const k of['mi','res','sac'])for(const q in D[k]||{})D[k][q]=nb(D[k][q],50000);if(D.et)D.et=nb(D.et,2000)}return d}
const etat=()=>scelle(etat0());
function save(){if(efface||!pret)return;try{localStorage.setItem(CLE,JSON.stringify(etat()))}catch(e){}}
function charge(d){if(!d||d.v!=1){pose(0);return 0}const propre=sain(d);
 if(!d.zs)d={...d,z:0,g:{sac:[d.L.sac||0,d.p.sac||0],bottes:[d.L.bottes||0,d.p.bottes||0]},zs:[{L:d.L,p:d.p||{},s:d.s||{},bag:d.bag||{},moy:d.moy||0,pile:0}]};
 if(d.e!=2)convertit(d);if(!propre)assainit(d);J.arg=d.arg||0;Object.assign(F,d.F);if(d.dom){const{it,l,...o}=d.dom;Object.assign(DO,o);DO.lvl=min(3,l||0);DO.it=it.filter(o=>CATM[o[0]]).map(([t,x,z,r,b,p,bb])=>b||p?{t,x,z,r,b:{bois:b,pierre:p}}:{t,x,z,r,bb:bb||0})}charme();if(DO.vu)convDom();ZS.length=0;d.zs.forEach((o,i)=>{if(o)ZS[i]=o});if(d.g.sac){for(const o of d.zs)if(o&&o.L)o.L.sac=d.g.sac[0];delete d.g.sac}for(const k of['bottes']){L[k]=d.g[k][0];PADS[k].paye=d.g[k][1]}pose(d.z||0);
 DO.ar={...DO0().ar,...DO.ar};habille();if(!(d.dom&&d.dom.ar)&&DO.vu&&ouverte(2))DO.ar.av=1;II.clear();majArc();
 const s=min(28800,(Date.now()-d.t)/1e3);let g=0;if(s>90)charrettes(min(s*.3,1500));if(s>90&&DO.vu)DO.bo=min(bocalM(),(DO.bo||0)+s*nbVis()*.012);{const o=ZS[Zc],h=max(0,(Date.now()-d.t)/1e3);if(h>20){caisses(h);if(o){const c=ouvreCoffre(Zc);if(c)g+=c.g;{const q=floor(debit(o)*min(h,dureeC(o)));J.arg+=q;g+=q}}}}return g}

/* entrées */
let pid=null,ox=0,oy=0,tapT=0,tapM=0;const joy=$('joy'),bou=joy.firstElementChild,cv=$('c');
cv.addEventListener('pointerdown',e=>{if(EV.on)return evTap(e);if(MA.on&&MA.ed)return maDown(e);if(PE.on){pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}return toucheP(1)}if(dom&&B.on)return bDown(e);if(pid!=null)return;pid=e.pointerId;ox=px(e);oy=py(e);tapT=Date.now();tapM=0;try{cv.setPointerCapture(pid)}catch(_){}joy.style.cssText=`display:block;left:${ox}px;top:${oy}px`;bou.style.transform=''});
cv.addEventListener('pointermove',e=>{if(EV.on)return evMove(e);if(MA.on&&MA.ed)return maMove(e);if(PE.on)return;if(dom&&B.on)return bMove(e);if(e.pointerId!=pid)return;let x=px(e)-ox,y=py(e)-oy,d=hypot(x,y),r=46;if(d>r){x*=r/d;y*=r/d}bou.style.transform=`translate(${x}px,${y}px)`;d=hypot(x,y)/r;const f=d<.16?0:1/r;IN.x=x*f;IN.y=y*f});
const fin=e=>{if(EV.on)return evLache();if(MA.on&&MA.ed)return maUp(e);if(PE.on||PE.h)toucheP(0),PE.h=0;if(dom&&B.on)return e.type=='pointerup'?bUp(e):bp&&e.pointerId==bp.id&&(bp=null);if(e.pointerId!=pid)return;pid=null;if(!dom&&!pause&&e.type=='pointerup'&&Date.now()-tapT<260&&hypot(px(e)-ox,py(e)-oy)<12){if(AMo)fermeP();else if(GA)fermeGA();else toucheF(ox,oy)}IN.x=IN.y=0;joy.style.display='none'};
for(const t of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(t,fin);
for(const t of['touchstart','touchmove','contextmenu','gesturestart'])document.addEventListener(t,e=>{if(!e.target.closest('button,textarea,#pan,#rw,#shop,.fen,.vol,#fiche,#goal,#suC,#cmd'))e.preventDefault()},{passive:false});
const TK=new Set(),clav=()=>{const h=(...a)=>a.some(k=>TK.has(k))?1:0;IN.x=h('ArrowRight','KeyD')-h('ArrowLeft','KeyA');IN.y=h('ArrowDown','KeyS')-h('ArrowUp','KeyW')};
addEventListener('keydown',e=>{if(e.code=='Space'&&PE.on&&!e.repeat){toucheP(1);e.preventDefault()}if(e.target.tagName!='TEXTAREA'&&/^Arrow|^Key[WASD]$/.test(e.code)){TK.add(e.code);clav();e.preventDefault()}});addEventListener('keyup',e=>{if(e.code=='Space')toucheP(0);if(TK.delete(e.code))clav()});addEventListener('blur',()=>{TK.clear();IN.x=IN.y=0});

/* menu */
let pause=true;
function ouvre(t){pause=true;document.querySelectorAll('.fen.on').forEach(e=>e.classList.remove('on'));$('panT').textContent=t;$('pan').classList.add('on')}
$('go').onclick=()=>{pause=false;annL=1;$('pan').classList.remove('on');if(!AC)try{AC=new(window.AudioContext||webkitAudioContext)()}catch(e){}AC&&AC.resume();bip(660,.12)};



$('raz').onclick=()=>{const b=$('raz');if(!b.ok){b.ok=1;b.textContent='Tout effacer ? Touche encore';b.classList.add('oui');return}$('sp').classList.remove('on');try{localStorage.removeItem(CLE)}catch(e){}
 remise(0)};
function remise(){ls(CLE+'-avant',JSON.stringify(etat()));efface=false;for(const k in L){L[k]=0;PADS[k].paye=0}for(const k in F)F[k]=0;F.v={};ZS.length=0;J.arg=0;if(dom)quitteDom();for(const o of DO.it)o.m&&DG.remove(o.m);Object.assign(DO,DO0());HAB.length=0;charme();pose(0);save();$('go').click()}
/* carte des zones */





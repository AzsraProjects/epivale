/* ========== MUSIQUE DE NOËL ==========
 Six morceaux complets, joués jusqu'au bout sur l'horloge audio, puis 20 à 60 s de silence, ordre mélangé.
 airNoel() est appelée à chaque image tant qu'il faut de la musique : elle programme les notes de la seconde à venir.
 Si elle n'est plus appelée (mine, Musique ou Sons coupés, onglet caché), le gain retombe seul en fondu.
 Notation : mélodie 'e5:1.5' = mi 5 pendant 1,5 temps (octave et durée restent d'une note à l'autre), r = silence.
 Accords 'Am7:2' (durée en temps), 'G/B' basse imposée. Les airs sont écrits dans une tonalité simple, puis transposés (tr). */
const ZIK={AV:.8,NV:14,ok:0,etat:2,vu:-9,vr:-9,pro:0,der:-1,cur:-1,i:0,ev:[],t0:0,du:0,seul:0,court:0,max:0,
 // instruments : w harmoniques, a attaque, k déclin (constante), x durée max, s tenue, r relâche, v volume, p2 seconde partielle
 I:{cel:{w:[1,.06,.14,0,.05],a:.003,k:.45,x:2.2,v:.03},
  har:{w:[1,.1,.12,0,.04],a:.003,k:.22,x:1.1,v:.024},
  boi:{a:.002,k:.5,x:2.4,v:.026,p2:[4,.35,.1]},
  clo:{a:.002,k:.7,x:3,v:.015,p2:[2.76,.3,.14]},
  pia:{w:[1,.5,.22,.1,.05,.03],a:.006,k:.55,x:3,v:.03,l:1,r:.09},
  rho:{w:[1,.18,.04,.02],a:.005,k:.8,x:3.5,v:.032,l:1,r:.12},
  oca:{w:[1,.1,.04],a:.05,s:.8,k:.5,v:.026,r:.16,sc:1},
  nap:{w:[1,.25,.1,.05,.03],a:.9,s:.85,k:2,v:.0085,r:.5},
  bas:{w:[1,.4,.12,.04],a:.012,s:.45,k:.5,v:.034,r:.1}},
 /* ---------- les morceaux ---------- */
 M:[
 {t:'Vive le vent',o:'James Lord Pierpont, 1857',a:'Petit swing feutré, célesta, balais et grelots',bpm:92,m:4,tr:-2,sw:.62,d:{b:'mar',br:1,a:'comp',ai:'pia'},
  p:{V:'d4 b4 a4 g4 | d4:3 d4:.5 d4:.5 | d4:1 b4 a4 g4 | e4:4 | e4:1 c5 b4 a4 | f#4:4 | d5:1 d5 c5 a4 | b4:4 | d4:1 b4 a4 g4 | d4:3 d4:.5 d4:.5 | d4:1 b4 a4 g4 | e4:3 e4:1 | e4:1 c5 b4 a4 | d5 d5 d5 d5 | e5 d5 c5 a4 | g4:3 r:1',
   R:'b4 b4 b4:2 | b4:1 b4 b4:2 | b4:1 d5 g4:1.5 a4:.5 | b4:4 | c5:1 c5 c5:1.5 c5:.5 | c5:1 b4 b4 b4:.5 b4:.5 | b4:1 a4 a4 b4 | a4:2 d5:2 | b4:1 b4 b4:2 | b4:1 b4 b4:2 | b4:1 d5 g4:1.5 a4:.5 | b4:4 | c5:1 c5 c5:1.5 c5:.5 | c5:1 b4 b4 b4:.5 b4:.5 | d5:1 d5 c5 a4 | g4:4',
   cV:'G:4 G:4 G:4 C:4 Am7:4 D:4 D7:4 G:4 G:4 G:4 G:4 C:4 Am7:4 D:4 D7:4 G:2 D7:2',
   cR:'G:4 G:4 G:4 G:4 C:4 G:4 A7:4 D7:4 G:4 G:4 G:4 G:4 C:4 G:4 D7:4 G:4'},
  f:[{c:'G:4 Em7:4 Am7:4 D7:4',m:'b4:1.5 d5:.5 g4:2 | b4:1.5 d5:.5 e5:2 | c5:1 a4:1 c5:1 e5:1 | d5:3 r:1',i:'boi',o:12},
   {c:'cV',m:'V',i:'cel'},
   {c:'cR',m:'R',i:'pia',a:'comp nap',ai:'rho',gr:1},
   {c:'C:4 Cm6:4 G/B:4 E7:4 Am7:4 D7:4 G:4 D7:4',m:'g4:2 e4:2 | g4:2 eb4:2 | d4:1 g4:1 b4:2 | g#4:4 | a4:2 c5:2 | f#4:2 a4:2 | g4:4 | r:4',i:'oca',a:'arp',ai:'har',ap:1},
   {c:'cR',m:'R',i:'cel',a:'comp nap',cl:1,gr:1},
   {c:'C:4 Cm6:4 G:8',m:'c5:2 e5:2 | eb5:2 c5:2 | d5:8',i:'cel',a:'nap arp',ai:'har',ap:1,b:'r',cl:1,br:0}]},
 {t:'Douce nuit',o:'Franz Xaver Gruber, 1818',a:'Berceuse lente, célesta puis piano feutré',bpm:120,m:6,tr:2,d:{b:'r5',a:'nap arp',ai:'har',ap:1},
  p:{N:'g4:3 a4:1 g4:2 | e4:6 | g4:3 a4:1 g4:2 | e4:6 | d5:4 d5:2 | b4:6 | c5:4 c5:2 | g4:6 | a4:4 a4:2 | c5:3 b4:1 a4:2 | g4:3 a4:1 g4:2 | e4:6 | a4:4 a4:2 | c5:3 b4:1 a4:2 | g4:3 a4:1 g4:2 | e4:6 | d5:4 d5:2 | f5:3 d5:1 b4:2 | c5:6 | e5:6 | c5:3 g4:1 e4:2 | g4:3 f4:1 d4:2 | c4:12',
   cN:'C:6 C:6 C:6 C:6 G7:6 G7:6 C:6 C:3 C7:3 F:6 F:6 C:6 C:3 C7:3 F:6 F:6 C:6 C:6 G7:6 G7:6 C:6 Am:6 C:3 Am:3 G7:6 C:6 C:6'},
  f:[{c:'C:6 F:6 C:6 G7:6',m:'e5:3 d5:3 | c5:6 | e5:3 g5:3 | d5:6',i:'boi',b:'r'},
   {c:'cN',m:'N',i:'cel',ai:'pia'},
   {c:'cN',m:'N',i:'pia',ap:2,cl:1},
   {c:'F:6 Fm6:6 C:12',m:'a4:6 | ab4:6 | g4:12',i:'cel',ap:2,b:'r',cl:1}]},
 {t:'Flocons sur la ferme',o:'Composition originale',a:'Valse douce, boîte à musique et ocarina',bpm:84,m:3,tr:3,d:{b:'r5',a:'val nap',ai:'pia'},
  p:{A1:'g4:1 e5:2 | d5:1 c5:1 a4:1 | f4:1 a4:1 c5:1 | b4:3 | g4:1 e5:2 | g5:1 e5:1 c#5:1 | d5:1 f5:1 e5:1 | d5:3',
   A2:'g4:1 e5:2 | d5:1 c5:1 a4:1 | f4:1 a4:1 d5:1 | c5:1 b4:1 g4:1 | a4:1 c5:1 f5:1 | e5:1.5 d5:.5 c5:1 | d5:2 b4:1 | c5:3',
   B:'a4:1 c5:1 e5:1 | ab4:1 c5:1 d5:1 | g4:1 b4:1 e5:1 | c#5:2 a4:1 | f4:1 a4:1 d5:1 | f5:2 d5:1 | e5:1.5 d5:.5 c5:1 | d5:2 r:1',
   c1:'Cmaj7:3 Am7:3 Dm7:3 G7:3 Cmaj7:3 Em7:1 A7:2 Dm7:3 G7:3',
   c2:'Cmaj7:3 Am7:3 Dm7:3 G7:3 Fmaj7:3 Em7:3 Dm7:2 G7:1 C:3',
   cB:'Fmaj7:3 Fm6:3 Em7:3 A7:3 Dm7:3 G7:3 Em7:1.5 Am7:1.5 Dm7:1.5 G7:1.5'},
  f:[{c:'Cmaj7:3 Am7:3 Dm7:3 G7:3',m:'e5:3 | c5:3 | a4:3 | b4:2 g4:1',i:'boi',a:'arp',ai:'har',ap:1,b:''},
   {c:'c1',m:'A1',i:'cel'},{c:'c2',m:'A2',i:'cel'},
   {c:'cB',m:'B',i:'oca',a:'arp nap',ai:'har',ap:.5},
   {c:'c2',m:'A2',i:'boi',cl:1},
   {c:'c1',m:'A1',i:'pia',a:'arp',ai:'har',ap:.5},{c:'c2',m:'A2',i:'pia',a:'arp nap',ai:'har',ap:.5},
   {c:'cB',m:'B',i:'oca'},{c:'c2',m:'A2',i:'cel',cl:1},
   {c:'Fmaj7:3 Fm6:3 Cmaj7:6',m:'a4:1 c5:1 e5:1 | ab4:1 c5:1 d5:1 | e5:6',i:'cel',a:'arp nap',ai:'har',ap:1,b:'r',cl:1}]},
 {t:'Fa la la',o:'Air gallois Nos Galan, XVIIIe siècle (Deck the Halls)',a:'Pas tranquille dans la neige, célesta et piano',bpm:80,m:4,tr:3,d:{b:'r5',a:'pah',ai:'pia'},
  p:{A:'d5:1.5 c5:.5 b4:1 a4:1 | g4 a4 b4 g4 | a4:.5 b4:.5 c5:.5 a4:.5 b4:1.5 a4:.5 | g4:1 f#4:1 g4:2',
   B:'a4:1.5 b4:.5 c5:1 a4:1 | b4:1.5 c5:.5 d5:1 a4:1 | b4:.5 c#5:.5 d5:1 e5:.5 f#5:.5 g5:1 | f#5:1 e5:1 d5:2',
   C:'d5:1.5 c5:.5 b4:1 a4:1 | g4 a4 b4 g4 | e5:.5 e5:.5 e5:.5 e5:.5 d5:1.5 c5:.5 | b4:1 a4:1 g4:2',
   cA:'G:4 G:2 Em7:2 Am7:2 D7:2 Em7:1 D7:1 G:2',cB:'Am7:2 D7:2 G:2 D:2 Em7:1 A7:1 D:2 D:1 A7:1 D:2',cC:'G:4 C:2 G:2 C:2 D7:2 G:1 D7:1 G:2'},
  f:[{c:'G:4 Cmaj7:4 Am7:4 D7:4',m:'b4:2 d5:2 | e5:2 b4:2 | c5:2 a4:1 e5:1 | d5:4',i:'boi'},
   {c:'cA',m:'A',i:'cel'},{c:'cA',m:'A',i:'cel',a:'pah nap'},
   {c:'cB',m:'B',i:'cel',a:'arp nap',ai:'har',ap:.5},{c:'cC',m:'C',i:'cel',a:'pah nap',cl:1},
   {c:'Cmaj7:4 Bm7:4 Am7:4 D7:4 Cmaj7:4 Bm7:2 E7:2 Am7:4 D7:4',m:'e5:2 g4:2 | f#4:2 d5:2 | c5:2 e4:2 | f#4:4 | g4:2 b4:2 | d5:2 g#4:2 | a4:2 c5:2 | d5:3 r:1',i:'oca',a:'arp nap',ai:'har',ap:1,b:'r'},
   {c:'cA',m:'A',i:'oca',a:'pah nap'},{c:'cA',m:'A',i:'oca',a:'arp',ai:'har',ap:.5},
   {c:'cB',m:'B',i:'pia',a:'arp nap',ai:'har',ap:.5,cl:1},{c:'cC',m:'C',i:'cel',a:'pah nap',cl:1},
   {c:'C:4 D7:4 G:8',m:'e5:2 d5:2 | c5:1 b4:1 a4:2 | g4:8',i:'cel',a:'nap arp',ai:'har',ap:1,b:'r',cl:1}]},
 {t:'Chocolat chaud',o:'Composition originale',a:'Ballade jazz au coin du feu, piano électrique et balais',bpm:66,m:4,tr:1,sw:.6,d:{b:'mar',br:1,a:'comp',ai:'pia'},
  p:{A:'e5:1.5 d5:.5 c5:1 g4:1 | a4:2 e5:2 | f5:1.5 e5:.5 d5:1 a4:1 | b4:2 g5:2 | g5:1 e5:1 c#5:1 e5:1 | f5:1 d5:1 b4:1 d5:1 | e5:2 c#5:2 | d5:3 r:1',
   A2:'e5:1.5 d5:.5 c5:1 g4:1 | a4:2 e5:2 | f5:1.5 e5:.5 d5:1 a4:1 | b4:2 g5:2 | g5:1 e5:1 c#5:1 e5:1 | f5:1 d5:1 b4:1 g4:1 | c5:4 | r:4',
   B:'a4:1 c5:1 e5:1 g5:1 | f5:3 d5:1 | e5:1 g4:1 b4:1 d5:1 | c#5:3 a4:1 | d5:1 f5:1 a5:2 | g5:2 f5:2 | e5:1 d5:1 c#5:1 e5:1 | d5:2 b4:2',
   cA:'Cmaj7:4 Am7:4 Dm7:4 G7:4 Em7:2 A7:2 Dm7:2 G7:2 Cmaj7:2 A7:2 Dm7:2 G7:2',
   cA2:'Cmaj7:4 Am7:4 Dm7:4 G7:4 Em7:2 A7:2 Dm7:2 G7:2 Cmaj7:4 C6:2 C7:2',
   cB:'Fmaj7:4 Fm6:4 Em7:4 A7:4 Dm7:4 G7:4 Em7:2 A7:2 Dm7:2 G7:2'},
  f:[{c:'Cmaj7:4 Am7:4 Dm7:4 G7:4',m:'r:2 g4:.5 a4:.5 c5:1 | e5:4 | r:2 f4:.5 a4:.5 c5:1 | d5:3 r:1',i:'rho'},
   {c:'cA',m:'A',i:'rho'},{c:'cA2',m:'A2',i:'rho'},{c:'cB',m:'B',i:'rho',a:'comp nap'},
   {c:'cA2',m:'A2',i:'oca',ai:'rho',cl:1},
   {c:'Fmaj7:4 Fm6:4 Cmaj7:8',m:'a4:2 c5:2 | ab4:2 d5:2 | e5:8',i:'rho',a:'nap comp',b:'r',cl:1,br:0}]},
 {t:'Veillée au coin du feu',o:'Composition originale',a:'Nappes chaudes, ocarina et harpe de verre',bpm:76,m:4,tr:-2,d:{b:'r5',a:'arp nap',ai:'har',ap:.5},
  p:{A:'f#4:1 a4:1 c#5:2 | b4:3 a4:1 | f#4:2 d5:2 | e5:4 | f#5:1 e5:1 c#5:2 | d5:3 b4:1 | g4:2 b4:1 d5:1 | c#5:4',
   A2:'f#4:1 a4:1 c#5:2 | b4:3 a4:1 | f#4:2 d5:2 | e5:4 | f#5:1 e5:1 c#5:2 | d5:2 b4:2 | e5:1.5 d5:.5 c#5:1 a4:1 | d5:4',
   B:'d5:1 f#5:1 e5:2 | d5:1 b4:1 d5:2 | a4:2 f#4:1 a4:1 | g4:2 c#5:2 | d5:1 f#5:1 a5:2 | g5:2 f#5:1 e5:1 | e5:3 g4:1 | a4:4',
   cA:'Dmaj7:4 Gmaj7:4 Bm7:4 Asus4:2 A:2 Dmaj7:4 Gmaj7:4 Em7:4 A7:4',
   cA2:'Dmaj7:4 Gmaj7:4 Bm7:4 Asus4:2 A:2 Dmaj7:4 Bm7:4 Em7:2 A7:2 D:4',
   cB:'Bm7:4 G:4 D/F#:4 Em7:2 A:2 Bm7:4 Gmaj7:4 Em7:4 Asus4:2 A7:2'},
  f:[{c:'Dmaj7:4 Gmaj7:4 Dmaj7:4 Gmaj7:4',m:'a5:4 | b5:4 | f#5:4 | d5:4',i:'clo',b:'r'},
   {c:'cA',m:'A',i:'oca',b:'r'},{c:'cA2',m:'A2',i:'oca'},
   {c:'cB',m:'B',i:'cel',a:'nap arp',ap:1,cl:1},
   {c:'cA',m:'A',i:'pia',a:'nap arp',ap:1},{c:'cA2',m:'A2',i:'oca',cl:1},
   {c:'Gmaj7:4 Gm6:4 Dmaj7:8',m:'b4:2 d5:2 | bb4:2 e5:2 | a4:8',i:'cel',a:'nap arp',ap:1,b:'r',cl:1}]}],
 /* ---------- lecture des notations ---------- */
 PC:{c:0,d:2,e:4,f:5,g:7,a:9,b:11},
 Q:{'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],'6':[0,4,7,9],m6:[0,3,7,9],sus4:[0,5,7],sus2:[0,2,7],dim:[0,3,6]},
 mel(s){const r=[];let o=4,d=1,b=0;for(const k of s.split(/\s+/)){const q=/^([a-gr])([#b]?)(\d?)(?::([\d.]+))?$/.exec(k);if(!q)continue;if(q[3])o=+q[3];if(q[4])d=+q[4];if(q[1]!='r')r.push([b,d,12*(o+1)+ZIK.PC[q[1]]+(q[2]=='#'?1:q[2]=='b'?-1:0)]);b+=d}return r},
 acc(s){const r=[];let d=4,b=0;for(const k of s.split(/\s+/)){const q=/^([A-G])([#b]?)([a-z0-9]*)(?:\/([A-G])([#b]?))?(?::([\d.]+))?$/.exec(k);if(!q)continue;if(q[6])d=+q[6];const n=(l,a)=>ZIK.PC[l.toLowerCase()]+(a=='#'?1:a=='b'?-1:0),f=n(q[1],q[2]);r.push({b,d,f,iv:ZIK.Q[q[3]]||ZIK.Q[''],bs:q[4]?n(q[4],q[5]):f});b+=d}return r},
 pl:(pc,lo)=>lo+((pc-lo)%12+12)%12, // place une note dans l'octave qui commence à lo
 vx(c,lo,tr){const v=c.iv.length>3?c.iv.slice(1):c.iv;return v.map(i=>ZIK.pl(c.f+i+tr,lo))}, // trois notes serrées, la basse joue la fondamentale
 /* ---------- un morceau devient une liste de notes [temps s, instrument, note midi, durée s, force, priorité] ---------- */
 cp(k){const P=ZIK.M[k],sw=P.sw||.5,sp=60/P.bpm,tr=P.tr||0,m=P.m,E=[],S=P.f.map(s=>({...P.d,...s})),lit=v=>P.p[v]||v;
  for(const s of S)s.A=ZIK.acc(lit(s.c)),s.L=s.A.reduce((a,c)=>a+c.d,0);
  const tot=S.reduce((a,s)=>a+s.L,0),R=m>4?m:m*2,
   T=b=>{const e=floor(b),f=b-e,x=e+(f<.5?f*2*sw:sw+(f-.5)*2*(1-sw))-(tot-R);return x<=0?(x+tot-R)*sp:(tot-R)*sp+sp*(x+.35*x*x/R)}, // swing puis ralenti final
   add=(b,d,i,n,v,p)=>{const t=T(b);E.push([t,i,n,T(b+d)-t,v,p])};
  let B=0,ar=0;
  S.forEach((s,si)=>{const o=s.o||0;
   if(s.m)for(const[b,d,n0]of ZIK.mel(lit(s.m))){const n=n0+tr+o,v=(b%m?1:1.1)*(1-max(0,n-76)*.025);add(B+b,d,s.i,n,v,3);
    if(d>=1&&random()<.07)add(B+b-.15,.15,s.i,n-1,.45,2); // petite appoggiature
    if(s.cl&&d>=2&&random()<.7)add(B+b,d,'clo',n+12>86?n:n+12,.9,1);
    else if(d>=3&&random()<.25&&n<74)add(B+b+1,1,'cel',n+12,.3,0)}
   s.A.forEach((c,ci)=>{const b0=B+c.b,der=si==S.length-1&&ci==s.A.length-1,nx=s.A[ci+1]||S[si+1]&&S[si+1].A[0]||c,bs=ZIK.pl(c.bs+tr,41);
    for(const a of s.a.split(' ')){
     if(a=='nap')for(const n of ZIK.vx(c,55,tr))add(b0,c.d+.3,'nap',n,1,2);
     if(a=='arp'){const pc=c.iv.map(i=>ZIK.pl(c.f+i+tr,62)).sort((x,y)=>x-y),N=[...pc,pc[0]+12,pc[1]+12],st=s.ap||.5;
      for(let q=0;q<c.d-.01;q+=st){if(der&&q>=st*4)break;if(q&&random()<.1){ar++;continue}const j=ar++%(N.length*2-2);add(b0+q,st*2,s.ai,N[j<N.length?j:N.length*2-2-j],.5,1)}}
     if(a=='val'||a=='pah'){const H=m==3?[1,2]:m==4?[1,3]:[3];for(let q=0;q<c.d;q++)if(H.includes((c.b+q)%m)&&!der)for(const n of ZIK.vx(c,60,tr))add(b0+q,.7,s.ai,n,.38,1)}
     if(a=='comp'){const pt=der?[[0]]:c.d>=4?[[0,1.5],[0,2.5],[1.5,3],[0,3.5],[.5,2]]:[[0],[.5],[0,1.5]],h=pt[floor(random()*pt.length)];
      for(const q of h)if(q<c.d)for(const n of ZIK.vx(c,61,tr))add(b0+q,der?c.d:min(1.2,c.d-q),s.ai,n,.36,1)}}
    if(s.b=='r'||der&&s.b)add(b0,c.d,'bas',bs,1,2);
    else if(s.b=='r5'){const st=m==3?3:m/2;for(let q=0;q<c.d;q+=st)add(b0+q,st,'bas',(q/st)%2?ZIK.pl(c.f+7+tr,41):bs,q?.85:1,2)}
    else if(s.b=='mar')for(let q=0;q<c.d;q++){const n=!q?bs:q==c.d-1?ZIK.pl(nx.bs+tr,41)+(random()<.5?1:-1):ZIK.pl(c.f+tr+[c.iv[1],7,12,c.iv[2]][floor(random()*4)],41);add(b0+q,.9,'bas',n,q?.8:1,2)}});
   for(let q=0;q<s.L;q++){if(s.br&&m==4){if(q%2)add(B+q,.3,'br',0,1,0);else if(random()<.5)add(B+q,.2,'br',0,.45,0);if(q%4==3&&random()<.4)add(B+q+.5,.2,'br',0,.4,0)}
    if(s.gr&&q%2)add(B+q,.2,'gr',0,1,0)}
   B+=s.L});
  E.sort((a,b)=>a[0]-b[0]);return{ev:E,du:E.reduce((a,e)=>max(a,e[0]+e[3]),0)+3}},
 /* ---------- sortie : gain maître, filtre doux, réverbération courte, coupe-circuit ---------- */
 init(){const Z=ZIK,A=AC;Z.ok=1;Z.W={};for(const k in Z.I){const w=Z.I[k].w;if(w){const im=new Float32Array(w.length+1);w.forEach((x,i)=>im[i+1]=x);Z.W[k]=A.createPeriodicWave(new Float32Array(w.length+1),im)}}
  Z.out=A.createGain();Z.out.gain.value=0;Z.out.connect(A.destination);
  Z.lp=A.createBiquadFilter();Z.lp.type='lowpass';Z.lp.frequency.value=5200;Z.lp.Q.value=.5;Z.lp.connect(Z.out);
  const n=floor(A.sampleRate*1.5),ir=A.createBuffer(2,n,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=floor(A.sampleRate*.012);i<n;i++){y+=(random()*2-1-y)*.45;d[i]=y*Math.exp(-i/n*6.5)}}
  Z.rv=A.createConvolver();Z.rv.buffer=ir;const rg=A.createGain();rg.gain.value=.3;Z.lp.connect(Z.rv).connect(rg).connect(Z.out);
  Z.bus=A.createGain();Z.bus.connect(Z.lp);
  const nb=Z.nb=A.createBuffer(1,A.sampleRate,A.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;
  Z.bf=A.createBiquadFilter();Z.bf.type='bandpass';Z.bf.frequency.value=2600;Z.bf.Q.value=.7;Z.bf.connect(Z.bus);
  Z.gf=A.createBiquadFilter();Z.gf.type='bandpass';Z.gf.frequency.value=5200;Z.gf.Q.value=3;Z.gf.connect(Z.bus);
  Z.sf=new Float64Array(Z.NV);Z.sd=new Float64Array(Z.NV);Z.sp=new Int8Array(Z.NV);Z.so=[];Z.sg=[]},
 // une case libre (ou volée à une note moins importante) pour un oscillateur
 place(t,p){const Z=ZIK;let j=-1;for(let i=0;i<Z.NV;i++)if(Z.sf[i]<=t){j=i;break}
  if(j<0){for(let i=0;i<Z.NV;i++)if(Z.sp[i]<p&&(j<0||Z.sp[i]<Z.sp[j]||Z.sp[i]==Z.sp[j]&&Z.sf[i]<Z.sf[j]))j=i;if(j<0)return-1;Z.tait(j,t)}return j},
 tait(j,t){const Z=ZIK,g=Z.sg[j].gain;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.02);Z.so[j].stop(t+.15);Z.sf[j]=t+.15},
 osc(j,t,f,v,e,I,fin,k){const Z=ZIK,o=AC.createOscillator(),g=AC.createGain(),q=g.gain;q.value=0;if(I.w&&!k)o.setPeriodicWave(Z.W[e]);
  if(I.sc){o.frequency.setValueAtTime(f*.985,t);o.frequency.exponentialRampToValueAtTime(f,t+.07)}else o.frequency.value=f;
  q.setValueAtTime(0,t);q.linearRampToValueAtTime(v,t+I.a);q.setTargetAtTime(v*(I.s||0),t+I.a,k||I.k);if(I.s||I.l)q.setTargetAtTime(0,fin-(I.r||.1)*4,I.r||.1);
  o.connect(g).connect(Z.bus);o.start(t);o.stop(fin);Z.so[j]=o;Z.sg[j]=g;Z.sf[j]=fin;Z.sd[j]=t},
 voix(e,t,n,d,v,p){const Z=ZIK,A=AC;
  if(e=='br'||e=='gr'){const s=A.createBufferSource(),g=A.createGain();s.buffer=Z.nb;g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(e=='br'?.007*v:.0035*v,t+(e=='br'?.03:.005));g.gain.setTargetAtTime(0,t+.04,e=='br'?.07:.035);s.connect(g).connect(e=='br'?Z.bf:Z.gf);s.start(t,random()*.6,.4);return}
  const I=Z.I[e],f=440*2**((n-69)/12),fin=t+(I.s||I.l?min(d,I.x||99)+(I.r||.1)*5:I.x),j=Z.place(t,p);if(j<0)return;v*=I.v;
  Z.sp[j]=p;Z.osc(j,t,f,v,e,I,fin);
  if(I.p2){const j2=Z.place(t,p-1);if(j2>=0){Z.sp[j2]=p-1;Z.osc(j2,t,f*I.p2[0],v*I.p2[1],e,I,t+I.p2[2]*7,I.p2[2])}}},
 coupe(t){const Z=ZIK;if(!Z.ok)return;for(let i=0;i<Z.NV;i++)if(Z.sf[i]>t+.15)Z.tait(i,t);Z.etat=0;Z.cur=-1},
 lance(k,t){const Z=ZIK,N=Z.M.length;if(k<0){k=floor(random()*(N-1));if(k>=Z.der)k++}const c=Z.cp(k);Z.der=Z.cur=k;Z.ev=c.ev;Z.du=c.du;Z.i=0;Z.t0=t;Z.etat=1},
 joue(k){if(!AC)return;if(!ZIK.ok)ZIK.init();const n=AC.currentTime;ZIK.coupe(n);ZIK.vu=n;ZIK.lance(k,n+.25)},
 actifs(n){let c=0;for(let i=0;i<ZIK.NV;i++)if(ZIK.sd[i]<=n&&ZIK.sf[i]>n)c++;return c}};
function airNoel(dt){if(!AC||muet||!mus)return;const Z=ZIK;if(!Z.ok)Z.init();const n=AC.currentTime;
 if(n-Z.vu>.5){Z.coupe(n);Z.etat=2;Z.pro=n+(Z.vu<0?3:2.5)} // on revient (mine, menu, onglet) : petit silence puis un nouveau morceau
 Z.vu=n;if(n-Z.vr>.1){Z.vr=n;const g=Z.out.gain;g.cancelScheduledValues(n);g.setTargetAtTime(1,n,.06);g.setTargetAtTime(0,n+.4,.2)} // coupe-circuit : sans nouvel appel, fondu au silence
 if(Z.etat==2&&n>Z.pro-.3)Z.lance(-1,max(Z.pro,n+.05));
 if(Z.etat==1){const E=Z.ev,h=n+Z.AV-Z.t0;while(Z.i<E.length&&E[Z.i][0]<h){const e=E[Z.i++];Z.voix(e[1],max(n,Z.t0+e[0]+(random()-.5)*(e[5]>2?.02:.012)),e[2],e[3],e[4]*(.88+random()*.2),e[5])}
  if(Z.i>=E.length&&n>Z.t0+Z.du){Z.etat=Z.seul?0:2;Z.cur=-1;Z.pro=n+(Z.court?3:20+random()*40)}}
 const a=Z.actifs(n);if(a>Z.max)Z.max=a}

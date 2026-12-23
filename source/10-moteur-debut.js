/* tout le jeu tient dans une fonction : rien n'est posé sur window, la console ne peut pas appeler donne(), save()... */
(()=>{
const $=i=>document.getElementById(i),T=window.THREE,{sin,cos,min,max,abs,PI,hypot,floor,ceil,random}=Math;
let LX=innerWidth,LY=innerHeight,ROT=false;const px=e=>ROT?e.clientY:e.clientX,py=e=>ROT?innerWidth-e.clientX:e.clientY; // écran logique : tourné d’un quart de tour si le téléphone reste en portrait
if(!window.THREE)$('goal').textContent='La 3D n’a pas pu se charger. Vérifie ta connexion et recharge.';

/* ========== RÉGLAGES (à modifier pour équilibrer le jeu) ========== */
const NOM={ble:'blé',oeuf:'œufs',tarte:'tartes',lait:'lait',gateau:'gâteaux'};
const SAC=n=>n<6?[20,35,60,100,160,250][n]:Math.round(250*1.12**(n-5)/10)*10, RAYON=[1.5,2,2.5,3.2];
const SEUILS=[25,100,250,500];while(SEUILS.length<30)SEUILS.push(SEUILS.at(-1)*2); // ventes nécessaires pour chaque palier
const BONUS_PALIER=1.15, BONUS_PUB=1.12, BONUS_ETOILE=2, CAMION=3;
let TANGAGE=.92;let YAW=.52;
/* ========== LES ZONES ========== */
// pm : prix de vente, cm : coûts, pv : coups de base pour récolter, rp : repousse en secondes
// po, fo, va : ingrédients [culture, produit 1] ; pa : ingrédients [produit n°, quantité]
const ZN=[
 {nom:'La plaine',it:['ble','oeuf','tarte','lait','gateau'],prix:[2,5,12,8,28],b:['Poulailler','Boulangerie','Étable','Pâtisserie'],m:'Moissonneur',o:['Faucille','Faux','Tondeuse','Moissonneuse'],ob:'Dégager l’arbre',
  pm:1,cm:1,pv:1,rp:7,po:2,fo:[3,2],va:[3,0],pa:[[0,3],[1,2],[3,2]],t:[.85,1.6,1,2.4],yaw:.52,vent:1,
  h:'#7cc04e',f:'#56b846',terre:'#a4693a',sil:'#935a2f',sable:'#e7c583',bois:['#c98a48','#bd7d3e'],brun:['#7d4526','#96572f'],foin:['#f0b83c','#c98524'],fl:['#fff','#ff8f6b','#ffd84a'],cp:'#2b7fb8',sol:'#fff0cc',fog:'#b9d98a',grain:'#ffd84a',lum:[2.4,1.8]},
 {nom:'Le verger',it:['pomme','miel','jus','confiture','tatin'],prix:[2,6,15,11,34],b:['Ruches','Pressoir','Confiturerie','Salon de thé'],m:'Cueilleur',o:['Cueilloir','Grand cueilloir','Secoueuse','Récolteuse'],ob:'Pousser le rocher',
  pm:2,cm:12,co0:4,pm0:1.5,pv:2,rp:8,po:3,fo:[3,2],va:[3,1],pa:[[0,3],[1,2],[3,2]],t:[1,1.8,1.3,2.7],yaw:-.52,vent:.35,
  h:'#dcb347',f:'#f07c2a',terre:'#8f5a3c',sil:'#7d4b30',sable:'#e6bd83',bois:['#b8744a','#aa683f'],brun:['#6b3a2a','#84492f'],foin:['#e0702c','#8f3f1b'],fl:['#ffd84a','#e2483d','#fff'],cp:'#b9402c',sol:'#ffdcae',fog:'#e3c481',grain:'#e2483d',lum:[2.4,1.7],amb:'#e8792b'},
 {nom:'La forêt d’hiver',it:['sapin','planche','jouet','couronne','cadeau'],prix:[2,7,20,11,52],b:['Scierie','Atelier de jouets','Atelier de couronnes','Emballage cadeau'],m:'Bûcheron',o:['Hache','Grande hache','Tronçonneuse','Abatteuse'],ob:'Casser la glace',
  pm:4.5,cm:130,co0:10,pm0:2.2,pv:3,rp:9,po:3,fo:[2,3],va:[4,0],pa:[[2,2],[1,3],[3,2]],t:[1.1,2,1.4,3],yaw:.52,vent:.25,
  h:'#e6f0f4',f:'#33a070',terre:'#b9a592',sil:'#a8937f',sable:'#cdbda6',bois:['#a9714a','#9b6540'],brun:['#5a3626','#714732'],foin:['#b5794a','#e8eef0'],fl:['#e2483d','#fff','#e2483d'],cp:'#b3263a',sol:'#e6eeff',fog:'#dcebf0',grain:'#3f9a6b',lum:[2,1.75],amb:'#ffffff'},
 {nom:'L’île au cacao',it:['cacao','poudre','tablette','glace','coffret'],prix:[2,7,24,16,62],b:['Torréfacteur','Chocolaterie','Glacier','Confiserie de luxe'],m:'Cueilleur',o:['Machette','Grande machette','Coupe-cabosses','Ramasseuse'],ob:'Dégager la barque',
  pm:10,cm:1500,co0:22,pm0:3.2,pv:4,rp:10,po:3,fo:[4,3],va:[2,2],pa:[[2,2],[1,3],[3,2]],t:[1.2,2.2,1.6,3.2],yaw:-.52,vent:.5,
  h:'#f0dca2',f:'#4cc85a',terre:'#7a4a30',sil:'#693d27',sable:'#d9b477',bois:['#d6a463','#c99653'],brun:['#8a5a34','#a87143'],foin:['#c98a48','#7a4a22'],fl:['#ff5b8a','#ffd84a','#ff8f3b'],cp:'#0f9c94',sol:'#fff4d6',fog:'#bfe6e2',grain:'#c96a2b',lum:[2.6,1.8]},
 {nom:'La mine de cristal',it:['cristal','gemme','bague','lingot','diademe'],prix:[2,9,29,18,80],b:['Taillerie','Bijouterie','Fonderie','Atelier royal'],m:'Mineur',o:['Pioche','Grande pioche','Foreuse','Machine à cristaux'],ob:'Briser le cristal',
  pm:22,cm:18000,co0:45,pm0:4.5,pv:5,rp:11,po:4,fo:[3,3],va:[4,1],pa:[[2,2],[1,3],[3,2]],t:[1.3,2.4,1.8,3.6],yaw:.52,vent:0,
  h:'#6a50a8',f:'#b57bff',terre:'#3c3158',sil:'#32284b',sable:'#8b7ab0',bois:['#8a6d72','#7d6167'],brun:['#40304f','#574469'],foin:['#7f6fa8','#ffc52e'],fl:['#5ff0e0','#ff8ae0','#fff'],cp:'#d18b1f',sol:'#e3d2ff',fog:'#54437c',grain:'#7ff5ea',lum:[2.1,1.75],amb:'#c9fff6'}
];
let Zc=0,Z=ZN[0];
// pads : position, coût de chaque niveau, condition d'apparition
const PADS={
 poules:{x:9.6,z:-1,cout:[30],n:()=>Z.b[0],i:()=>TY[1],s:()=>F.vendu},
 outil:{x:4.4,z:-3.2,cout:[25,100,430],n:()=>Z.o[L.outil+1],i:()=>'outil'+Zc+(L.outil+1),s:()=>L.poules},
 moiss:{x:-3.6,z:.4,cout:[40,80,170,360,720,1400],n:()=>Z.m,i:'moiss',s:()=>L.poules},
 sac:{x:-4.4,z:-3.2,cout:[35,80,190,490,1200],inf:5.20,n:'Sac plus grand',i:'sac',s:()=>L.poules},
 porteur:{x:3.6,z:.4,cout:[75,160,340,720,1500],n:'Livreur',i:'porteur',s:()=>L.moiss},
 four:{x:-9.6,z:-1,cout:[160],n:()=>Z.b[1],i:()=>TY[2],s:()=>L.moiss},
 upPoules:{x:9.8,z:-1,cout:[110,320,890],n:()=>Z.b[0]+' : vitesse',i:()=>TY[1],s:()=>L.porteur},
 bottes:{x:7,z:-3.6,cout:[65,190,530,4000,30000,150000],glob:1,n:'Vitesse',i:'bottes',s:()=>L.four},
 pub:{x:6.6,z:.6,cout:[240,530,1200,2800,5900,11000],inf:1.81,n:'Prix +12 %',i:'cash',s:()=>L.four},
 compta:{x:-6.8,z:-1.4,cout:[290],n:'Comptable',i:'compta',s:()=>L.four},
 upFour:{x:-10.2,z:3.6,cout:[270,720,1800],n:()=>Z.b[1]+' : vitesse',i:()=>TY[2],s:()=>L.four},
 equipe:{x:0,z:-2.9,cout:[360,890,2000],inf:2.56,n:'Équipe de choc',i:'moiss',s:()=>L.compta},
 arbre:{x:0,z:-19.4,cout:[530],n:()=>Z.ob,i:()=>'arbre'+Zc,s:()=>L.four},
 vaches:{x:7,z:-28.5,cout:[630],n:()=>Z.b[2],i:()=>TY[3],s:()=>L.arbre},
 patis:{x:-7,z:-28.5,cout:[1600],n:()=>Z.b[3],i:()=>TY[4],s:()=>L.vaches},
 upVaches:{x:7,z:-25,cout:[720,1600,3500],n:()=>Z.b[2]+' : vitesse',i:()=>TY[3],s:()=>L.vaches},
 upPatis:{x:-7,z:-24.2,cout:[2400,5500],n:()=>Z.b[3]+' : vitesse',i:()=>TY[4],s:()=>L.patis},
 statue:{x:0,z:-29,cout:[10000,20000,40000],n:'Statue en or',i:()=>'statue'+Zc,s:()=>L.patis},
 caisse:{x:0,z:.2,cout:[110,360,1200,4100,11000],inf:2.28,n:'Grosses commandes',i:'client',s:()=>L.porteur},
 quai:{x:10.3,z:3.1,cout:[130],n:'Quai camion',i:'camion',s:()=>L.porteur},
 tapOeuf:{x:10,z:-5.3,cout:[220],n:()=>'Tapis : '+NOM[TY[1]],i:'tapis',s:()=>L.upPoules},
 engrais:{x:10,z:-5.3,cout:[270,890,3000],inf:2.83,n:'Récolte +1',i:()=>TY[0],s:()=>L.tapOeuf},
 tapTarte:{x:-10,z:-5.5,cout:[430],n:()=>'Tapis : '+NOM[TY[2]],i:'tapis',s:()=>L.compta},
 tapLait:{x:8.4,z:-33.2,cout:[1100],n:()=>'Tapis : '+NOM[TY[3]],i:'tapis',s:()=>L.vaches},
 tapGateau:{x:-5.5,z:-33.9,cout:[3000],n:()=>'Tapis : '+NOM[TY[4]],i:'tapis',s:()=>L.patis},
 cariste:{x:-7.1,z:-4,cout:[350,1800],n:'Responsable du quai',i:'cariste',s:()=>L.quai},
 pause:{x:-6.9,z:-1.05,cout:[430,3000,20000],n:'Salle de pause',i:'cafe',s:()=>L.compta},
 region:{x:0,z:-25.2,cout:[20000],n:()=>'Vers '+ZN[Zc+1].nom,i:()=>'statue'+(Zc+1),s:()=>L.statue&&Zc<4}
};

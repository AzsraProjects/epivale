/* ================================================================== */
const L={};for(const k in PADS){L[k]=0;PADS[k].id=k;PADS[k].paye=0}
const F={vendu:0,recolte:0,livre:0,encaisse:0,fini:0,et:0,v:{}};
const REGC=[5e5,8e6,1.2e8,2e9],durci=c=>c<=100?c:c*min(9,(c/100)**.46);const cout=(a,n=L[a.id])=>{if(a.id=='region')return n>0||!REGC[Zc]?null:Math.round(REGC[Zc]*remP());const c=a.cout,b=c[n]??(a.inf?c.at(-1)*a.inf**(n-c.length+1):null);return b==null?null:ceil(durci(b)*(a.glob?1:Z.cm))};

/* ---- moteur ---- */
{const C=T.ShaderChunk,k1='shadowmap_pars_fragment',a1='shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );';C[k1]=C[k1].replace(a1,'vec2 tz = 1. / shadowMapSize, uvs = shadowCoord.xy * shadowMapSize - .5, fr = fract( uvs ), ba = ( floor( uvs ) + .5 ) * tz; shadow = mix( mix( texture2DCompare( shadowMap, ba, shadowCoord.z ), texture2DCompare( shadowMap, ba + vec2( tz.x, 0. ), shadowCoord.z ), fr.x ), mix( texture2DCompare( shadowMap, ba + vec2( 0., tz.y ), shadowCoord.z ), texture2DCompare( shadowMap, ba + tz, shadowCoord.z ), fr.x ), fr.y );')}
{const C=T.ShaderChunk,k='lights_fragment_begin',i=C[k].indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),j=C[k].indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )',i);if(i>0&&j>i)C[k]=C[k].slice(0,i)+`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
 {
 getDirectionalLightInfo( directionalLights[ 0 ], directLight );
 #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
 if ( receiveShadow ) {
  DirectionalLightShadow oa = directionalLightShadows[ 0 ];
  float om = getShadow( directionalShadowMap[ 0 ], oa.shadowMapSize, oa.shadowBias, oa.shadowRadius, vDirectionalShadowCoord[ 0 ] );
  #ifdef CUBES
  if ( vI < .5 )
  #endif
  { DirectionalLightShadow ob = directionalLightShadows[ 1 ]; om *= getShadow( directionalShadowMap[ 1 ], ob.shadowMapSize, ob.shadowBias, ob.shadowRadius, vDirectionalShadowCoord[ 1 ] ); }
  directLight.color *= om;
 }
 #endif
 #ifdef CUBES
 if ( uNu > 0. ) { vec2 np = floor( vW.xz * 2.5 ) / 2.5 * .075 + vec2( uL * .035, uL * .012 ); float nu = nN( np ) * .68 + nN( np * 2.7 + 5. ) * .32; directLight.color *= 1. - uNu * smoothstep( .5, .62, nu ); }
 #endif
 RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
 }
#endif
`+C[k].slice(j)}
{const C=T.ShaderChunk,a='float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',k='lights_lambert_pars_fragment';if(C[k].includes(a))C[k]=C[k].replace(a,'float dotNL = saturate( dot( geometryNormal, directLight.direction ) * .82 + .18 ); dotNL = mix( dotNL, dotNL * dotNL * ( 3. - 2. * dotNL ), .55 );');
 const L=T.ShaderLib.lambert,b='#include <opaque_fragment>';L.fragmentShader=L.fragmentShader.replace(b,'{ float bd = 1. - saturate( dot( normalize( normal ), normalize( vViewPosition ) ) ); outgoingLight += diffuseColor.rgb * vec3( 1., .93, .8 ) * bd * bd * bd * .55 * ( .25 + .75 * saturate( dot( outgoingLight, vec3( .4 ) ) ) ); float lu = dot( outgoingLight, vec3( .2126, .7152, .0722 ) ); outgoingLight = max( vec3( 0. ), mix( vec3( lu ), outgoingLight, 1.09 ) ); float hx = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) ); if( hx > .8 ) outgoingLight *= ( .8 + .22 * ( 1. - exp( -( hx - .8 ) / .4 ) ) ) / hx; }\n'+b)}
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,alpha:true,powerPreference:'high-performance'});
/* ombres douces (essai, interrupteur du menu) : filtrage PCF au lieu d'ombres nettes. Changer de type demande de recompiler les matériaux, d'où un rechargement */
const OMB=(()=>{try{return localStorage.getItem('epivale-voxel-1-omb')=='1'}catch(e){return false}})();
ren.shadowMap.enabled=true;ren.shadowMap.type=OMB?T.PCFShadowMap:T.BasicShadowMap;ren.shadowMap.autoUpdate=false;let QL=0;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,1,120);
const hemi=new T.HemisphereLight(0xfff7e0,0x9a7a45,1.8),sun=new T.DirectionalLight(0xfff0cc,2.4);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0012;sun.shadow.normalBias=.04;
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-26,near:1,far:110});
const sunB=new T.DirectionalLight(0xffffff,0);sunB.castShadow=true;sunB.shadow.mapSize.set(1536,1536);sunB.shadow.bias=-.0012;sunB.shadow.normalBias=.04;Object.assign(sunB.shadow.camera,{left:-17,right:17,top:19,bottom:-15,near:1,far:110});sun.shadow.autoUpdate=sunB.shadow.autoUpdate=false;
if(OMB){sun.shadow.radius=3;sunB.shadow.radius=2}
sc.add(hemi,sun,sun.target,sunB,sunB.target);
/* direction du soleil selon l'heure : il se lève à gauche, se couche à droite, et les ombres s'allongent */
const DS=new T.Vector3(-11,24,9),DA=new T.Vector3(0,1,0),PA0=new T.Vector3(1e9,0,0),oX=new T.Vector3(),oY=new T.Vector3(),cib=new T.WebGLRenderTarget(1,1),camV=new T.PerspectiveCamera(1,1,1,2);camV.position.set(0,900,0);camV.lookAt(0,1000,1);
function soleil(h){const j=h>=6&&h<20,u=j?(h-6)/14:((h+4)%24)/10,x=(j?-1:1)*cos(u*PI);DS.set(x*17,j?10.5+15*sin(u*PI):10.5+12*sin(u*PI),j?10:11).normalize()}
// la carte d'ombre avance par pixels entiers, sinon les bords tremblent quand on marche
function pose0(l,x,z,D){const c=l.shadow.camera,e=(c.right-c.left)/l.shadow.mapSize.x;oX.set(0,1,0).cross(D).normalize();oY.copy(D).cross(oX);uOX.value.copy(oX);uOY.value.copy(oY);const a=Math.round((x*oX.x+z*oX.z)/e)*e,b=Math.round((x*oY.x+z*oY.z)/e)*e,d=x*D.x+z*D.z;l.target.position.set(0,0,0).addScaledVector(oX,a).addScaledVector(oY,b).addScaledVector(D,d);l.position.copy(l.target.position).addScaledVector(D,48)}
let sigO='',tO=0,dynO=null;const vive=m=>{for(let q=m;q;q=q.parent)if(q==camion||q.pop||q.mv||q.ailes||q.vive)return true;return false};
function ombres(dt){if(MI.on)return;soleil(DO.h);let refait=DA.dot(DS)<(QL>1?.9994:.99994)||hypot(CP.x-PA0.x,CP.z-PA0.z)>5;
 if((tO-=dt)<=0||refait){tO=.4;let n=0,s=0;sc.traverseVisible(m=>{if(m.isMesh&&!m.isInstancedMesh&&(m.castShadow||m.fige)){if(m.castShadow&&!m.fige&&!vive(m)){m.fige=1;refait=true}if(m.fige){n++;s+=m.id}}});const g=n+'|'+s;if(g!=sigO){sigO=g;refait=true}}
 if(refait){PA0.set(CP.x,0,CP.z);DA.copy(DS);pose0(sun,CP.x,CP.z,DS);const c=[],d=[];sc.traverseVisible(m=>{if(!m.isMesh)return;if(m.fige){m.castShadow=true;c.push(m)}else if(m.isInstancedMesh||m.castShadow)d.push(m)});for(const m of d)m.visible=false;
  sun.shadow.needsUpdate=true;sunB.shadow.needsUpdate=false;ren.shadowMap.needsUpdate=true;ren.setRenderTarget(cib);ren.render(sc,camV);ren.setRenderTarget(null);for(const m of d)m.visible=true;for(const m of c)m.castShadow=false}
 else{const p=sun.target.position;sun.position.copy(p).addScaledVector(DA,48)}
 pose0(sunB,CP.x,CP.z,DA);sunB.shadow.needsUpdate=true;ren.shadowMap.needsUpdate=true}
const mat=new T.MeshLambertMaterial({vertexColors:true});
const col=new T.Color(),M=new T.Matrix4(),M2=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),W=new T.Vector3();

/* ---- formes : tout est fusionné avec couleurs par sommet ---- */
const box=new T.BoxGeometry(1,1,1),sph=new T.SphereGeometry(.5,14,10),ico=new T.IcosahedronGeometry(.5,1),cyl=new T.CylinderGeometry(.5,.5,1,12),cyl6=new T.CylinderGeometry(.5,.5,1,5),grn=new T.SphereGeometry(.5,6,4),cone=new T.ConeGeometry(.5,1,12),dome=new T.SphereGeometry(.5,14,7,0,PI*2,0,PI/2),tor=new T.TorusGeometry(.5,.07,6,16,PI*1.25);
const rbox=(()=>{const s=new T.Shape(),r=.12,a=.5;s.moveTo(-a+r,-a);s.lineTo(a-r,-a);s.quadraticCurveTo(a,-a,a,-a+r);s.lineTo(a,a-r);s.quadraticCurveTo(a,a,a-r,a);s.lineTo(-a+r,a);s.quadraticCurveTo(-a,a,-a,a-r);s.lineTo(-a,-a+r);s.quadraticCurveTo(-a,-a,-a+r,-a);const g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:3});g.translate(0,0,-.5);g.rotateX(PI/2);return g})();
// p(forme,couleur,x,y,z,sx,sy,sz,rx,ry,rz)
const p=(g,c,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>({g,c,m:new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz))});
const FIN={bx:null,i0:null};

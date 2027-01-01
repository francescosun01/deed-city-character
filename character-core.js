// Matériau de peau et liaison commune aux squelettes Three.js des deux bases.
// Les éventuels effets de l’application hôte sont injectés séparément.
export function peauBase(s,SX,extras=''){
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 base0;varying vec3 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=base0;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vB;uniform vec3 uL;uniform float uJ,uR,uG;uniform vec4 uF,uB;').replace('#include <color_fragment>',`#include <color_fragment>
 {float x=abs(vB.x)*1000.,y=vB.y*1000.;float u=clamp(x/26.2,0.,1.);
 float h=mix(${SX==='homme'?'1476.2':'1477.2'}+.6*smoothstep(0.,6.5,x),1465.2,smoothstep(.28,1.,u)),b=mix(1453.6,1464.6,pow(u,2.6)),f=max(fwidth(y),2.15);
 float l=smoothstep(b-f,b+f,y)*(1.-smoothstep(h-f,h+f,y))*(1.-smoothstep(21.3,27.0,x))*step(125.,vB.z*1000.);
 float haut=smoothstep(1465.6,1467.6,y);
 diffuseColor.rgb=mix(diffuseColor.rgb,vColor*uL*mix(vec3(.65,.165,.135),vec3(.415,.091,.065),haut),l*${SX==='homme'?'.72':'.85'});
 float fente=exp(-pow((y-mix(1466.9,1465.0,smoothstep(.2,1.,u)))/1.53,2.))*(1.-smoothstep(21.,27.2,x))*step(125.,vB.z*1000.);diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.212,.155),fente);
 float r=exp(-pow((x-41.)/15.,2.)-pow((y-1500.)/13.,2.))*step(80.,vB.z*1000.);diffuseColor.rgb*=mix(vec3(1.),vec3(1.02,.876,.797),r*(.60+uJ));diffuseColor.rgb*=mix(vec3(1.),vec3(.98,.80,.72),exp(-pow((x-33.)/13.,2.)-pow((y-1523.)/4.5,2.))*step(100.,vB.z*1000.)*.38);
 float n=exp(-pow(x/12.,2.)-pow((y-1503.)/9.,2.))*step(135.,vB.z*1000.);diffuseColor.rgb*=mix(vec3(1.),vec3(1.02,.88,.82),n*.30);
${extras} diffuseColor.rgb*=mix(vec3(1.),vec3(.20,.10,.075),exp(-pow((x-9.6)/3.4,2.)-pow((y-1496.6)/1.7,2.))*step(141.,vB.z*1000.)*.9);
 ${SX==='homme'?'float dA=distance(vec2(abs(vB.x),vB.y),vec2(.1127,1.1845))*1000.;diffuseColor.rgb*=mix(vec3(.80,.62,.60),vec3(1.),max(smoothstep(5.,9.5,dA),step(vB.z,0.)));':''}
 float dO=distance(vec3(abs(vB.x),vB.yz),vec3(.0329,1.5344,.1215))*1000.;diffuseColor.rgb*=mix(vec3(.70,.49,.39),vec3(1.),max(smoothstep(11.9,15.2,dO),step(vB.z,.1215)));}`);
}
export function lier(T,objet,squelette,detache=false){
  objet.frustumCulled=false;
  objet.bind(squelette,new T.Matrix4());
  objet.bindMode=detache?'detached':'attached';
  return objet;
}

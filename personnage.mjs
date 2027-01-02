import {peauBase,lier,suiviRegard} from './character-core.js';
import * as T from 'three';
export const version='0.1.0-preview.14';
const types={Float32Array,Uint16Array,Int16Array};
const bases=['homme','femme'];
const fini=Number.isFinite;
const verifier=(ok,texte)=>{if(!ok)throw new Error(texte)};
const matrice=()=>new T.Matrix4();
// [sommets, indices, teinte du jeu, côté] dans l’ordre des surfaces approuvées.
const coupes={
  homme:[[17130,65400,0x6c3316,0],[39027,131748,0x703517,2]],
  femme:[[41768,223152,0x6c3316,0]]
};
export const octetsCoupe=sexe=>coupes[sexe].reduce((n,[v,i])=>n+12*v+2*i,0);
// Copie pour les contrôles de fabrication, sans exposer de tableau modifiable.
export const surfacesCoiffure=sexe=>coupes[sexe].map(ligne=>ligne.slice());
function coiffureBase(sexe,donnees){
  verifier(donnees.byteLength===octetsCoupe(sexe),'Coiffure incompatible');
  const modele=new T.Group();
  modele.scale.setScalar(.25);
  modele.name='coiffure-base';
  let p=donnees.byteOffset;
  function attribut(Type,n,k,normalise=true){
    const t=new Type(donnees.buffer,p,n*k);p+=t.byteLength;
    return new T.BufferAttribute(t,k,normalise);
  }
  for(const [v,i,color,side] of coupes[sexe]){
    const g=new T.BufferGeometry();
    g.setAttribute('position',attribut(Int16Array,v,3));
    g.setAttribute('normal',attribut(Int8Array,v,3));
    g.setAttribute('color',attribut(Uint8Array,v,3));
    g.setIndex(attribut(Uint16Array,i,1,false));
    const m=new T.MeshLambertMaterial({color,side,vertexColors:true});
    m.color.multiplyScalar(1.25);
    verifier(g.index.array.every(k=>k<v),'Indice de coiffure incorrect');
    const meche=new T.Mesh(g,m);
    meche.name='coiffure';
    modele.add(meche);
  }
  return modele;
}
function lireMatrice(m,tab,indice,pas,f){
  const e=m.elements;
  for(let j=0;j<16;j++)e[j]=tab[indice+j]+(tab[indice+j+pas]-tab[indice+j])*f;
}
function verifierHabillage(g){
  const {position,normal,skinIndex,skinWeight}=g?.attributes||{};
  verifier(position?.count>0&&position.itemSize===3&&normal?.count===position.count&&normal.itemSize===3,'Positions et normales requises');
  for(const a of [skinIndex,skinWeight])verifier(a?.count===position.count&&a.itemSize===4&&!a.normalized,'Quatre influences requises');
  for(let i=0;i<position.count;i++){
    let somme=0;
    for(let j=0;j<4;j++){
      const n=skinIndex.getComponent(i,j),p=skinWeight.getComponent(i,j);
      verifier(Number.isInteger(n)&&n>=0&&n<29&&fini(p)&&p>=0,'Influence invalide');somme+=p;
    }
    verifier(Math.abs(somme-1)<.001,'Poids non normalisés');
  }
}
// Compile once per direction sheet. A cue is a relative rotation over a
// continuous excerpt. The underlying action clock and foot contacts stay intact.
function compiler(plan,limite){
  function exiger(condition,code){
    if(!condition)throw Object.assign(new RangeError(code),{code});
  }
  function champs(o,noms){
    exiger(o!==null&&typeof o==='object'&&Object.getPrototypeOf(o)===Object.prototype&&
      Reflect.ownKeys(o).length===noms.length&&noms.every(n=>{
        const d=Object.getOwnPropertyDescriptor(o,n);
        return d?.enumerable&&Object.hasOwn(d,'value');
      }),'PLAN_INVALIDE');
  }
  champs(plan,['debut','fin','gestes']);
  const {debut,fin,gestes}=plan;
  exiger(fini(debut)&&fini(fin)&&debut>=0&&fin<=limite&&fin>debut,'EXTRAIT_INVALIDE');
  exiger(Array.isArray(gestes)&&gestes.length<=32,'PLAN_INVALIDE');
  const pistes=[[],[]];
  for(let i=0;i<gestes.length;i++){
    const g=Object.getOwnPropertyDescriptor(gestes,i)?.value;
    champs(g,['action','a','duree','angle']);
    const {action,a,duree,angle}=g;
    exiger(action==='tournerTete'||action==='inclinerTete','ACTION_INCONNUE');
    const axe=action==='tournerTete'?0:1;
    exiger(fini(angle)&&Math.abs(angle)<=(axe?15:30),'ANGLE_INVALIDE');
    exiger(fini(a)&&fini(duree)&&a>=0&&duree>=.35+.015*Math.abs(angle)&&
      a+duree<=fin-debut+1e-9,'TEMPS_INVALIDE');
    const piste=pistes[axe];
    exiger(!piste.length||a>=piste[piste.length-1].fin-1e-9,'CONFLIT_AXE');
    piste.push({a,fin:a+duree,rampe:Math.min(duree*.5,.48),angle:angle*Math.PI/180});
  }
  return {debut,fin,pistes};
}

function angleAuTemps(piste,t){
  for(let i=0;i<piste.length;i++){
    const g=piste[i];
    if(t<=g.a)return 0;
    if(t>=g.fin)continue;
    const u=Math.min(1,(t-g.a)/g.rampe,(g.fin-t)/g.rampe);
    // Zero speed and acceleration at both ends, including a held pose.
    return g.angle*u*u*u*(10+u*(6*u-15));
  }
  return 0;
}

export async function charger(sexe,{base=new URL('./modeles/',import.meta.url),signal}={}){
  verifier(bases.includes(sexe),'Base inconnue');
  const r=await fetch(new URL(sexe+'.bin',base),{signal});
  verifier(r.ok,'Chargement impossible '+r.status);
  return creer(await r.arrayBuffer(),sexe);
}
// Les poses, corrections et formes proviennent du même mannequin animé.
// Les matrices restent en repère personnage pour conserver les contrôles de torsion.
export function creer(buffer,sexe){
  const n=new DataView(buffer).getUint32(0,true);
  verifier(n%4===0&&n>0&&n<200000,'En-tête incorrect');
  const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,n)));
  const {format,hz,nb,surfaces}=meta;
  verifier(format===1&&bases.includes(sexe)&&meta.sexe===sexe&&(nb===870||nb===1860)&&hz===30,'Base incompatible');
  function lire([offset,len,type]){
    verifier(Object.hasOwn(types,type)&&Number.isInteger(offset)&&offset>=0&&Number.isInteger(len)&&len>0,'Bloc incorrect');
    return new types[type](buffer,n+4+offset,len);
  }
  // Champ facultatif pour lire aussi les deux premières préversions.
  let base=null,remplacements=0;
  if(Object.hasOwn(meta,'coiffure')){
    const bloc=meta.coiffure;
    verifier(Array.isArray(bloc)&&bloc.length===3&&bloc[2]==='Uint8Array'&&
      Number.isSafeInteger(bloc[0])&&bloc[0]>=0&&bloc[0]%4===0&&
      bloc[1]===octetsCoupe(sexe)&&n+4+bloc[0]+bloc[1]===buffer.byteLength,'Bloc de coiffure incorrect');
    base=coiffureBase(sexe,new Uint8Array(buffer,n+4+bloc[0],bloc[1]));
  }
  const inv=lire(meta.inv),pistes=lire(meta.pistes),racine=lire(meta.racine);
  const objet=new T.Group(),centre=new T.Group();
  objet.add(centre);centre.matrixAutoUpdate=false;
  const os=Array.from({length:29},(_,i)=>{
    const b=new T.Bone();b.matrixAutoUpdate=false;b.name='joint-'+i;centre.add(b);return b;
  });
  const inverses=os.map((_,i)=>matrice().fromArray(inv,i*16));
  const repos=inverses.map(m=>m.clone().invert());
  const squelette=new T.Skeleton(os,inverses);
  const regard=suiviRegard(T,sexe==='femme'),rigides=[],neutre=matrice();
  const formes=[],gestes=[],teintes={peau:[],iris:[],maillot:[]},proprietes=[],ajouts=new Set();
  const attribut=(v,k)=>new T.BufferAttribute(lire(v),k.startsWith('skin')?4:3);
  for(const s of surfaces){
    const g=new T.BufferGeometry();
    for(const [k,v] of Object.entries(s.geo))g.setAttribute(k,attribut(v,k));
    g.setIndex(new T.BufferAttribute(lire(s.I),1));
    for(const args of s.groupes)g.addGroup(...args);
    for(const [k,v] of Object.entries(s.morph))g.morphAttributes[k]=v.map(x=>attribut(x,k));
    g.morphTargetsRelative=s.relatif;
    const mats=s.teintes.map(([color,vertexColors,simple,side],j)=>{
      const Mat=simple?T.MeshBasicMaterial:T.MeshLambertMaterial;
      const m=new Mat({color,vertexColors,side});
      if(s.geo.base0){
        const uL={value:new T.Vector3().fromArray(meta.levres)};
        m.customProgramCacheKey=()=>'peau-'+sexe;
        m.onBeforeCompile=shader=>{
          shader.uniforms.uL=uL;shader.uniforms.uJ={value:0};peauBase(shader,sexe);
        };
      }
      if(j===0&&['main','corps','visage'].includes(s.role))teintes.peau.push(m);
      else teintes[s.role]?.push(m);
      return m;
    });
    const Objet=s.matrice?T.Mesh:T.SkinnedMesh;
    const o=new Objet(g,mats.length===1?mats[0]:mats);
    o.name=s.role;o.frustumCulled=false;o.matrixAutoUpdate=false;
    centre.add(o);proprietes.push(g,...mats);
    if(o.isSkinnedMesh)lier(T,o,squelette);
    const expr=s.expressions&&lire(s.expressions),mat=s.matrice&&lire(s.matrice);
    if(s.formes){
      const p=g.attributes.position;
      p.array=p.array.slice();
      formes.push({p,base:p.array.slice(),variantes:Object.entries(s.formes).map(([k,v])=>[k,lire(v)])});
    }
    const doigts=s.doigts?[]:null;
    if(doigts)for(const [i,v] of s.doigts){
      const cle=Number.isInteger(v);
      verifier(!cle||(nb===1860&&v>=0&&v<doigts.length),'Référence de main inconnue');
      const positions=cle?doigts[v][1]:lire(v);
      verifier(positions instanceof Int16Array&&positions.length===g.attributes.position.array.length,'Pose de main invalide');
      doigts.push([i,positions]);
    }
    if(mat&&s.role!=='main')rigides.push(o);
    let dernier=-1;
    if(doigts){
      g.attributes.position.array=g.attributes.position.array.slice();
      g.attributes.normal.array=g.attributes.normal.array.slice();
    }
    if(expr||mat||doigts)gestes.push((i,f)=>{
      if(mat)lireMatrice(o.matrix,mat,i*16,16,f);
      if(expr){
        const w=o.morphTargetInfluences;
        for(let j=0;j<w.length;j++){
          const k=i*w.length+j;w[j]=expr[k]+f*(expr[k+w.length]-expr[k]);
        }
      }
      if(doigts){
        let k=0;
        while(k+1<doigts.length&&doigts[k+1][0]<=i)k++;
        const a=doigts[k][1],suivant=doigts[k+1];
        const dense=nb===1860;
        const b=suivant&&(dense||suivant[0]===i+1)?suivant[1]:a;
        const u=dense&&suivant?(i+f-doigts[k][0])/(suivant[0]-doigts[k][0]):f;
        if(dernier===k&&a===b)return;
        dernier=a===b?k:-1;
        const p=g.attributes.position;
        for(let j=0;j<a.length;j++)p.array[j]=(a[j]+(b[j]-a[j])*u)*1e-5;
        p.needsUpdate=true;g.computeVertexNormals();
      }
    });
  }
  if(base){
    os[6].add(base);
    for(const o of base.children)proprietes.push(o.geometry,o.material);
  }
  const compatibilite='corps-'+format+'-'+sexe;
  const profil={nez:0,machoire:0,taille:0,hauteur:1};
  let ferme=false;
  function personnaliser(options){
    verifier(!ferme,'Personnage libéré');
    for(const [k,v] of Object.entries(options)){
      if(Object.hasOwn(teintes,k))verifier(/^#[0-9a-f]{6}$/i.test(v),'Couleur attendue');
      else verifier(Object.hasOwn(profil,k)&&fini(v)&&(k==='hauteur'?v>=.9&&v<=1.1:v>=0&&v<=1),'Paramètre invalide '+k);
    }
    for(const [k,v] of Object.entries(options)){
      if(Object.hasOwn(teintes,k))teintes[k].forEach(m=>m.color.set(v));else profil[k]=v;
    }
    objet.scale.setScalar(profil.hauteur);
    for(const {p,base,variantes} of formes){
      p.array.set(base);
      for(const [k,v] of variantes)if(profil[k])for(let i=0;i<v.length;i++)p.array[i]+=v[i]*profil[k];
      p.needsUpdate=true;
    }
  }
  let instant=-1;
  // Call after sampling the pose, with a world-space camera position.
  // Never accumulate a correction when seeking or rendering twice.
  function regarder(point){
    if(ferme||instant<0||nb!==1860)return;
    const t=instant;instant=-1;
    if(!regard(t,point,centre.matrixWorld,neutre.multiplyMatrices(os[6].matrix,inverses[6])))return;
    os[6].matrix.premultiply(regard.tete);
    os[5].matrix.premultiply(regard.cou);
    let n=0;
    for(const o of rigides){
      if(o.name==='iris'||o.name==='reflet')o.matrix.premultiply(regard.iris[n++>>1]);
      o.matrix.premultiply(regard.tete);
    }
    centre.updateMatrixWorld(true);
  }
  function echantillon(t,deplacement){
    const x=((t*hz)%nb+nb)%nb,i=Math.floor(x),f=x-i;
    lireMatrice(centre.matrix,racine,i*16,16,f);
    if(!deplacement)centre.matrix.elements[12]=0;
    for(let j=0;j<os.length;j++){
      lireMatrice(os[j].matrix,pistes,(i*29+j)*16,29*16,f);
      os[j].matrix.multiply(repos[j]);
    }
    for(const fn of gestes)fn(i,f);
    centre.matrixWorldNeedsUpdate=true;
    instant=x/hz;
  }
  function animer(t,{deplacement=false,cible=null}={}){
    verifier(!ferme&&fini(t),'Temps invalide');
    echantillon(t,deplacement);
    objet.updateWorldMatrix(true,true);
    if(cible)regarder(cible);
  }
  function composer(plan){
    verifier(!ferme,'Personnage libéré');
    const {debut,fin,pistes}=compiler(plan,nb/hz);
    const duree=fin-debut;
    const angles=new T.Euler(),tete=matrice(),inverse=matrice(),delta=matrice(),tmp=matrice();
    // Work in the sampled head frame. Rotate about the cervical pivots
    // in the bind pose, not the character origin. Keep face parts in sync.
    const translation=matrice();
    const bas=new T.Vector3().setFromMatrixPosition(repos[5]);
    const haut=bas.clone().lerp(new T.Vector3().setFromMatrixPosition(repos[6]),.4);
    function rotation(p,x,y){
      tmp.makeRotationFromEuler(angles.set(x,y,0,'YXZ'));
      delta.copy(tete).multiply(translation.makeTranslation(p.x,p.y,p.z))
        .multiply(tmp).multiply(translation.makeTranslation(-p.x,-p.y,-p.z))
        .multiply(inverse);
    }
    function jouer(t){
      verifier(!ferme&&fini(t),'Temps invalide');
      const temps=Math.min(duree,Math.max(0,t));
      const y=angleAuTemps(pistes[0],temps),x=angleAuTemps(pistes[1],temps);
      echantillon(temps===duree?fin:debut+temps,true);
      if(x||y){
        tete.multiplyMatrices(os[6].matrix,inverses[6]);
        inverse.copy(tete).invert();
        rotation(bas,x*.46,y*.46);
        os[5].matrix.premultiply(delta);
        rotation(haut,x,y);
        os[6].matrix.premultiply(delta);
        for(let i=0;i<rigides.length;i++)rigides[i].matrix.premultiply(delta);
      }
      instant=-1;
      objet.updateWorldMatrix(true,true);
      return t<0?'avant':t>=duree?'termine':'enCours';
    }
    return Object.freeze({duree,jouer});
  }

  function ajouter({type,corps,modele}){
    verifier(!ferme&&corps===compatibilite,'Compatibilité de corps requise');
    verifier(modele?.isObject3D&&!modele.parent&&modele!==objet,'Objet libre requis');
    if(type==='coiffure'){
      os[6].add(modele);
      if(base){remplacements++;base.visible=false}
    }else{
      verifier(type==='vetement'&&modele.isSkinnedMesh,'Vêtement articulé attendu');
      verifier(modele.position.lengthSq()===0&&modele.quaternion.equals(new T.Quaternion())&&modele.scale.equals(new T.Vector3(1,1,1)),'Appliquer les transformations avant export');
      verifierHabillage(modele.geometry);
      lier(T,modele,squelette);centre.add(modele);
    }
    const retirer=()=>{
      if(!ajouts.delete(retirer))return;
      modele.removeFromParent();
      if(type==='coiffure'&&base&&--remplacements===0)base.visible=true;
    };
    ajouts.add(retirer);return retirer;
  }
  function liberer(){
    if(ferme)return;
    ferme=true;
    for(const fn of ajouts)fn();
    base?.removeFromParent();
    objet.removeFromParent();squelette.dispose();
    for(const item of proprietes)item.dispose();
  }
  animer(nb===1860?14.58:10.5);
  return {objet,sexe,compatibilite,squelette,duree:nb/hz,animer,composer,regarder,personnaliser,ajouter,liberer};
}

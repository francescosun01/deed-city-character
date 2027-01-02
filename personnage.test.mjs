import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {charger,creer,version} from './personnage.mjs';
function ouvrir(s){
  const b=gunzipSync(readFileSync(new URL('./modeles/'+s+'.bin.gz',import.meta.url)));
  return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);
}
test('version et sélection limitée aux deux bases',async()=>{
  assert.equal(version,JSON.parse(readFileSync(new URL('./package.json',import.meta.url))).version);
  await assert.rejects(charger('autre'),/inconnue/);
  assert.throws(()=>creer(ouvrir('homme'),'femme'),/incompatible/);
});
for(const sexe of ['homme','femme']){
  test(sexe+' • surfaces et boucle animée entière',()=>{
    const a=creer(ouvrir(sexe),sexe),sk=a.squelette;
    assert.equal(sk.bones.length,29);assert.equal(a.duree,62);
    const parties=[];
    a.objet.traverse(o=>{if(o.isMesh){
      parties.push(o.name);
      const g=o.geometry,taille=g.getAttribute('position').count;
      assert.equal(new Set(g.index.array).size,taille);
      for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite));
      if(o.isSkinnedMesh)assert.ok(g.attributes.skinIndex.array.every(j=>j<29));
    }});
    assert.deepEqual(parties,[...Array(sexe==='homme'?2:1).fill('coiffure'),'dents','sclerotique','iris','reflet','iris','reflet','sourcils','cils','corps','visage','maillot',...(sexe==='homme'?[]:['maillot']), 'main','main']);
    const lire=t=>{a.animer(t,{deplacement:true});sk.update();return sk.boneMatrices.slice()};
    const debut=lire(0);
    for(let i=0;i<a.duree*30;i++)assert.ok(lire((i+.5)/30).every(Number.isFinite));
    assert.deepEqual(lire(a.duree),debut);
    assert.deepEqual(lire(-1),lire(a.duree-1));
    assert.notDeepEqual(lire(14.58),lire(4.5));
    const main=a.objet.getObjectByName('main').geometry.attributes.position;
    const relache=main.array.slice();a.animer(27.5);assert.notDeepEqual(main.array,relache);
    a.animer(14.58);
    const dims=new T.Box3().setFromObject(a.objet,true).getSize(new T.Vector3());
    assert.ok(dims.y>1.65&&dims.y<1.90&&dims.x<.7&&dims.z<.5);
    a.liberer();assert.throws(()=>a.animer(0));a.liberer();
  });
  test(sexe+' • morphologie réversible et indépendante',()=>{
    const buf=ouvrir(sexe),a=creer(buf,sexe),b=creer(buf,sexe);
    const points=(a,k)=>a.objet.getObjectByName(k).geometry.attributes.position.array;
    assert.throws(()=>a.personnaliser({taille:2}));
    a.personnaliser({nez:.8,machoire:.5,taille:.6,peau:'#aa7744',iris:'#778899',maillot:'#3399ff'});
    for(const k of ['visage','corps','maillot'])assert.notDeepEqual(points(a,k),points(b,k));
    a.personnaliser({nez:0,machoire:0,taille:0});
    for(const k of ['visage','corps','maillot'])assert.deepEqual(points(a,k),points(b,k));
    a.liberer();b.liberer();
  });
  test(sexe+' • la coupe est dans la seule requête du personnage',async t=>{
    const donnees=ouvrir(sexe);
    const requetes=t.mock.method(globalThis,'fetch',async url=>{
      assert.equal(url.pathname,'/modeles/'+sexe+'.bin');
      return {ok:true,arrayBuffer:async()=>donnees};
    });
    const a=await charger(sexe,{base:new URL('https://example.invalid/modeles/')});
    const tete=a.squelette.bones[6],base=tete.getObjectByName('coiffure-base');
    assert.equal(base.parent,tete);assert.ok(base.visible);
    let liberes=0;
    for(const o of base.children){
      for(const res of [o.geometry,o.material])res.addEventListener('dispose',()=>liberes++);
    }
    const m=new T.Group(),n=new T.Group();
    const ajouter=modele=>a.ajouter({type:'coiffure',corps:a.compatibilite,modele});
    const retirer=ajouter(m),detacher=ajouter(n);
    assert.ok(!base.visible);
    retirer();retirer();
    assert.ok(!base.visible);assert.equal(n.parent,tete);
    detacher();assert.ok(base.visible);
    a.personnaliser({hauteur:.94,nez:.9,machoire:.5});
    for(let i=0;i<a.duree*30;i++){
      a.animer(i/30,{deplacement:true});
      const attendu=new T.Matrix4().multiplyMatrices(tete.matrixWorld,base.matrix);
      for(const o of base.children)assert.ok(o.matrixWorld.equals(attendu));
    }
    assert.equal(requetes.mock.callCount(),1);
    ajouter(m);a.liberer();a.liberer();
    assert.equal(m.parent,null);assert.equal(base.parent,null);
    assert.equal(liberes,2*base.children.length);
  });
  test(sexe+' • bloc de coiffure tronqué ou index hors limites',()=>{
    const b=ouvrir(sexe);
    assert.throws(()=>creer(b.slice(0,-1),sexe),/coiffure/);
    new DataView(b).setUint16(b.byteLength-2,65535,true);
    assert.throws(()=>creer(b,sexe),/coiffure/);
  });
  test(sexe+' • contrat des compléments',()=>{
    const a=creer(ouvrir(sexe),sexe),corps=a.compatibilite;
    const modele=new T.Group();
    assert.throws(()=>a.ajouter({type:'coiffure',modele,corps:'incompatible'}));
    const retirer=a.ajouter({type:'coiffure',modele,corps});
    assert.equal(modele.parent,a.squelette.bones[6]);retirer();assert.equal(modele.parent,null);
    const g=new T.PlaneGeometry(),tissu=new T.SkinnedMesh(g,new T.MeshBasicMaterial());
    const ajout={type:'vetement',modele:tissu,corps};
    assert.throws(()=>a.ajouter(ajout),/influences/);
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(new Uint16Array(16),4));
    g.setAttribute('skinWeight',new T.Float32BufferAttribute(new Float32Array(16),4));
    assert.throws(()=>a.ajouter(ajout),/Poids/);
    for(let i=0;i<4;i++)g.attributes.skinWeight.setX(i,1);
    g.attributes.skinIndex.setX(0,29);assert.throws(()=>a.ajouter(ajout),/Influence/);
    g.attributes.skinIndex.setX(0,2);a.ajouter(ajout);
    assert.equal(tissu.skeleton,a.squelette);a.liberer();assert.equal(tissu.parent,null);
    g.dispose();tissu.material.dispose();
  });
}
test('liaison et shader communs aux deux personnages',()=>{
  for(const s of ['homme','femme']){
    const a=creer(ouvrir(s),s);
    const visage=a.objet.getObjectByName('visage');
    const shader={uniforms:{},vertexShader:'#include <common>\n#include <begin_vertex>',fragmentShader:'#include <common>\n#include <color_fragment>'};
    visage.material.onBeforeCompile(shader);
    assert.ok(shader.uniforms.uL.value.toArray().every(Number.isFinite));
    assert.match(shader.vertexShader,/base0/);
    assert.match(shader.fragmentShader,/diffuseColor/);
    assert.equal(visage.geometry.attributes.base0.count,visage.geometry.attributes.position.count);
    assert.equal(visage.skeleton,a.squelette);
    a.liberer();
  }
});

for(const sexe of ['homme','femme']){
  test(sexe+' • regard borné, réversible et sans dérive au retour en arrière',()=>{
    const a=creer(ouvrir(sexe),sexe),g=new T.Vector3(-1,.98,2),d=new T.Vector3(1,.98,2);
    const tete=()=>a.squelette.bones[6].matrix.elements.slice();
    a.animer(6,{cible:g});const gauche=tete();
    a.animer(6,{cible:d});assert.notDeepEqual(tete(),gauche);
    a.animer(6);a.regarder(g);assert.deepEqual(tete(),gauche);
    a.regarder(d);assert.deepEqual(tete(),gauche);
    for(const t of [14.58,22.27,33.15,48.2,53.34,61.97]){
      a.animer(t);const repos=tete();a.animer(t,{cible:g});
      assert.deepEqual(tete(),repos);
    }
    const iris=a.objet.getObjectByName('iris');
    a.animer(22.27,{cible:g});const premier=iris.matrix.elements.slice();
    a.animer(22.27,{cible:d});assert.notDeepEqual(iris.matrix.elements,premier);
    a.animer(6,{cible:g});assert.deepEqual(tete(),gauche);
    a.liberer();
  });
}

// Walk to the seat, turn to one side, nod twice and stand up.
const salut=()=>({
  "debut": 0, "fin": 10.39,
  "gestes": [
    {"action": "tournerTete", "a": 4.65, "duree": 3.75, "angle": 23},
    {"action": "inclinerTete", "a": 5.42, "duree": 0.78, "angle": 12},
    {"action": "inclinerTete", "a": 6.36, "duree": 0.64, "angle": 8}
  ]
});
for(const sexe of ['homme','femme']){
  test(sexe+' • composition, appuis, visage et recherche arrière',()=>{
    const a=creer(ouvrir(sexe),sexe);
    const plan=salut(),clip=a.composer(plan);
    plan.gestes[0].angle=-15;
    assert.equal(clip.duree,10.39);
    const os=a.squelette.bones,mat=i=>os[i].matrixWorld.clone();
    const m=nom=>a.objet.getObjectByName(nom).matrixWorld.clone();
    const pres=(A,B)=>A.elements.every((x,i)=>Math.abs(x-B.elements[i])<1e-8);
    const positions=t=>{
      a.animer(t,{deplacement:true});
      const avant=os.map((_,i)=>mat(i)),main=m('main'),tete=avant[6];
      const locaux=['sourcils','iris','reflet','dents','coiffure'].map(n=>[n,tete.clone().invert().multiply(m(n))]);
      clip.jouer(t);
      avant.forEach((v,i)=>{if(i!==5&&i!==6)assert(pres(v,mat(i)))});
      assert(pres(main,m('main')));
      const apres=mat(6);
      for(const [nom,v] of locaux)assert(pres(apres.clone().invert().multiply(m(nom)),v),nom);
      // Undo the nonuniform bind scale before extracting the local angles.
      const bind=a.squelette.boneInverses[6];
      const rotation=tete.clone().multiply(bind).invert().multiply(apres).multiply(bind);
      return new T.Euler().setFromRotationMatrix(rotation,'YXZ');
    };
    for(const [t,lacet,bas] of [[0,0,0],[4.65,0,0],[5.3,23,0],[5.81,23,12],[6.68,23,8],[8.4,0,0],[10.39,0,0]]){
      const e=positions(t);
      assert(Math.abs(e.x-bas*Math.PI/180)<1e-6);
      assert(Math.abs(e.y-lacet*Math.PI/180)<1e-6);
    }
    assert.equal(clip.jouer(5.81),'enCours');
    const pose=mat(6);
    assert.equal(clip.jouer(20),'termine');
    assert.equal(clip.jouer(-1),'avant');
    clip.jouer(5.81);assert(pres(pose,mat(6)));
    const part=a.composer({debut:3,fin:5,gestes:[]});
    part.jouer(1);const ref=mat(6);a.animer(4,{deplacement:true});assert(pres(ref,mat(6)));
    assert.throws(()=>clip.jouer(NaN));
    a.liberer();
    assert.throws(()=>clip.jouer(1));assert.throws(()=>a.composer(salut()));
  });
}
test('composition • filtrer les demandes avant lecture',()=>{
  const a=creer(ouvrir('homme'),'homme');
  const g=salut().gestes[0];
  const refus=(plan,code)=>assert.throws(()=>a.composer(plan),{code});
  const cas=(ajout,code)=>refus({...salut(),gestes:[{...g,...ajout}]},code);
  for(const plan of [null,'tourner',[],{...salut(),url:'x'},{...salut(),gestes:new Array(1)},
    {...salut(),gestes:Array(33).fill(g)}])refus(plan,'PLAN_INVALIDE');
  for(const fin of [0,63,NaN,Infinity,'10'])refus({...salut(),fin},'EXTRAIT_INVALIDE');
  cas({action:'saisir'},'ACTION_INCONNUE');
  cas({commande:'x'},'PLAN_INVALIDE');
  cas({angle:-31},'ANGLE_INVALIDE');
  cas({angle:NaN},'ANGLE_INVALIDE');
  cas({angle:16,action:'inclinerTete'},'ANGLE_INVALIDE');
  cas({a:8},'TEMPS_INVALIDE');
  cas({duree:.01},'TEMPS_INVALIDE');
  refus({...salut(),gestes:[g,g]},'CONFLIT_AXE');
  a.liberer();
});

// Ne servir que site/, jamais la racine du dépôt.
import {mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
for(const d of ['vendor','exemple','modeles'])mkdirSync('site/'+d,{recursive:true});
for(const f of ['exemple/index.html','personnage.mjs','character-core.js'])copyFileSync(f,'site/'+f);
for(const f of ['LICENSE','MODELS.md'])copyFileSync(f,'site/'+f);
copyFileSync('node_modules/three/build/three.module.min.js','site/vendor/three.module.js');
copyFileSync('node_modules/three/LICENSE','site/vendor/THREE-LICENSE.txt');
for(const sexe of ['homme','femme']){
  const f='modeles/'+sexe+'.bin';
  const data=readFileSync(f+'.gz');
  writeFileSync('site/'+f+'.gz',data);
  writeFileSync('site/'+f,gunzipSync(data));
}

# Deed City Character • Integration

Deed City Character by Francesco Sun. The module uses ECMAScript modules, WebGL and Three.js r160. Use one Three.js instance for the actor, its extensions and the host application.

## Installation

This project requires Node.js 18.19 or later and npm for the build. No database or application server is required at runtime. Serve only the generated site directory. Use HTTPS on devices, set the JavaScript MIME type for .mjs, and serve .bin as binary. If a server selects a precompressed .bin.gz file for a .bin request, it must send the gzip content encoding header. Keep the Three.js license next to the library.

```sh
ssh user@server
git clone --branch main --single-branch https://github.com/francescosun01/deed-city-character.git
cd deed-city-character
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

For a private test, run `ssh -N -L 8080:127.0.0.1:8080 user@server` on your workstation and visit http://127.0.0.1:8080/exemple/. Python is optional. Any static HTTP server works.

For an update, prepare a separate release and test it before switching the web root. Retain the previous directory for rollback.

```sh
git fetch origin main
git worktree add --detach ../character-next origin/main
cd ../character-next
npm ci --ignore-scripts --no-audit --no-fund
npm test && npm run build
```

## API

The [complete example](exemple/index.html) uses an import map for the bare specifier `three`. With your own scene, camera and renderer, use the following code.

```js
import {charger} from './personnage.mjs';
const actor = await charger('femme'); // or 'homme'
scene.add(actor.objet);
actor.personnaliser({peau:'#aa7744', iris:'#8ab8ac', maillot:'#3965b1', nez:0.2});
renderer.setAnimationLoop(ms => {
  actor.animer(ms / 1000);
  renderer.render(scene, camera);
});
// On exit, stop the animation loop and call actor.liberer().
```

- `charger(sexe, {base, signal})` loads one model. Optional base is an absolute URL ending with a slash. A caller can pass an AbortSignal. Use only trusted, reviewed assets. For local binary input, call `creer(arrayBuffer, sexe)` on the uncompressed model.
- `animer(seconds, {deplacement:false})` wraps at `duree` (62 seconds). Pass a world-space Three.js Vector3 as `cible` to engage eye and head tracking on the seated pause and the coffee sip. Sample each frame before drawing, including paused camera changes. The default suppresses lateral travel. Pass true for the original path. Time zero starts the walk. The actor sits around 4.2 s, rises at 5.9 s, reaches at 10.6 s, eats at 17.9 s and drinks again at 23.2 s. The library includes gestures only. Supply your own props and setting. Bone samples and facial motion come from the source actor at 30 Hz. Fingers use sampled articulated surface positions. The player interpolates the samples. It does not expose a procedural inverse kinematics solver.
- `personnaliser(changes)` accepts six-digit hex colors for peau, iris and maillot. Height multiplier hauteur ranges from 0.9 to 1.1. Blend values machoire, nez and taille range from 0 (base) to 1 (target). Taille controls waist width. Avoid changing scale during a foot contact. Refit custom assets for the full morph range.
- `objet` is the group to add to your scene. One unit is one metre. Up is +Y and forward is +Z. Apply placement to the parent. The 29 bones in `squelette` use character-space matrices. Index 0 is the pelvis, 6 the head, 17 and 18 the wrists, 21 and 22 the knees, 23 and 24 the ankles. Use the actual bind matrices and weights. Do not infer joint order from a mesh's vertex order.
- To make a custom pose, call animer first. Modify local bone matrices with matrixAutoUpdate disabled, then update world matrices. The next call to animer replaces the pose. Use the same time for a custom garment and the body.
- `liberer()` detaches the actor and releases its skeleton, geometry and materials. The caller owns extensions and must dispose of their resources.

## Extensions for developers and AI tools

Both charger and creer attach the default hair to joint 6 on load. The male model contains short hair and the female model a bun. Each hairstyle is embedded in its character file under [CC BY 4.0](MODELS.md).

Supply unparented objects from your own files. The compatibility key is specific to both sex and rig format. Save it with the asset at authoring time. Never relabel an incompatible asset. Extensions are local objects. The loader never downloads third-party scripts or searches a catalog.

```js
// 'actor' is the female base. hair is a THREE.Object3D in head-local space.
// garment is a THREE.SkinnedMesh in the neutral body bind space.
const removeHair = actor.ajouter({type:'coiffure', corps:'corps-1-femme', modele:hair});
const removeGarment = actor.ajouter({type:'vetement', corps:'corps-1-femme', modele:garment});
// The first custom hair hides the default. Removing the last restores it.
removeHair();
removeGarment();
```

For the male base use `corps-1-homme`. A rigid hair root follows joint 6. Apply garment transforms before export. Each vertex needs a position, normal, four indices from 0 to 28 and four nonnegative weights summing to one within 0.001. Pad unused influences with zero weights and valid indices. Match the rest pose using `actor.squelette.boneInverses`. Do not replace those matrices, detach the swimsuit, or share disposable geometry with the actor. A shape change does not automatically resculpt external garments. Check the wrists, shoulders, hips, ankles and neck at both blend limits while walking, sitting and reaching.

## Performance and rights

Load one model at a time. The uncompressed arrays are about 15–17 MB per base before GPU buffers and extra allocations. Cap pixel density, avoid drawing an unchanged pose, pause when hidden, release the previous model before switching, and measure with real mobile Safari. Synthetic browser timings do not establish device performance.

Three.js 0.160.0 is a dependency under the [MIT license](https://github.com/mrdoob/three.js/blob/r160/LICENSE). See THREE-LICENSE.txt in the generated site. The original approved source code is MIT. The two models, their embedded hair, skeletons and sampled animations are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Include the [model credit and change notices](MODELS.md) in your distribution. The build copies the software and model notices into site/. No rights to Deed City logos, branding, catalogs or game content are granted. Credit for the code is appreciated. There is no commitment to maintenance, support or future releases.

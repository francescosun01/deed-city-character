# Agent guide

## Goal
Improve the reusable character foundation, with a balance of convincing visuals, animation quality and mobile-browser performance. Read VISION.md before proposing structural changes.

## Scope
Work on the isolated character component only. The public scope covers the base male and female swimwear characters, shared skeleton, morphology, articulation, animation and documented extension interfaces. No private Deed City game code or catalog of clothing and hairstyles belongs here. Do not copy production credentials, internal documents, or third-party assets without rights.

## Directing a character with an assistant

- Inspect the installed version and [plan schema](INTEGRATION.md#composing-gestures). Check for `actor.composer`. Previews through 0.1.0-preview.13 only support the original playback API for this use case.
- For supported requests, emit one plain JSON object using only the documented fields. Use seconds relative to the excerpt for cues. Return a clear limitation for unsupported targets or motions. Never pass generated source code, URLs, credentials or tools to the player. Keep optional translation from natural language outside the library.
- Compile before starting playback. Test angles, seeking, transitions, unchanged foot and wrist positions, head attachments and malformed requests on both characters. Preserve the existing `animer` path. Use real travel and a fixed camera for foot contact measurements.
- The two neutral outfits (blue jeans, white T-shirt and white sneakers) are proposals pending separate review. Keep the starter example small. Keep the site's interactive demo, chat, voice, video capture, branding and backend outside this repository.

## Working rules
- Inspect the repository and existing tests before making changes.
- Preserve the shared character API and supported rig/animation behavior. Do not create a parallel model that diverges from the game.
- Keep changes small, reproducible and documented. Avoid unnecessary runtime dependencies.
- For visual or animation changes, include before/after evidence and verify that both base characters still function.
- For performance-sensitive changes, record test device/browser, frame-rate methodology, scene conditions and runtime footprint. Never claim iPhone 12 performance without measurements.
- Document backward-incompatible changes and migration requirements.
- Never expose secrets or change repository visibility. Do not publish a release or select a license without the maintainer's explicit approval.
- Run the actual available tests and describe any unverified behavior.

## Contributors
Follow CONTRIBUTING.md. Do not assume a proposed idea is a maintainer decision. 


<!-- deedcity-character:begin -->
## Integration checks for maintainers and AI tools

Use Git, Node.js 18.19+ and npm. Run `npm ci --ignore-scripts --no-audit --no-fund`, `npm test` and `npm run build`. Follow [installation](INTEGRATION.md#installation) to serve site/ on a test host. No private services or player sessions are needed.

```js
import {charger} from './personnage.mjs';
const actor = await charger('homme');
actor.personnaliser({nez:.25, machoire:.4, taille:.2});
scene.add(actor.objet);
renderer.setAnimationLoop(ms => {
  actor.animer(ms / 1000);
  renderer.render(scene, camera);
});
```

Keep both adult bases in swimwear. Each model includes exactly one default hairstyle under CC BY 4.0 (short hair for the male model, a bun for the female model). Keep the hair attached to joint 6 and loaded in the same request as the model. Test replacement and removal through ajouter without disposing user resources. Do not copy game content, assets, branding, catalogs, secrets, generated site files or private project history. Keep one Three.js r160 instance. Use the character compatibility key, 29 bind matrices, metres, +Y up, +Z forward. Bone 6 follows the head. Verify weights, indexes, normal vectors, the 62-second loop and the finger shapes. Preserve time in seconds and deterministic seeking. Never hand-edit the binary files. Regenerate both from the same authorized source. Update the format identifier for incompatible changes.

Test both bases and custom objects at rest, walking, sitting, reaching and at the loop boundary. Check mobile Safari and a modest phone if available. Record device and browser, cold load, FPS, resume, and disposal. Document untested conditions. Keep the MIT notices for code and the CC BY 4.0 attribution for the two swimwear models, skeletons and animations. Follow [MODELS.md](MODELS.md) and review any new asset separately. No maintenance or support commitment.
<!-- deedcity-character:end -->

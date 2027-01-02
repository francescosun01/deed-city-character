# Changelog

## Unreleased
- Define the reusable character foundation and the boundary with the proprietary Deed City game.
- Prepare the independent development demo, integration documentation and performance-validation approach.

The first version is a development preview.


<!-- deedcity-character:begin -->
## 0.1.0-preview.1

Two adult swimwear bases, 29 joints, a 29-second sampled animation, facial and waist controls, and compatibility checks for user-created clothing and hair. A standalone example and offline regression tests are included.

The two original swimwear models, rigs and sampled animations are licensed under [CC BY 4.0](MODELS.md). The software remains under MIT.

Both models have softer shading below the jaw. The male model has a revised shoulder slope. No change to joint indices or to the duration of the animation.
<!-- deedcity-character:end -->

## 0.1.0-preview.2

Updated both base portraits, including the eyelids, lower face and skin shading. Both models include the revised walking rhythm and the table interaction sequence. The two example hairstyles are exclusive to the online demo and are not part of this package.

## 0.1.0-preview.3

Both swimwear characters now include their default hair under CC BY 4.0. Short hair and the bun load directly with their respective models. Adding custom hair hides the default until the last replacement is removed. Rig, body geometry and animation data are unchanged from 0.1.0-preview.2.

## 0.1.0-preview.4

Use the new repository address and checkout directory in both installation guides. The two swimwear models include short hair and a bun under CC BY 4.0. Geometry, skeletons and animation data are identical to the previous preview.

## 0.1.0-preview.6

First public preview of the component. Each adult swimwear model includes its base hairstyle (short hair or a bun), 29 joints and a 29-second animation loop. The demo and the standalone example use the same two models. The code and documentation are MIT licensed. The models, including their two hairstyles, rigs and sampled animation data, are under CC BY 4.0. See MODELS.md for attribution. Earlier preview numbers were internal builds.

## 0.1.0-preview.7

The short haircut now covers the scalp at the nape in rear and three-quarter views. The body, skeleton, animations, bun and API are unchanged.

## 0.1.0-preview.8

More natural seated hip and hand contact on the female model. The men's swim trunks have a shaped front panel. Same rig and public API.

## 0.1.0-preview.9

Both characters shift their weight as they turn and walk, with softer steps and coordinated arm swing. Their hands clear the hips. The seated female character keeps her elbows clear with a more localized elbow fold and rests her palms and fingers on her thighs.

## 0.1.0-preview.10

Both adults now share a 62-second loop with seated eye contact, a low reach, cursive handwriting, a run, a handstand and the return to the start. The inner edges of the swim trunks meet in the neutral stance. The female model rests one arm along the back of the seat and relaxes her fingers at rest. Pass a world-space camera position as cible to animer for bounded gaze during the seated pause and the sip. Hand tracks reuse sampled shapes. Update the reader and both models together. Furniture, props, camera work and branded exports belong to the website and are not part of this package.

## 0.1.0-preview.11

The man rests his arm on the bench back while the woman keeps her hands on her thighs. Both characters step towards the bottle before lifting it, accelerate and brake into the turn, vary the speed of the handwritten signature and shift their weight onto their palms before a cushioned handstand landing.

## 0.1.0-preview.12

Both adults raise their shoulders into the handstand and distribute the arm rotation while keeping their palms planted. They step closer to the bottle, bend their back knee and brace the free hand on the front thigh. They sprint over a longer distance, driving the knees and braking before the turn. The loop stays at 62 seconds.

## 0.1.0-preview.13

Both adults now load the pivot foot, lean into the run and extend the support knee before takeoff. The first four ground contacts build speed in both directions. The arms swing earlier, with the opposite knee. The route, top speed, braking and 62-second loop stay the same.

## 0.1.0-preview.14

Both characters take six steps on the approach, look toward the bench, settle into the seat and transfer their weight before standing up. Walking and seated transitions have been resampled on the same 62-second timeline.

Compose head turns and nods over a recorded excerpt with actor.composer. Both characters support deterministic seeking and validated timing. The integration guide includes a JSON example. Natural-language interpretation and scene objects remain the host's responsibility.

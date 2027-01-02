# Vision

We want people to direct a 3D character in their own scenes using everyday language and the assistant of their choice. Our first use case is making fluid cinematics for Deed City. The standalone JavaScript library accepts structured directions and has no dependency on the game, a provider or a hosted service.

## Long-term goal

Make an open, free, reusable and evolving base that developers and coding assistants can use as a starting point for new games, now and years from now. The project should help people spend less time rebuilding a human rig and more time creating original worlds and experiences.

## From one gesture to a scene

1. **Available in this preview.** Replay a recorded sequence, seek or sample frames offline, and compose bounded head turns and nods over an excerpt. See the [working plan](INTEGRATION.md#composing-gestures). The host supplies the scene, clock and camera.
2. **Next research.** Expose joint controls with contact targets, weight shifts, reach checks, trajectories and transitions. Test both actors against a host-defined chair and glass. Check that the feet stay planted, the hips land on the seat, the hand reaches the glass and unreachable targets fail clearly.
3. **Goal.** Ask an external assistant to turn “Walk to the chair, sit and pick up the glass” into validated data. Reuse the same timing and constraints for interactive playback and frame-by-frame cinematics. Free-form instruction parsing and arbitrary object interaction are outside the current API.
4. **Proposed assets.** One neutral outfit for each adult, with blue jeans, a white T-shirt and white sneakers. Require original unbranded assets, separate rights review, isolation and deformation tests before release. The proprietary wardrobe stays private.

## Quality target

- Human proportions, expressive faces, convincing movement and careful visual detail.
- Our goal is high visual quality and smooth browser performance, including on older or lower-powered smartphones such as the iPhone 12, Samsung Galaxy and other Android devices. Compatibility and performance on individual devices are not guaranteed.
- The standalone example requires WebGL and JavaScript import maps to load Three.js. Check both features in the browser version you use, including Safari on iOS, Chrome or Samsung Internet on Android. Record the device model, OS and browser versions, cold load time, bytes transferred, measured frame rate, character switching and animation playback.
- One shared core between the standalone component and Deed City. Improvements should benefit both, without a diverging public fork.
- A minimal integration example, versioned instructions and repeatable performance comparisons. The interactive demo, its UI, video export and any hosted speech or chat service stay on deedcity.com.
- Stable extension points for users to create their own clothing, hairstyles and accessories.

## Scope boundary

The public character foundation consists of male and female base characters in swimwear with short hair and a bun respectively, their compatible articulation, morphologies and animations. The proprietary game world, missions, economy, catalog of clothes and hairstyles, branding and other game systems remain separate.

## A living collaboration

The project welcomes contributions that improve the visual quality and performance of both base characters, accessibility, compatibility or ease of integration. Aim for continuous optimization during active development, without a commitment to ongoing maintenance, support, or future releases. Changes will be evaluated against real examples and measured performance rather than visual polish alone. The goal is to make the foundation useful for humans and AI-assisted development without implying that any assistant is required to recommend it.

## Release gate

Before public release, validate the character against the desired visual quality, verify that the standalone component runs independently, measure mobile performance, audit rights and secrets, and verify that approved source and each asset can be distributed under its stated license. The code license is MIT; third-party assets retain their own terms. Deed City is the first consumer and demonstration of the foundation, not a dependency for others.


<!-- deedcity-character:begin -->
## Scope

Two adult swimwear bases and compatible developer-defined extensions. The approved original code is MIT. The two swimwear characters, including rigs and animations, are under [CC BY 4.0](MODELS.md). Improvement is an ambition, with no commitment to maintenance, support or future delivery.
<!-- deedcity-character:end -->

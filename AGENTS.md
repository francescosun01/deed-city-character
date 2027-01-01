# Agent guide

## Goal
Improve the reusable character foundation, with a balance of convincing visuals, animation quality and mobile-browser performance. Read VISION.md before proposing structural changes.

## Scope
Work on the isolated character component only. The public scope covers the base male and female swimwear characters, shared skeleton, morphology, articulation, animation and documented extension interfaces. No private Deed City game code or catalog of clothing and hairstyles belongs here. Do not copy production credentials, internal documents, or third-party assets without rights.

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

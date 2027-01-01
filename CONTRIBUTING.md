# Contributing

Contributions to the documentation and the two character models are welcome. Propose one improvement at a time. Include a reproducible test and check both characters before opening a pull request.

## Useful contributions

The shared challenge is to improve both base characters while keeping them responsive on mobile browsers, especially on modest or older phones. Contributions are welcome, including small optimizations, compatibility fixes, and well-scoped observations. You do not need to be an expert or maintain an entire subsystem to help.
- Better shapes, face and body articulation.
- More convincing and efficient animations.
- Fewer rendering costs, lower memory use and smaller downloads.
- Stable, accessible extension points and clearer documentation.

## Proposing a change
Describe the problem, your approach and the expected impact. Keep each contribution focused. For visible changes, show the result on both base characters and before/after screenshots or recordings. For performance claims, include reproducible before/after test conditions and numbers: device, OS, browser, character and animation tested, visual quality settings, frame rate or frame time, and memory/download size where relevant. Report unmeasured results as such. Avoid trading a visually correct rig or animation for a misleading benchmark.

Respect the project boundary: do not include proprietary Deed City assets, unlicensed third-party content, or personal credentials. Declare the origin and license of any code, data or assets you propose. Wait for the maintainer's review before integrating changes into the main branch.

The main branch should remain a working base. Original documentation and approved source use [MIT](LICENSE); third-party assets retain their own license terms and must be reviewed separately. Contributions are reviewed at the maintainer's discretion; there is no promise of support, ongoing maintenance, acceptance or future releases.


<!-- deedcity-character:begin -->
## Before proposing a change

Follow [the compatibility contract](INTEGRATION.md). Run npm test and npm run build on a clean checkout. Include provenance and terms for new files. Do not include private catalogs, game assets or logos. The approved source is MIT. Credit “Deed City Character by Francesco Sun” is welcome. No support, maintenance or future delivery is promised.
<!-- deedcity-character:end -->

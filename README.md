# Deed City Character

A reusable 3D character foundation for browser-based games, developed as part of [Deed City](https://deedcity.com/).

[Version française](README.fr.md)

> [Try both characters](https://deedcity.com/character-lab/) · [API and installation](INTEGRATION.md) · [Release notes](CHANGELOG.md)

## Why this project exists

Building a convincing character for a web game should not mean starting from zero. Our goal is a well-crafted, articulated, customizable human foundation that developers can run on their own servers and adapt with their preferred coding assistants.

Deed City is its first real-world use case: an ambitious mobile-browser game. We want the character to look good at close range while remaining practical on older mobile devices, including the iPhone 12. Performance is an engineering target, not a measured claim.

## A community challenge: more detail, less cost

We aim to keep improving both base characters so they look and move better while running as smoothly as possible on mobile browsers, including older and modest phones. Better visuals should not come at the expense of playability.

If you have an idea for a more convincing animation, a more efficient mesh or shader, lower memory use, a smaller download, or a better way to maintain quality on limited hardware, we would love to see it. Share your observations or propose a focused change through GitHub. Before-and-after visuals and reproducible device/browser measurements are especially valuable.

See [CONTRIBUTING.md](CONTRIBUTING.md) to participate.

## What you can build with

- Two base adult characters, male and female, in swimwear.
- Shared character geometry, morphologies, skeleton, articulation and supported animations.
- Documented extension points so you can create your own compatible clothes, hairstyles and accessories.
- A standalone example and installation instructions for a static server.

The Deed City game, city, missions, economy, setting, branding assets and proprietary wardrobe and hairstyle catalogs are not part of this release.

## Try it

Run the example on your own server or open the [demo](https://deedcity.com/character-lab/). No game account is required.

## Development

See [VISION.md](VISION.md), [AGENTS.md](AGENTS.md), and [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The original documentation and approved source are provided under the [MIT License](LICENSE). Third-party assets and dependencies retain their own licenses. The two swimwear characters, including their rigs and animations, use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). When sharing the models, [credit Francesco Sun and identify changes](MODELS.md). The Deed City name, logo and proprietary game content are excluded from this grant.

Suggested credit for the code is **Deed City Character by Francesco Sun** — https://github.com/francescosun01/deed-city-character. MIT requires preserving copyright and license notices in copies or substantial portions of the software.

The project is provided as is, with no promise of maintenance, support or future releases.

For AI tools, see [llms.txt](llms.txt) and [AGENTS.md](AGENTS.md).


<!-- deedcity-character:begin -->
The male model includes short hair and the female model includes a bun. Both hairstyles are embedded in the models under [CC BY 4.0](MODELS.md). No extra download is needed. See the [integration guide](INTEGRATION.md) to use your own hair.

## Installation

Use Node.js 18.19 or later, npm, Git and a WebGL browser. Python 3 is optional for local testing.

```sh
ssh user@server
git clone --branch main --single-branch https://github.com/francescosun01/deed-city-character.git
cd deed-city-character
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

For private testing, use `ssh -N -L 8080:127.0.0.1:8080 user@server` and open http://127.0.0.1:8080/exemple/. For production, serve only site/ over HTTPS. The example uses an import map to resolve Three.js r160 (MIT). In a Three.js scene, use 'homme' or 'femme'.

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

Stop the render loop and call actor.liberer() on exit. See the [API and extension requirements](INTEGRATION.md), [runnable example](exemple/index.html) and [asset rights](MODELS.md).

Keep the MIT notices for software and [the CC BY 4.0 attribution for both models](MODELS.md). No logo display is required. No commitment to support, maintenance or future releases.
<!-- deedcity-character:end -->

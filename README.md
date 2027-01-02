# Deed City Character

Our goal is to let you ask your AI assistant for actions in natural language and turn them into movements performed by your 3D character on your own website. Deed City Character is a standalone JavaScript library for Three.js.

[Version française](README.fr.md)

> [Try both characters](https://deedcity.com/character-lab/) · [API and installation](INTEGRATION.md) · [Release notes](CHANGELOG.md)

## What works in this development preview

Load either adult in swimwear with the included short haircut or bun. Play the recorded sequence, customize the character or [compose a turn and two nods](INTEGRATION.md#composing-gestures) over the seated passage. The example uses a small JSON plan. Your own assistant can write that plan, or you can write it by hand. The library runs locally without AI, a game server or a subscription.

**In development.** The ability to direct a character to an arbitrary chair and pick up a glass is a goal. Each character also has a proposed unbranded outfit of blue jeans, a white T-shirt and white sneakers, pending asset isolation, rights review and movement tests. Only the two swimwear bases ship here.

The repository includes a minimal integration example. The interactive demo, its interface, video export and any future hosted chat or voice service are exclusive to deedcity.com.

## Why this project exists

Building a convincing character for a web game should not mean starting from zero. Our goal is a well-crafted, articulated, customizable human foundation that developers can run on their own servers and adapt with their preferred coding assistants.

Deed City is the first game to use the library. Our goal is high visual quality and smooth browser performance, including on older or lower-powered smartphones such as the iPhone 12, Samsung Galaxy and other Android devices. Compatibility and performance on individual devices are not guaranteed.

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

Use Node.js 18.19 or later, npm and Git. Python 3 is optional for local testing.

The standalone example requires WebGL and JavaScript import maps to load Three.js. Check both features in the browser version you use, including Safari on iOS, Chrome or Samsung Internet on Android. Record the device model, OS and browser versions, cold load time, bytes transferred, measured frame rate, character switching and animation playback.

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

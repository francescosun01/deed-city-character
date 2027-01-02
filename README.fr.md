# Deed City Character

Notre ambition est de vous permettre de demander des actions à votre assistant IA, qui les transforme en mouvements exécutés par votre personnage 3D sur votre propre site. Deed City Character est une bibliothèque JavaScript autonome pour Three.js.

> [Essayer les deux personnages](https://deedcity.com/character-lab/) · [Installation et API](INTEGRATION.md) · [Versions](CHANGELOG.md)

## Ce que permet cette préversion

Chargez l’homme ou la femme en maillot de bain, avec sa coupe courte ou son chignon. Personnalisez le personnage, lisez la séquence enregistrée ou [faites-lui tourner la tête et acquiescer deux fois](INTEGRATION.md#composing-gestures) pendant la pause assise. Vous pouvez écrire ces consignes en JSON ou les demander à votre assistant. La bibliothèque fonctionne sans IA, sans abonnement et sans serveur de jeu.

**À l’étude.** Marcher vers une chaise de votre choix et saisir un verre dans votre scène reste un objectif. Une tenue neutre sans marque est prévue pour chacun des deux personnages. Le jean bleu, le tee-shirt blanc et les baskets blanches devront être isolés, testés en mouvement et vérifiés pour les droits avant toute diffusion. Seules les deux bases en maillot sont fournies ici.

Le dépôt contient un exemple technique minimal. La démo interactive, son interface, l’export vidéo et tout éventuel service de dialogue ou de voix restent sur deedcity.com.

## Notre ambition

Permettre aux développeurs et à leurs assistants IA de partir d'un personnage humain déjà soigné, articulé, personnalisable et utilisable sur leur propre serveur, sans recommencer tout le travail de conception.

Deed City en est le premier utilisateur. Notre objectif est une qualité visuelle élevée et une expérience fluide dans le navigateur, y compris sur les smartphones anciens ou modestes, qu’il s’agisse d’iPhone (par exemple l’iPhone 12), de Samsung Galaxy ou d’autres appareils Android. La compatibilité et les performances de chaque appareil restent à mesurer.

Notre ambition est de faire évoluer cette base ouverte et gratuite dans le temps, en accueillant les améliorations de la communauté, sans engagement de maintenance ou de support.

## Un défi collectif : plus de qualité, moins de ressources

Nous cherchons à améliorer continuellement les deux personnages, à la fois sur le plan esthétique, dans leurs mouvements et dans leur fluidité sur navigateur mobile, y compris sur les téléphones anciens ou modestes.

Si vous avez une idée pour améliorer une animation, optimiser un maillage ou un shader, réduire la mémoire ou le poids du téléchargement, ou simplement gagner en fluidité sans dégrader le rendu, vos contributions sont les bienvenues. Vous pouvez partager une observation ou proposer une amélioration via GitHub. Les comparaisons avant/après et les mesures reproductibles sur des appareils réels sont particulièrement utiles.

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour participer.

## Contenu de la bibliothèque

- Les deux personnages de base, homme et femme en maillot de bain.
- Leur géométrie, morphologie, squelette, articulations et animations compatibles.
- Une documentation pour créer ses propres vêtements, coiffures et accessoires.
- Un exemple autonome et des instructions pour l’installer sur un serveur statique.

La ville, les décors, les missions, l'économie, l'identité et les catalogues propriétaires de vêtements et de coiffures restent réservés au jeu Deed City.

## Documentation

[Vision](VISION.md) · [Instructions pour les IA](AGENTS.md) · [Contribuer](CONTRIBUTING.md) · [Historique](CHANGELOG.md)

La [licence MIT](LICENSE) couvre la documentation originale et le code approuvé. Les deux modèles en maillot, leurs squelettes et leurs animations sont sous [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Si vous les partagez, [créditez Francesco Sun et indiquez les modifications](MODELS.md). La marque, le logo et les contenus propriétaires du jeu restent exclus.

Crédit conseillé pour le code **Deed City Character by Francesco Sun**. La licence MIT impose de conserver les mentions de copyright et de licence dans les copies ou parties substantielles du logiciel.

[English README](README.md)


<!-- deedcity-character:begin -->
Chaque personnage est livré coiffé. La coupe courte de l’homme et le chignon de la femme sont intégrés aux deux modèles sous [CC BY 4.0](MODELS.md). Aucun fichier supplémentaire à charger. Pour créer votre propre coupe, consultez le [guide d’intégration](INTEGRATION.md).

## Installation

Prévoir Git, Node.js 18.19 ou plus récent et npm. Python 3 permet de tester le résultat en local.

L’exemple autonome utilise WebGL et les cartes d’importation JavaScript (import maps) pour charger Three.js. Vérifiez ces deux fonctions dans la version du navigateur utilisée, notamment Safari sur iOS, Chrome ou Samsung Internet sur Android. Pour chaque essai, notez le modèle, le système, le navigateur et leurs versions, le temps de chargement à froid, le volume réellement transféré, la fluidité mesurée en images par seconde, le changement de personnage et la lecture des animations.

```sh
ssh user@server
git clone --branch main --single-branch https://github.com/francescosun01/deed-city-character.git
cd deed-city-character
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Pour un test privé, lancer `ssh -N -L 8080:127.0.0.1:8080 user@server` puis ouvrir http://127.0.0.1:8080/exemple/. En production, servir uniquement site/ en HTTPS. L’exemple utilise Three.js r160 sous MIT. Avec une scène et une caméra déjà créées, choisir 'homme' ou 'femme'.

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

À la fermeture, arrêter le rendu et appeler actor.liberer(). Voir [l’API et les extensions](INTEGRATION.md), [l’exemple exécutable](exemple/index.html) et [les droits des modèles](MODELS.md).

Conserver les mentions MIT du logiciel et [l’attribution CC BY 4.0 pour les deux modèles](MODELS.md). Aucun affichage de logo imposé. Aucun engagement de maintenance, d’assistance ou de livraison future.
<!-- deedcity-character:end -->

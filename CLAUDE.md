# CLAUDE.md — Portfolio d'Alex

Contexte pour Claude (extension VS Code / Claude Code). À lire avant toute modification.

## Le projet

Portfolio personnel d'Alex, étudiant en 3e année de BUT Techniques de Commercialisation (IUT du Limousin) et commercial B2B en alternance chez LIJE Technologies (vente du SaaS i-Topo pour le BTP). Le site sert pour ses cours et pour postuler à des postes de **commercial IT / chargé d'affaires IT** (SDR, BDR, Business Developer, Account Executive junior).

Alex n'est pas développeur : **réponds en français, tutoie-le, explique simplement** ce que tu modifies et comment le vérifier. Donne les commandes pour **Windows / PowerShell**.

## Commandes

```bash
npm install      # une fois, ou après un changement de dépendances
npm run dev      # site en local sur http://localhost:5173
npm run build    # build de production dans dist/ (à lancer pour vérifier qu'il n'y a pas d'erreur)
npm run preview  # sert le build de dist/
```

Il n'y a pas de tests automatisés : après une modification, lance `npm run build`. Si possible, vérifie aussi le rendu en local à 360 px, 768 px et 1440 px de large.

## Règles du projet (à respecter)

1. **Tout le contenu est dans `src/content.js`** : textes, chiffres, liens, FAQ, projets, messages de l'avatar. Aucun texte en dur dans le HTML ni dans les composants.
   - Les infos inventées sont marquées `// TODO`. Garde ce marquage pour toute nouvelle info inventée.
   - `*mot*` = mot mis en valeur (italique dans les titres), géré par `richText()` / `splitTitle()` dans `src/utils.js`.
2. **Tout le design est dans `styles/tokens.css`** (variables CSS : couleurs, typo, espacements, ombres, textures, durées). Dans les autres CSS, utilise les variables `var(--…)`, pas de valeurs codées en dur quand un token existe.
3. **Code commenté en français**, en petites fonctions lisibles. Chaque fichier commence par un bloc de commentaire qui explique son rôle.
4. **HTML + CSS + JavaScript vanilla** avec Vite. Pas de framework, pas de librairie lourde.
5. **Accessibilité** : HTML sémantique, navigation au clavier, `aria-*` corrects, contrastes suffisants, focus visibles. Toute animation doit respecter `prefers-reduced-motion` (les durées des tokens passent à 1 ms ; les scripts testent `prefersReducedMotion()`).
6. Site **100 % statique**, chemins relatifs (`base: './'`) pour fonctionner sur Netlify comme sur GitHub Pages.

## Architecture

```
index.html, mentions-legales.html   squelettes sans texte ({{…}} et <!--app--> remplis au build)
vite.config.js                      plugin « portfolio-content » : génère le HTML depuis content.js au build
src/content.js                      TOUT le contenu
src/render.js                       assemble la page (ordre des sections)
src/components/*.js                 une fonction de rendu par section → renvoie une chaîne HTML
src/interactions/*.js               comportements dans le navigateur (initX())
src/main.js                         point d'entrée : polices, CSS, appel des initX()
styles/tokens.css                   TOUT le design (variables)
styles/base.css                     reset, typo, boutons, éléments papier, système d'apparition au scroll
styles/sections.css                 mise en forme de chaque section (sommaire en haut du fichier)
public/                             images, CV, favicon (copiés tels quels)
```

**Important :** les composants (`src/components/`) sont exécutés **dans Node au moment du build** (rendu statique, bon pour le SEO). Ils ne doivent donc **jamais utiliser `window`, `document` ni d'API du navigateur** : uniquement construire des chaînes HTML, en échappant le texte avec `escapeHtml()` / `richText()`. Tout ce qui touche au navigateur va dans `src/interactions/`.

## Le design : « scrapbook papier »

Inspiré de la fiche de style Craft fournie par Alex :
- fond crème `#fff3e7`, encre `#030302` ;
- titres en serif (Source Serif 4), texte en Inter ;
- pastels menthe, jaune et pervenche ;
- ombres douces en plusieurs couches, boutons en pilule.

Briques réutilisables (voir `base.css` et `src/components/collage.js`) :
- `.torn`, `.torn--x`, `.torn--top`, `.torn--bottom`, `.torn--b` : bords déchirés (masques CSS).
- `paper({ color, pattern, torn, altEdge, className, parallax })` : morceau de papier décoratif. Couleurs : mint, marigold, periwinkle, sky, white, canvas. Motifs : lines, grid, dots.
- `tape(className, color)` : bout de scotch.
- `.card` (carte blanche flottante), `.chip`, `.btn` + `.btn--primary` / `.btn--ghost` / `.btn--light` / `.btn--small`.
- `data-reveal` (+ `="paper" | "left" | "right" | "scale" | "fade"`, décalage avec `style="--i: n"`) : apparition au scroll.
- `data-split` + `splitTitle()` : titre qui apparaît mot par mot.
- `data-parallax="0.15"` : parallaxe au scroll.

Les textes secondaires utilisent `--text-body` (`#6e6a66`) et non « Stone » (`#bebbba`), qui n'est pas assez contrasté.

## Sections et interactions

- **Animation d'ouverture** (`components/intro.js`, `interactions/intro.js`) : une feuille de papier avec le nom se déchire en deux. Réglages dans `content.js` (section « 5 bis ») et dans les tokens `--intro-tear-at` / `--intro-tear-duration`. Le petit script du `<head>` de `index.html` décide de la sauter (désactivée, déjà vue, animations réduites). Les apparitions du hero attendent l'ouverture via `whenIntroOpen()`.
- **Hero** : ciel, nuages, mot qui tourne (`rotator.js`), avatar autocollant, collage de papiers.
- **Sections** : À propos (polaroid + post-it), Parcours (trait à l'encre calculé à partir des pastilles : `drawPath.js`), Formation (cahier), En chiffres (`counters.js` + bandeau d'outils), Projets (fenêtres `<dialog>` : `modal.js`), Expertises, FAQ (`<details name="faq">`), Contact (copie de l'email : `copyEmail.js`).
- **Avatar** (`components/avatar.js`, `interactions/avatarChat.js`) :
  - un personnage SVG dont l'accessoire change selon l'attribut `data-pose`, avec les poses `none`, `headset`, `clipboard`, `map`, `cap`, `laptop`, `shield`, `pen` et `party` ;
  - il commente chaque section (`content.avatar.sections`), à partir de l'événement `section:change` envoyé par `nav.js` ;
  - les autres scripts peuvent le faire réagir avec l'événement `avatar:say`.

## Git

- Faire des commits clairs, en français.
- Ne jamais committer `node_modules/` ni `dist/` (déjà dans `.gitignore`).

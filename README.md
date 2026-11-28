# Portfolio — Alex

> Portfolio de commercial B2B, style « scrapbook papier » : fond crème,
> papiers déchirés, scotch, titres serif, animations au scroll et un
> avatar qui accompagne le visiteur.

Site 100 % statique, fait en HTML + CSS + JavaScript « vanilla » (sans framework), avec [Vite](https://vite.dev) comme outil de développement.

---

## 1. Lancer le site sur ton ordinateur

**Une seule fois :** installe [Node.js](https://nodejs.org) (version LTS) et [Git](https://git-scm.com).

Ensuite, dans PowerShell (Windows) ou le Terminal (Mac), **dans le dossier du projet** :

```bash
npm install
```

```bash
npm run dev
```

Ouvre l'adresse affichée (en général http://localhost:5173). Le site se recharge tout seul quand tu modifies un fichier.
Pour arrêter : `Ctrl + C` dans le terminal.

> Astuce Windows : ouvre le dossier `portfolio-V1` dans l'Explorateur, clique dans la barre d'adresse, tape `powershell` puis Entrée. PowerShell s'ouvre directement au bon endroit.

Pour récupérer les dernières modifications depuis GitHub : `git pull` puis `npm install`.

---

## 2. Où modifier quoi ?

| Je veux changer…                                  | Fichier                          |
|---------------------------------------------------|----------------------------------|
| un texte, un chiffre, un lien, une FAQ, un projet | `src/content.js`                 |
| une couleur, une police, une taille, un arrondi   | `styles/tokens.css`              |
| les couleurs de mon avatar (peau, cheveux, tenue) | `styles/tokens.css` → « 7. AVATAR » |
| ce que dit l'avatar dans chaque section           | `src/content.js` → « 4. Avatar » |
| ma photo, les visuels des projets                 | `public/images/`                 |
| mon CV                                            | `public/cv-alex.pdf`             |
| l'ordre des sections                              | `src/render.js` (ordre des lignes dans `<main>`) |
| l'animation d'ouverture (textes, activer / couper) | `src/content.js` → « 5 bis » |
| la durée de l'animation d'ouverture               | `styles/tokens.css` → `--intro-tear-at`, `--intro-tear-duration` |

**Tu n'as jamais besoin de toucher au HTML ni au code JavaScript.**

### Modifier mes infos (`src/content.js`)

- Le fichier est découpé en sections numérotées (voir le sommaire en haut).
- Garde les guillemets autour des textes. Si un texte contient une apostrophe `'`, entoure-le de guillemets doubles : `"c'est moi"`.
- Un mot entre `*étoiles*` est mis en valeur (en italique dans les titres).
- Chaque info inventée est marquée `// TODO`. Dans VS Code : `Ctrl + F` → `TODO`.

### L'animation d'ouverture

À l'arrivée sur le site, une feuille de papier avec ton nom se déchire en deux pour révéler l'accueil.

- Elle ne joue qu'**une fois par visite** : si on recharge la page, elle ne revient pas (`oncePerSession: false` pour la voir à chaque fois, pratique pour la tester).
- Un clic, une touche ou un coup de molette la passe.
- Elle est désactivée automatiquement pour les personnes qui préfèrent moins d'animations.
- `enabled: false` dans `content.js` la supprime complètement.

> Pour la revoir pendant tes tests : ouvre le site dans un nouvel onglet (ou une fenêtre de navigation privée).

### Changer ma photo

1. Mets ta photo (format portrait, environ 600 × 700 px, en `.jpg` ou `.webp`) dans `public/images/`, par exemple `photo-alex.jpg`.
2. Dans `src/content.js`, remplace `photo: 'images/photo-alex.svg'` par `photo: 'images/photo-alex.jpg'`.

Même principe pour les visuels des projets (`image:` dans la section 9).

---

## 3. Changer le design (`styles/tokens.css`)

Tout le look du site est piloté par ce seul fichier :

1. **Palette** : crème `#fff3e7`, encre `#030302`, menthe, jaune, pervenche, ciel…
2. **Rôles** : à quoi sert chaque couleur (`--bg-page`, `--text-strong`, `--btn-primary-bg`…). C'est ici qu'il vaut mieux modifier.
3. **Typographie** : Source Serif 4 pour les titres, Inter pour le texte, et les tailles.
4. **Espacements & mise en page**.
5. **Formes & ombres** : arrondis, ombres douces en plusieurs couches.
6. **Textures papier** : grain (`--texture-grain: none;` pour l'enlever), papier ligné, quadrillé, à points, bords déchirés.
7. **Avatar** : couleurs de peau, cheveux, tenue.
8. **Animations** : durées, délais, décalage entre les apparitions.

Exemple : pour un ciel plus jaune dans le hero, change `--bg-hero`.

### Les éléments « papier » (pour aller plus loin)

- `.torn` : déchire les bords d'un élément (variantes `.torn--x`, `.torn--top`, `.torn--b`).
- `.paper paper--mint paper--grid` : un morceau de papier décoratif (couleurs : `mint`, `marigold`, `periwinkle`, `sky`, `white`, `canvas` ; motifs : `lines`, `grid`, `dots`).
- `.tape` : un bout de scotch.
- `data-reveal` sur n'importe quel élément : il apparaît au scroll (variantes `paper`, `left`, `right`, `scale`, `fade`).
- `data-parallax="0.15"` : l'élément bouge un peu pendant le scroll (effet de profondeur).

> Toutes les animations sont automatiquement réduites pour les personnes qui l'ont demandé dans leur système (`prefers-reduced-motion`).

---

## 4. Mettre le site en ligne gratuitement

### Option A — Netlify (le plus simple)

1. Crée un compte sur [netlify.com](https://www.netlify.com) (connexion avec GitHub).
2. **Add new site → Import an existing project → GitHub**, puis choisis le dépôt `portfolio-V1`.
3. Réglages :
   - **Branch to deploy** : ta branche (ex. `main`)
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
4. Clique sur **Deploy**. Ton site est en ligne en 1 minute sur une adresse du type `https://xxx.netlify.app`.
5. Dans **Site configuration → Change site name**, choisis une adresse plus jolie (ex. `alex-commercial.netlify.app`).
6. Reporte cette adresse dans `src/content.js` → `site.url`, puis pousse sur GitHub : Netlify remet le site à jour automatiquement à chaque `git push`.

### Option B — GitHub Pages

1. Dans ton dépôt GitHub : **Settings → Pages → Source : GitHub Actions**.
2. Crée le fichier `.github/workflows/deploy.yml` avec ce contenu :

```yaml
name: Déploiement GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```

3. Pousse sur la branche `main`. Le site sera en ligne sur `https://TON-PSEUDO.github.io/portfolio-V1/`.

Le site utilise des chemins relatifs : il fonctionne aussi dans un sous-dossier comme celui de GitHub Pages.

### Vérifier la qualité (Lighthouse)

Une fois en ligne, ouvre ton site dans **Chrome** → clic droit → **Inspecter** → onglet **Lighthouse** → **Analyser le chargement de la page**. Objectif : 90+ partout.

---

## 5. Comment le projet est organisé

```
/
├── index.html              ← squelette de la page d'accueil (aucun texte)
├── mentions-legales.html   ← squelette des mentions légales
├── vite.config.js          ← remplit les pages avec content.js au build
├── src/
│   ├── content.js          ← TOUT le contenu éditable
│   ├── main.js             ← point d'entrée : styles + interactions
│   ├── render.js           ← assemble les sections (et leur ordre)
│   ├── components/         ← une fonction de rendu par section
│   └── interactions/       ← animation d'ouverture, nav, apparitions,
│                              parallaxe, trait du parcours, compteurs,
│                              mot qui tourne, fenêtres projets,
│                              copie de l'email, avatar
├── styles/
│   ├── tokens.css          ← TOUT le design
│   ├── base.css            ← règles générales (textes, boutons…)
│   └── sections.css        ← mise en forme de chaque section
└── public/                 ← images, CV, favicon (copiés tels quels)
```

La page est **générée au moment du build** à partir de `content.js` : le texte est déjà dans le HTML final. C'est meilleur pour Google et plus rapide à afficher. Le JavaScript ne sert qu'aux animations et interactions.

---

## 6. Checklist de personnalisation

### Identité et liens
- [ ] Nom de famille (`person.lastName`)
- [ ] Photo (`public/images/`, puis `person.photo`) : elle apparaît dans la nav et le polaroid
- [ ] Lien Calendly (`links.calendly`)
- [ ] Email pro (`links.email`)
- [ ] LinkedIn (`links.linkedin`)
- [ ] CV : remplace `public/cv-alex.pdf` (garde le même nom)

### Textes et chiffres (inventés pour l'instant)
- [ ] Disponibilité (hero, post-it « Disponible », FAQ)
- [ ] Langues (post-it « Langues »)
- [ ] Légende du polaroid (`about.photoCaption`)
- [ ] Chiffres du parcours (`parcours.items[].results`)
- [ ] Les 4 chiffres clés (`chiffres.stats`)
- [ ] Tes vrais outils (`chiffres.tools`)
- [ ] Détails et résultats des 3 projets (`projets.items[].details`)
- [ ] Réponses de la FAQ (résultats, dispo, loisirs)

### Visuels
- [ ] Visuels des 3 projets (`public/images/projet-*.svg`)
- [ ] Image de partage LinkedIn (`public/images/og-image.png`, 1200 × 630)

### Avatar
- [ ] Couleurs peau / cheveux / tenue (`styles/tokens.css` → « 7. AVATAR »)
- [ ] Ses messages (`avatar.sections` et `hero.bubble`)

### Mise en ligne
- [ ] Adresse du site (`site.url`), après le déploiement
- [ ] Mentions légales : adresse et hébergeur (`legal.sections`)

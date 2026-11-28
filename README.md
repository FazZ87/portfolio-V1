# Portfolio « Pipeline » — Alex

> Le visiteur est un prospect : le site suit un cycle de vente en 6 étapes,
> de la **prospection** au **closing**.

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
| les couleurs de mon avatar (peau, cheveux, tenue) | `styles/tokens.css` → « 6. AVATAR » |
| ma photo, le QR code, les visuels des projets     | `public/images/`                 |
| mon CV                                            | `public/cv-alex.pdf`             |
| afficher ou masquer le format « pipeline »        | `src/content.js` → `settings.pipelineUi` |

**Tu n'as jamais besoin de toucher au HTML ni au code JavaScript.**

### Modifier mes infos (`src/content.js`)

- Le fichier est découpé en sections numérotées (voir le sommaire en haut).
- Garde les guillemets autour des textes. Si un texte contient une apostrophe `'`, entoure-le de guillemets doubles : `"c'est moi"`.
- Un mot entre `*étoiles*` est mis en valeur (en italique dans les titres).
- Chaque info inventée est marquée `// TODO`. Dans VS Code : `Ctrl + F` → `TODO`.

### Format « pipeline » ou format classique

Dans `src/content.js`, tout en haut :

```js
const settings = {
  pipelineUi: true,   // ← mets false pour le format classique
};
```

- `true` : nav avec la **fiche deal** (étape + % de closing) et **fil du deal** qui relie les sections.
- `false` : nav classique (Profil, Parcours, Projets, FAQ, Contact) et petits titres simples.

Le reste (avatar, faux CRM du hero, simulateur, bon de commande…) fonctionne dans les deux cas.

### Changer ma photo

1. Mets ta photo (carrée, environ 480 × 480 px, en `.jpg` ou `.webp`) dans `public/images/`, par exemple `photo-alex.jpg`.
2. Dans `src/content.js`, remplace `photo: 'images/photo-alex.svg'` par `photo: 'images/photo-alex.jpg'`.

Même principe pour les visuels des projets (`image:` dans la section 9) et le QR code (`qr:` dans la section 6).

---

## 3. Changer le design (`styles/tokens.css`)

Tout le look du site est piloté par ce seul fichier :

1. **Palette** : les couleurs brutes (`--color-...`).
2. **Rôles** : à quoi sert chaque couleur (`--bg-page`, `--text-strong`, `--btn-primary-bg`…). C'est ici qu'il vaut mieux modifier.
3. **Typographie** : polices et tailles.
4. **Espacements & mise en page**.
5. **Formes** : arrondis, ombres, grain « papier » (`--texture-grain: none;` pour l'enlever).
6. **Avatar** : couleurs de peau, cheveux, tenue.
7. **Animations** : durées et délais.

Exemple : pour un fond de hero vert pâle, change `--bg-hero: var(--color-sky);` en `--bg-hero: var(--color-mint);`.

> Les animations sont automatiquement réduites pour les personnes qui l'ont demandé dans leur système (`prefers-reduced-motion`).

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
│   ├── render.js           ← assemble les sections
│   ├── components/         ← une fonction de rendu par section
│   └── interactions/       ← fiche deal, fil du deal, avatar, KPI,
│                              modales, mail annoté, simulateur, signature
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
- [ ] Photo (`public/images/`, puis `person.photo`)
- [ ] Lien Calendly (`links.calendly`)
- [ ] Email pro (`links.email`)
- [ ] Téléphone, ou `''` pour le masquer (`links.phone`)
- [ ] LinkedIn : lien + texte affiché (`links.linkedin`, `links.linkedinLabel`)
- [ ] CV : remplace `public/cv-alex.pdf` (garde le même nom)
- [ ] QR code vers ton LinkedIn (`public/images/`, puis `hero.card.qr`)

### Chiffres (tous inventés pour l'instant)
- [ ] Hero : appels, démos, deals (`hero.proofs`)
- [ ] Dashboard : 4 KPI + tendances (`decouverte.dashboard.kpis`)
- [ ] Graphique : démos par semaine (`decouverte.dashboard.chart.values`)
- [ ] Timeline : chiffres LIJE et K-Way (`decouverte.timeline[].metrics`)
- [ ] Projets : résultats et outils (`demo.projects[].details`)
- [ ] FAQ : chiffres de la 1re réponse (`objections.items`)

### Infos perso
- [ ] Disponibilité (hero, fiche lead, FAQ, bon de commande)
- [ ] Langues et niveau (`qualification.record.fields`)
- [ ] Texte « Qui je suis » (`qualification.about`)

### Projets et exemples
- [ ] Bénéfice réel d'i-Topo (contexte du projet, simulateur, mail)
- [ ] Mail de prospection : un vrai mail anonymisé (`demo.mail`)
- [ ] Exemple de message IA (`demo.ai.example`)
- [ ] Visuels des 3 projets (`public/images/projet-*.svg`)
- [ ] Détails de Fonds de Commerce et du CARR (actions, résultats)

### Avatar
- [ ] Couleurs peau / cheveux / tenue (`styles/tokens.css` → « 6. AVATAR »)
- [ ] Ses messages, étape par étape (`pipeline[].avatar.says`)

### Mise en ligne
- [ ] Adresse du site (`site.url`), après le déploiement
- [ ] Image de partage LinkedIn (`public/images/og-image.png`, 1200 × 630)
- [ ] Mentions légales : adresse et hébergeur (`legal.sections`)
- [ ] Choisir `pipelineUi: true` ou `false`

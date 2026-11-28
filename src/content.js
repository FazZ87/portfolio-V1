/* =====================================================================
   CONTENT.JS — TOUT le contenu du site est ici.
   ---------------------------------------------------------------------
   👉 Tu veux changer un texte, un chiffre, un lien ? C'est ici et
      nulle part ailleurs. Pas besoin de toucher au HTML ni au code.

   Petites règles d'écriture :
   - Garde les guillemets autour des textes : 'mon texte'.
     Si ton texte contient une apostrophe, utilise des guillemets
     doubles : "c'est moi" (ou des backticks `c'est moi`).
   - Mets un mot entre *étoiles* pour le mettre en valeur
     (italique dans les titres : 'Je transforme des inconnus en *clients*.').
   - Chaque info inventée est marquée  // TODO: à remplacer
     → fais une recherche « TODO » dans ce fichier pour toutes les voir.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. IDENTITÉ & LIENS (réutilisés partout dans le site)
   --------------------------------------------------------------------- */
const person = {
  firstName: 'Alex',
  lastName: '[NOM]', // TODO: à remplacer (ton nom de famille)
  jobTitle: 'Commercial B2B SaaS',
  company: 'LIJE Technologies',
  contract: 'Alternance',
  city: 'Limoges',
  region: 'Nouvelle-Aquitaine',
  photo: 'images/photo-alex.svg', // TODO: remplace par ta photo (ex. images/photo-alex.jpg, carrée)
  photoAlt: 'Portrait d’Alex',
};

const links = {
  calendly: 'https://calendly.com/TON-LIEN/15min', // TODO: à remplacer (ton lien Calendly)
  email: 'alex.nom@email.fr', // TODO: à remplacer (ton email pro)
  phone: '06 00 00 00 00', // TODO: à remplacer (ou mets '' pour ne pas l'afficher)
  linkedin: 'https://www.linkedin.com/in/TON-PROFIL', // TODO: à remplacer
  linkedinLabel: 'linkedin.com/in/TON-PROFIL', // TODO: à remplacer
  cv: 'cv-alex.pdf', // TODO: remplace le fichier public/cv-alex.pdf par ton vrai CV
};

/* ---------------------------------------------------------------------
   2. RÉFÉRENCEMENT (onglet du navigateur, Google, partage LinkedIn)
   --------------------------------------------------------------------- */
const site = {
  lang: 'fr',
  title: `${person.firstName} ${person.lastName} — Commercial B2B SaaS & chargé d'affaires IT`,
  description:
    "Commercial B2B en alternance chez LIJE Technologies (SaaS BTP). Prospection, démo, closing. Je cherche un poste de commercial IT / chargé d'affaires IT. Basé à Limoges.",
  url: 'https://TON-SITE.netlify.app', // TODO: à remplacer (l'adresse finale de ton site, sans / à la fin)
  ogImage: '/images/og-image.png', // TODO: remplace public/images/og-image.png (1200 × 630 px)
  skipLink: 'Aller au contenu',
};

/* ---------------------------------------------------------------------
   3. LE PIPELINE — les 6 étapes du site (= les 6 sections)
   ---------------------------------------------------------------------
   - id          : ne change pas (sert aux liens internes)
   - label       : nom de l'étape
   - probability : probabilité de closing affichée dans la fiche deal
   - nextAction  : « prochaine action » affichée dans la fiche deal
   - avatar.says : ce que ton avatar dit quand le visiteur arrive ici
   - avatar.pose : l'accessoire de l'avatar (headset, clipboard, map,
                   laptop, shield, pen) — ne pas inventer d'autre nom
   --------------------------------------------------------------------- */
const pipeline = [
  {
    id: 'prospection',
    label: 'Prospection',
    probability: 10,
    nextAction: 'Faire connaissance',
    avatar: { pose: 'headset', says: 'Oh, un nouveau lead ! Bienvenue, c’est toi 👋' },
  },
  {
    id: 'qualification',
    label: 'Qualification',
    probability: 25,
    nextAction: 'Vérifier le fit',
    avatar: { pose: 'clipboard', says: 'On se qualifie mutuellement ? Voici ma fiche.' },
  },
  {
    id: 'decouverte',
    label: 'Découverte',
    probability: 45,
    nextAction: 'Creuser le parcours',
    avatar: { pose: 'map', says: 'Petit tour de mon parcours, chiffres à l’appui.' },
  },
  {
    id: 'demo',
    label: 'Démo',
    probability: 65,
    nextAction: 'Montrer des preuves',
    avatar: { pose: 'laptop', says: 'Place à la démo. Partage d’écran en cours… 💻' },
  },
  {
    id: 'objections',
    label: 'Objections',
    probability: 85,
    nextAction: 'Lever les doutes',
    avatar: { pose: 'shield', says: 'Vas-y, balance tes objections. Je suis prêt.' },
  },
  {
    id: 'closing',
    label: 'Closing',
    probability: 100,
    nextAction: 'Caler un call de 15 min',
    avatar: { pose: 'pen', says: 'Deal en bonne voie. On signe ? ✍️' },
  },
];

/* ---------------------------------------------------------------------
   4. NAVIGATION + FICHE DEAL (barre flottante en haut)
   --------------------------------------------------------------------- */
const header = {
  homeLabel: 'Retour en haut',
  dealTitle: 'Deal : toi × Alex',
  stageWord: 'Étape',
  probabilityLabel: 'Probabilité de closing',
  nextActionLabel: 'Prochaine action',
  stagesTitle: 'Les 6 étapes du pipeline',
  navLabel: 'Pipeline de vente : navigation dans le site',
  cta: 'On cale un call ?',
  ctaShort: 'Un call ?',
  newTab: '(nouvel onglet)',
};

/* ---------------------------------------------------------------------
   5. AVATAR (le petit toi qui suit le visiteur en bas à droite)
   --------------------------------------------------------------------- */
const avatar = {
  name: person.firstName,
  status: 'En ligne · répond en 2 min', // petite blague de live chat
  openLabel: 'Afficher le message d’Alex',
  closeLabel: 'Masquer le message',
  typingLabel: 'Alex est en train d’écrire…',
};

/* ---------------------------------------------------------------------
   6. HERO — étape 1 : PROSPECTION
   --------------------------------------------------------------------- */
const hero = {
  notification: {
    title: 'Nouveau lead détecté',
    meta: 'à l’instant · source : ton navigateur',
  },

  // Titre principal. Variantes possibles (copie-colle celle que tu préfères) :
  //   'Les leads froids, je les *réchauffe*.'
  //   'Du premier appel à la *signature*.'
  title: 'Je transforme des inconnus en *clients*.',

  subtitle:
    'Commercial B2B SaaS en alternance · Prospection, démo, closing. Basé à Limoges.',

  targetLabel: 'Je vise',
  targets: [
    'Commercial IT',
    "Chargé d'affaires IT",
    'Business Developer',
    'Account Executive junior',
  ],
  availability: 'Dispo dès septembre 2027', // TODO: à remplacer

  ctaPrimary: 'Réserver 15 min',
  ctaSecondary: 'Télécharger mon CV',

  // La fausse fenêtre CRM sous le titre (vue « pipeline »)
  crm: {
    windowTitle: 'Pipeline · Recrutement 2027',
    ariaLabel: 'Illustration : un tableau de pipeline où tu es le nouveau lead',
    youCard: {
      name: 'Toi',
      meta: 'Recruteur · entreprise IT',
      score: '🔥 Lead chaud',
      value: '1 entretien',
    },
    // Autres cartes pour remplir le tableau (pure décoration)
    fakeCards: [
      { column: 'qualification', name: 'ESN régionale', meta: 'Chargé d’affaires IT' },
      { column: 'decouverte', name: 'Intégrateur cloud', meta: 'Business Developer' },
      { column: 'demo', name: 'Éditeur SaaS', meta: 'Account Executive' },
      { column: 'closing', name: 'LIJE Technologies', meta: 'Alternance ✅' },
    ],
  },

  // Mini-preuves chiffrées
  proofsTitle: 'En ce moment chez LIJE Technologies',
  proofs: [
    { value: '60', label: 'appels / semaine' }, // TODO: à remplacer
    { value: '35', label: 'démos en visio' }, // TODO: à remplacer
    { value: '9', label: 'deals signés' }, // TODO: à remplacer
  ],

  // La carte de visite qui se retourne
  card: {
    flipLabel: 'Retourner la carte',
    flipBackLabel: 'Revoir le recto',
    badge: 'Lead chaud 🔥',
    backTitle: 'On reste en contact ?',
    qr: 'images/qr-placeholder.svg', // TODO: génère un QR code vers ton LinkedIn ou ton site
    qrAlt: 'QR code vers mon profil LinkedIn',
    qrCaption: 'Scanne-moi, je ne mords pas.',
    labels: { email: 'Email', phone: 'Tél.', linkedin: 'LinkedIn', city: 'Ville' },
  },
};

/* ---------------------------------------------------------------------
   7. SECTIONS SUIVANTES — provisoire 🚧
   (seront remplies aux prochaines étapes du chantier)
   --------------------------------------------------------------------- */
const upcoming = {
  qualification: { title: 'Fiche lead : *Alex*' },
  decouverte: { title: 'Mon parcours, *côté CRM*' },
  demo: { title: 'Place à la *démo*' },
  objections: { title: 'Tes objections, *mes réponses*.' },
  closing: { title: 'Alors, on *signe* ?' },
  wip: '🚧 Section en construction : prochaine étape du chantier.',
};

/* ---------------------------------------------------------------------
   EXPORT — ne pas modifier
   --------------------------------------------------------------------- */
export const content = { person, links, site, pipeline, header, avatar, hero, upcoming };
export default content;

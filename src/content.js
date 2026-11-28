/* =====================================================================
   CONTENT.JS — TOUT le contenu du site est ici.
   ---------------------------------------------------------------------
   👉 Tu veux changer un texte, un chiffre, un lien ? C'est ici et
      nulle part ailleurs. Pas besoin de toucher au HTML ni au code.

   Petites règles d'écriture :
   - Garde les guillemets autour des textes : 'mon texte'.
     Si ton texte contient une apostrophe, utilise des guillemets
     doubles : "c'est moi" (ou des backticks `c'est moi`).
   - Mets un mot entre *étoiles* pour le surligner en vert
     (ex. 'Je transforme des inconnus en *clients*.').
   - Chaque info inventée est marquée  // TODO: à remplacer
     → fais une recherche « TODO » dans ce fichier pour toutes les voir.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. IDENTITÉ & LIENS (réutilisés partout dans le site)
   --------------------------------------------------------------------- */
const person = {
  firstName: 'Alex',
  lastName: '[NOM]', // TODO: à remplacer (ton nom de famille)
  initials: 'A.', // TODO: à remplacer (tes initiales, ex. 'AR')
  jobTitle: 'Commercial B2B SaaS',
  company: 'LIJE Technologies',
  contract: 'Alternance',
  city: 'Limoges',
  region: 'Nouvelle-Aquitaine',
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
  noJs: 'Le site fonctionne sans JavaScript, mais les animations ont besoin de lui.',
};

/* ---------------------------------------------------------------------
   3. LE PIPELINE — les 6 étapes du site (= les 6 sections)
   ---------------------------------------------------------------------
   - id : ne change pas (sert aux liens internes)
   - label : nom affiché dans la barre
   - probability : « probabilité de closing » affichée sur mobile
   --------------------------------------------------------------------- */
const pipeline = [
  { id: 'prospection', label: 'Prospection', probability: 10 },
  { id: 'qualification', label: 'Qualification', probability: 25 },
  { id: 'decouverte', label: 'Découverte', probability: 45 },
  { id: 'demo', label: 'Démo', probability: 65 },
  { id: 'objections', label: 'Objections', probability: 85 },
  { id: 'closing', label: 'Closing', probability: 100 },
];

/* ---------------------------------------------------------------------
   4. HEADER (barre du haut)
   --------------------------------------------------------------------- */
const header = {
  logoLabel: `${person.firstName} ${person.lastName} — retour en haut`,
  pipelineLabel: 'Pipeline de vente : navigation dans le site',
  stepWord: 'Étape',
  probabilityWord: 'deal à', // affiché sur mobile : « Étape 2/6 · deal à 25 % »
  menuOpenLabel: 'Voir les 6 étapes du pipeline',
  cta: 'On cale un call ?',
  ctaShort: 'Un call ?', // version courte affichée sur mobile
};

/* ---------------------------------------------------------------------
   5. HERO — étape 1 : PROSPECTION
   --------------------------------------------------------------------- */
const hero = {
  // La notif façon CRM qui apparaît en haut
  notification: {
    title: '🔔 Nouveau lead détecté',
    meta: 'à l’instant · source : ton navigateur',
    welcome: 'Bienvenue, c’est toi le lead 👀',
  },

  eyebrow: 'Étape 1 · Prospection',

  // Titre principal. Variantes possibles (copie-colle celle que tu préfères) :
  //   'Les leads froids, je les *réchauffe*.'
  //   'Du premier appel à la *signature*.'
  title: 'Je transforme des inconnus en *clients*.',

  subtitle:
    'Commercial B2B SaaS en alternance · Prospection, démo, closing. Basé à Limoges.',

  // Les postes visés (affichés en pastilles)
  targetLabel: '🎯 Je vise :',
  targets: [
    'Commercial IT',
    "Chargé d'affaires IT",
    'Business Developer',
    'Account Executive junior',
  ],
  availability: 'Dispo dès septembre 2027', // TODO: à remplacer

  ctaPrimary: 'Réserver 15 min',
  ctaSecondary: 'Télécharger mon CV',
  newTab: '(nouvel onglet)',

  // Mini-preuves chiffrées sous les boutons
  proofTitle: 'En ce moment chez LIJE Technologies',
  proofs: [
    { value: '60', unit: 'appels / sem.', label: 'en prospection' }, // TODO: à remplacer
    { value: '35', unit: 'démos', label: 'réalisées en visio' }, // TODO: à remplacer
    { value: '9', unit: 'deals', label: 'signés' }, // TODO: à remplacer
  ],

  // La carte de visite qui se retourne
  card: {
    flipLabel: 'Retourner la carte',
    flipBackLabel: 'Revoir le recto',
    hint: 'Psst… retourne ma carte !',
    photo: 'images/photo-alex.svg', // TODO: remplace par ta photo (ex. images/photo-alex.jpg)
    photoAlt: `Portrait de ${person.firstName}`,
    badge: 'Lead chaud 🔥',
    backTitle: 'On reste en contact ?',
    qr: 'images/qr-placeholder.svg', // TODO: génère un QR code vers ton LinkedIn ou ton site
    qrAlt: 'QR code vers mon profil LinkedIn',
    qrCaption: 'Scanne-moi, je ne mords pas.',
    labels: { email: 'Email', phone: 'Tél.', linkedin: 'LinkedIn', city: 'Ville' },
  },

  mascotAlt: '', // mascotte décorative : laisser vide
};

/* ---------------------------------------------------------------------
   6. SECTIONS SUIVANTES — provisoire 🚧
   (seront remplies aux prochaines étapes du chantier)
   --------------------------------------------------------------------- */
const upcoming = {
  qualification: { title: 'Fiche lead : Alex' },
  decouverte: { title: 'Mon parcours, côté CRM' },
  demo: { title: 'Place à la démo' },
  objections: { title: 'Tes objections, mes réponses.' },
  closing: { title: 'Alors, on signe ?' },
  wip: '🚧 Section en construction : prochaine étape du chantier.',
};

/* ---------------------------------------------------------------------
   EXPORT — ne pas modifier
   --------------------------------------------------------------------- */
export const content = { person, links, site, pipeline, header, hero, upcoming };
export default content;

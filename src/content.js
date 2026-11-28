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
     (italique dans les titres : 'Projets *sélectionnés*.').
   - Chaque info inventée est marquée  // TODO
     → fais une recherche « TODO » dans ce fichier pour toutes les voir.

   Sommaire :
     1. Identité & liens        7. Formation
     2. Référencement           8. En chiffres + outils
     3. Navigation              9. Projets
     4. Avatar                 10. Expertises
     5. Accueil (hero)         11. FAQ
        + animation d'ouverture
     6. À propos               12. Contact, footer, mentions légales
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. IDENTITÉ & LIENS (réutilisés partout dans le site)
   --------------------------------------------------------------------- */
const person = {
  firstName: 'Alex',
  lastName: '[NOM]', // TODO: ton nom de famille
  jobTitle: 'Commercial B2B SaaS',
  city: 'Limoges',
  photo: 'images/photo-alex.svg', // TODO: ta photo (ex. images/photo-alex.jpg, format portrait)
  photoAlt: 'Portrait d’Alex',
};

const links = {
  calendly: 'https://calendly.com/TON-LIEN/15min', // TODO: ton lien Calendly
  email: 'alex.nom@email.fr', // TODO: ton email pro
  linkedin: 'https://www.linkedin.com/in/TON-PROFIL', // TODO: ton profil LinkedIn
  cv: 'cv-alex.pdf', // TODO: remplace le fichier public/cv-alex.pdf par ton vrai CV
};

/* ---------------------------------------------------------------------
   2. RÉFÉRENCEMENT (onglet du navigateur, Google, partage LinkedIn)
   --------------------------------------------------------------------- */
const site = {
  lang: 'fr',
  title: `${person.firstName} ${person.lastName} — Commercial B2B SaaS · Portfolio`,
  description:
    "Commercial B2B en alternance chez LIJE Technologies (SaaS BTP), étudiant en BUT TC à Limoges. Je cherche un poste de commercial IT / chargé d'affaires IT pour septembre 2027.",
  url: 'https://TON-SITE.netlify.app', // TODO: l'adresse finale de ton site, sans / à la fin
  ogImage: '/images/og-image.png', // TODO: remplace public/images/og-image.png (1200 × 630 px)
  skipLink: 'Aller au contenu',
  newTab: '(nouvel onglet)',
};

/* ---------------------------------------------------------------------
   3. NAVIGATION (barre flottante en haut)
   --------------------------------------------------------------------- */
const nav = {
  label: 'Navigation principale',
  homeLabel: 'Retour en haut',
  menuLabel: 'Menu',
  links: [
    { id: 'parcours', label: 'Parcours' },
    { id: 'projets', label: 'Projets' },
    { id: 'expertises', label: 'Expertises' },
    { id: 'faq', label: 'FAQ' },
  ],
  cta: 'Me contacter',
};

/* ---------------------------------------------------------------------
   4. AVATAR — ton double illustré qui accompagne le visiteur
   ---------------------------------------------------------------------
   Dans le hero, il dit bonjour. Ensuite, il apparaît en bas à droite
   et commente chaque section.
   pose = accessoire : none, headset, clipboard, map, cap, laptop,
          shield, pen, party (ne pas inventer d'autre nom)
   --------------------------------------------------------------------- */
const avatar = {
  name: person.firstName,
  status: 'En ligne',
  openLabel: 'Afficher le message d’Alex',
  closeLabel: 'Masquer le message',
  typingLabel: 'Alex est en train d’écrire…',
  sections: {
    apropos: { pose: 'none', says: 'Ça, c’est moi. En vrai, je souris autant.' },
    parcours: { pose: 'map', says: 'Du comptoir au SaaS : voici le chemin.' },
    formation: { pose: 'cap', says: 'Côté études, je suis en dernière année.' },
    chiffres: { pose: 'clipboard', says: 'Les chiffres, c’est ce qui parle le mieux.' },
    projets: { pose: 'laptop', says: 'Quelques projets dont je suis fier.' },
    expertises: { pose: 'headset', says: 'Voilà ce que j’apporte à une équipe.' },
    faq: { pose: 'shield', says: 'Une question ? Je réponds à tout.' },
    contact: { pose: 'pen', says: 'On en parle autour d’un café ? ☕' },
  },
  emailCopied: 'Bien reçu ! J’attends ton message 😉',
};

/* ---------------------------------------------------------------------
   5. ACCUEIL (hero)
   --------------------------------------------------------------------- */
const hero = {
  bubble: 'Ah, un visiteur ! Fais comme chez toi, je te fais visiter 👋',
  eyebrow: `${person.firstName} ${person.lastName} · ${person.jobTitle}`,
  // Titre : « Un commercial qui parle » + un mot qui change tout seul
  titleStart: 'Un commercial qui parle',
  rotatingWords: ['SaaS', 'BTP', 'IA', 'terrain', 'client'],
  subtitle:
    "Commercial B2B en alternance chez LIJE Technologies et étudiant en BUT TC à Limoges. Je cherche mon prochain poste de commercial IT ou chargé d'affaires IT.",
  ctaPrimary: 'Me contacter',
  ctaSecondary: 'Télécharger mon CV',
  availability: 'Disponible dès septembre 2027', // TODO
};

/* ---------------------------------------------------------------------
   5 bis. ANIMATION D'OUVERTURE
   ---------------------------------------------------------------------
   Une feuille de papier avec ton nom se déchire pour révéler le site.
   Elle joue à chaque chargement de la page (oncePerSession: true
   pour ne la montrer qu'une fois par visite), se passe d'un clic
   ou d'une touche, et est désactivée si le visiteur a demandé moins
   d'animations dans son système.
   Les durées se règlent dans tokens.css (« 8. ANIMATIONS »).
   --------------------------------------------------------------------- */
const intro = {
  enabled: true, // false = pas d'animation d'ouverture
  oncePerSession: false, // true = une seule fois par visite (pas à chaque rechargement)
  kicker: 'Portfolio · 2026',
  name: `${person.firstName} ${person.lastName}`,
  caption: 'Commercial B2B · Limoges',
};

/* ---------------------------------------------------------------------
   6. À PROPOS
   --------------------------------------------------------------------- */
const about = {
  title: 'Enchanté, moi c’est *Alex*.',
  photoCaption: 'Limoges, 2026', // TODO
  paragraphs: [
    "Passionné d'IA et de business en ligne, j'ai l'esprit entrepreneur depuis toujours.",
    "J'ai appris la vente là où ça ne pardonne pas : en boutique, face au client, avec un objectif à tenir chaque jour. Aujourd'hui, je vends un logiciel à des professionnels du BTP.",
    'Le terrain a changé, le réflexe est resté : écouter d’abord, proposer ensuite.',
  ],
  facts: [
    { label: 'Basé à', value: 'Limoges' },
    { label: 'Disponible', value: 'Sept. 2027' }, // TODO
    { label: 'Langues', value: 'FR · EN (B2)' }, // TODO
    { label: 'Je vise', value: 'Commercial IT' },
  ],
};

/* ---------------------------------------------------------------------
   7. PARCOURS + FORMATION
   --------------------------------------------------------------------- */
const parcours = {
  title: 'Du comptoir au *SaaS*.',
  intro: 'Deux expériences, deux façons de vendre. La même envie de convaincre.',
  items: [
    {
      dates: 'Sept. 2026 → aujourd’hui',
      company: 'LIJE Technologies',
      type: 'Alternance',
      role: 'Commercial B2B',
      text: "Je vends i-Topo, une application SaaS pour les professionnels du BTP : prospection par téléphone, mail et LinkedIn, démos en visio, suivi des opportunités dans noCRM.",
      results: ['60 appels / semaine', '18 % de prise de RDV', '9 deals signés'], // TODO
      color: 'periwinkle',
    },
    {
      dates: 'Sept. 2025 → août 2026',
      company: 'K-Way Limoges',
      type: 'Groupe LOTHAIRE',
      role: 'Conseiller de vente',
      text: 'Vente en magasin, conseil client et objectifs de chiffre d’affaires au quotidien.',
      results: ['112 % de l’objectif annuel', 'Panier moyen +14 %', 'Top vendeur 3 mois'], // TODO
      color: 'mint',
    },
  ],
};

const formation = {
  title: 'Apprendre sur le *terrain*.',
  intro: 'Un BUT, et toujours un pied en entreprise.',
  dates: '2024 → 2027',
  degree: 'BUT Techniques de Commercialisation',
  school: 'IUT du Limousin · Limoges',
  track: 'Parcours Marketing et Management du Point de Vente (MMPV)',
  learnTitle: 'Ce que j’y apprends',
  learn: [
    'Négociation commerciale',
    'Études de marché',
    'Marketing digital',
    'Relation client',
    'Management d’équipe',
    'Gestion et pilotage',
  ],
  note: 'En alternance depuis septembre 2026.',
};

/* ---------------------------------------------------------------------
   8. EN CHIFFRES + OUTILS
   --------------------------------------------------------------------- */
const chiffres = {
  title: 'En *chiffres*.',
  intro: 'Ce que je mesure, je peux l’améliorer.',
  stats: [
    { value: 60, suffix: '', label: 'appels par semaine', color: 'marigold' }, // TODO
    { value: 18, suffix: ' %', label: 'de prise de rendez-vous', color: 'mint' }, // TODO
    { value: 35, suffix: '', label: 'démos réalisées en visio', color: 'periwinkle' }, // TODO
    { value: 9, suffix: '', label: 'deals signés en 3 mois', color: 'marigold' }, // TODO
  ],
  toolsTitle: 'Mes outils au quotidien',
  tools: [
    'noCRM',
    'LinkedIn',
    'Sales Navigator', // TODO: garde seulement les outils que tu utilises
    'HubSpot', // TODO
    'Google Meet',
    'Google Workspace',
    'Excel',
    'Canva',
    'ChatGPT',
    'Claude',
    'Notion', // TODO
    'Teams', // TODO
  ],
};

/* ---------------------------------------------------------------------
   9. PROJETS
   --------------------------------------------------------------------- */
const projets = {
  title: 'Projets *sélectionnés*.',
  intro: 'Trois projets, trois façons de mettre les mains dans le cambouis.',
  openLabel: 'Voir le projet',
  closeLabel: 'Fermer',
  headings: {
    context: 'Contexte',
    role: 'Mon rôle',
    actions: 'Ce que j’ai fait',
    results: 'Résultats',
    tools: 'Outils',
  },
  items: [
    {
      id: 'itopo',
      tag: 'SaaS · BTP',
      title: 'i-Topo',
      summary: 'Vendre un logiciel métier à des entreprises du BTP, de la prospection à la démo.',
      color: 'periwinkle',
      image: 'images/projet-itopo.svg', // TODO: une capture (anonymisée) ou un visuel
      imageAlt: 'Visuel du projet i-Topo',
      details: {
        context:
          'i-Topo est une application SaaS pour les professionnels du BTP et de la construction. Ma mission : décrocher des rendez-vous qualifiés et faire des démos qui convertissent.', // TODO: précise le bénéfice principal d'i-Topo
        role: 'Commercial B2B en alternance, de la recherche de comptes jusqu’à la signature.',
        actions: [
          'Cible : entreprises du BTP de 10 à 200 salariés (dirigeants, conducteurs de travaux).', // TODO
          'Séquence multicanale sur 3 semaines : appel, mail, LinkedIn, relance.',
          'Démo en visio de 20 minutes, construite à partir des besoins entendus au téléphone.',
          'Suivi de chaque opportunité dans noCRM, avec une prochaine action toujours datée.',
        ],
        results: ['18 % de prise de RDV', '35 démos', '9 deals signés'], // TODO
        tools: ['noCRM', 'LinkedIn', 'Google Meet', 'IA générative'], // TODO
      },
    },
    {
      id: 'fonds',
      tag: 'Projet perso · IA',
      title: 'Fonds de Commerce',
      summary: 'Un jeu de simulation pour apprendre à créer son entreprise, développé avec l’IA.',
      color: 'marigold',
      image: 'images/projet-fonds.svg', // TODO: une capture du jeu
      imageAlt: 'Visuel du jeu Fonds de Commerce',
      details: {
        context:
          'Créer une entreprise, ça s’apprend mieux en jouant. Fonds de Commerce simule les premières décisions d’un entrepreneur : budget, prix, clients.',
        role: 'Porteur du projet : concept, game design, contenus pédagogiques. Développement assisté par l’IA (Claude Code).',
        actions: [
          'Mécaniques de jeu construites à partir de mes cours de gestion et de marketing.',
          'Développement avec Claude Code : je décris, je teste, j’ajuste.',
          'Tests auprès d’étudiants pour régler la difficulté.', // TODO
        ],
        results: ['Prototype jouable', 'En cours de développement'], // TODO
        tools: ['Claude Code', 'IA générative', 'Game design'],
      },
    },
    {
      id: 'carr',
      tag: 'Associatif · Com’',
      title: 'CARR',
      summary: 'La refonte de la communication d’un club de foot local, à Rilhac-Rancon.',
      color: 'mint',
      image: 'images/projet-carr.svg', // TODO: un visuel du club
      imageAlt: 'Visuel du projet CARR',
      details: {
        context: 'Le club de football de Rilhac-Rancon avait une communication vieillissante et peu visible.',
        role: 'Refonte de l’identité et des supports de communication.',
        actions: [
          'Audit de la communication existante (réseaux, affiches, partenaires).', // TODO
          'Nouvelle charte graphique et modèles pour les réseaux sociaux.',
          'Supports pour les partenaires et sponsors du club.',
        ],
        results: ['Identité refondue', 'Supports livrés au club'], // TODO: ajoute un chiffre (abonnés, sponsors…)
        tools: ['Canva', 'Réseaux sociaux'], // TODO
      },
    },
  ],
};

/* ---------------------------------------------------------------------
   10. EXPERTISES — « Ce que j'apporte à une équipe »
   --------------------------------------------------------------------- */
const expertises = {
  title: 'Ce que j’apporte à une *équipe*.',
  intro: 'Le sens du contact, la rigueur du suivi, et un vrai goût pour les outils.',
  toolsLabel: 'Outils & méthodes',
  items: [
    {
      title: 'Prospection',
      text: 'Trouver les bons comptes, ouvrir la conversation et décrocher le rendez-vous.',
      tools: ['Téléphone', 'Mail', 'LinkedIn', 'Séquences'],
      color: 'marigold',
    },
    {
      title: 'Démo & négociation',
      text: 'Partir du besoin du client, montrer ce qui compte pour lui, traiter les objections.',
      tools: ['Démo visio', 'Découverte', 'Closing'],
      color: 'periwinkle',
    },
    {
      title: 'Relation client',
      text: 'Écouter, conseiller, suivre. Un client bien suivi, c’est un client qui revient.',
      tools: ['CRM', 'Relances', 'Conseil'],
      color: 'mint',
    },
    {
      title: 'IA & productivité',
      text: 'L’IA prépare mes recherches et mes premiers jets. Je garde le jugement et la relation.',
      tools: ['ChatGPT', 'Claude', 'Automatisation'],
      color: 'marigold',
    },
  ],
};

/* ---------------------------------------------------------------------
   11. FAQ — « Une question ? Demande-moi. »
   --------------------------------------------------------------------- */
const faq = {
  title: 'Une question ? *Demande-moi.*',
  items: [
    {
      q: 'Que fais-tu aujourd’hui chez LIJE Technologies ?',
      a: 'Je vends i-Topo, un logiciel pour les pros du BTP. Je trouve les entreprises, je décroche les rendez-vous, je fais les démos en visio et je suis les opportunités jusqu’à la signature.',
    },
    {
      q: 'Comment tout a commencé ?',
      a: 'Derrière un comptoir, chez K-Way. J’y ai appris à lire un client en quelques secondes et à tenir un objectif chaque jour. L’alternance chez LIJE m’a ensuite ouvert les portes de la vente B2B.',
    },
    {
      q: 'Pourquoi le commercial IT ?',
      a: "Parce qu'on y vend des solutions, pas des produits. Comprendre un métier, trouver le vrai problème et construire la réponse : c'est exactement ce qui me plaît.",
    },
    {
      q: 'Tu sais vendre un produit technique sans être développeur ?',
      a: "Mes clients ne sont pas développeurs non plus. Mon rôle, c'est de traduire la technique en bénéfices concrets. Et quand une question va trop loin, je ne bluffe pas : je reviens avec la bonne réponse.",
    },
    {
      q: 'Quels résultats es-tu le plus fier d’avoir obtenus ?',
      a: '112 % de mon objectif annuel chez K-Way, puis mes 9 premiers deals signés chez LIJE en 3 mois.', // TODO
    },
    {
      q: 'Tu es disponible quand ?',
      a: 'Dès septembre 2027, en CDI. Basé à Limoges, ouvert à toute la Nouvelle-Aquitaine et au télétravail partiel.', // TODO
    },
    {
      q: 'Et en dehors du travail ?',
      a: 'Je teste tout ce qui touche à l’IA, je développe mon jeu Fonds de Commerce et je reste fidèle au foot local.', // TODO
    },
  ],
};

/* ---------------------------------------------------------------------
   12. CONTACT, FOOTER, MENTIONS LÉGALES
   --------------------------------------------------------------------- */
const contact = {
  title: 'On en *parle* ?',
  intro: 'Un poste à pourvoir, une question, un café ? Je réponds vite.',
  copyLabel: 'Copier l’adresse',
  copiedLabel: 'Adresse copiée !',
  calendly: 'Réserver 15 min',
  linkedin: 'LinkedIn',
  cv: 'Mon CV',
};

const footer = {
  thanks: 'Merci de ta visite 👋',
  linksTitle: 'Liens',
  links: { linkedin: 'LinkedIn', email: 'Email', cv: 'CV', legal: 'Mentions légales' },
  copyright: `© 2026 ${person.firstName} ${person.lastName}`,
  madeWith: 'Fait main à Limoges',
  backToTop: 'Retour en haut ↑',
};

const legal = {
  title: 'Mentions légales',
  pageTitle: `Mentions légales — ${person.firstName} ${person.lastName}`,
  back: '← Retour au portfolio',
  sections: [
    {
      title: 'Éditeur du site',
      text: `${person.firstName} ${person.lastName}, particulier. Adresse : [ADRESSE]. Contact : ${links.email}.`, // TODO
    },
    {
      title: 'Hébergement',
      text: 'Netlify, Inc. — 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis — netlify.com', // TODO: à adapter si autre hébergeur
    },
    {
      title: 'Données personnelles',
      text: 'Ce site ne dépose aucun cookie et ne collecte aucune donnée personnelle. Les liens vers Calendly et LinkedIn mènent vers des services tiers qui ont leur propre politique de confidentialité.',
    },
    {
      title: 'Propriété intellectuelle',
      text: `Les textes, visuels et l'avatar de ce site sont la propriété de ${person.firstName} ${person.lastName}, sauf mention contraire. Les marques citées appartiennent à leurs propriétaires respectifs.`,
    },
    {
      title: 'Crédits',
      text: 'Polices : Source Serif 4 et Inter (licence SIL Open Font).',
    },
  ],
};

/* ---------------------------------------------------------------------
   EXPORT — ne pas modifier
   --------------------------------------------------------------------- */
export const content = {
  person,
  links,
  site,
  nav,
  avatar,
  hero,
  intro,
  about,
  parcours,
  formation,
  chiffres,
  projets,
  expertises,
  faq,
  contact,
  footer,
  legal,
};
export default content;

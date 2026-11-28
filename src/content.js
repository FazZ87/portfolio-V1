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

   Sommaire :
     0. Réglages (afficher ou non le format « pipeline »)
     1. Identité & liens
     2. Référencement
     3. Les 6 étapes (sections)
     4. Navigation
     5. Avatar
     6. Hero (Prospection)
     7. Qualification (fiche lead)
     8. Découverte (dashboard, parcours, apprentissages)
     9. Démo (projets, mail annoté, simulateur, IA)
    10. Objections (FAQ)
    11. Closing (contact + bon de commande)
    12. Footer
    13. Mentions légales
   ===================================================================== */

/* ---------------------------------------------------------------------
   0. RÉGLAGES
   --------------------------------------------------------------------- */
const settings = {
  // true  → nav avec « fiche deal » + fil du deal qui relie les sections
  // false → nav classique (Profil, Parcours…) + titres de section simples
  pipelineUi: true,
};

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
  newTab: '(nouvel onglet)',
};

/* ---------------------------------------------------------------------
   3. LES 6 ÉTAPES DU SITE (= les 6 sections)
   ---------------------------------------------------------------------
   - id          : ne change pas (sert aux liens internes)
   - label       : nom de l'étape du pipeline
   - navLabel    : nom utilisé dans la nav classique (si pipelineUi: false)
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
    navLabel: 'Accueil',
    probability: 10,
    nextAction: 'Faire connaissance',
    avatar: { pose: 'headset', says: 'Oh, un nouveau lead ! Bienvenue, c’est toi 👋' },
  },
  {
    id: 'qualification',
    label: 'Qualification',
    navLabel: 'Profil',
    probability: 25,
    nextAction: 'Vérifier le fit',
    avatar: { pose: 'clipboard', says: 'On se qualifie mutuellement ? Voici ma fiche.' },
  },
  {
    id: 'decouverte',
    label: 'Découverte',
    navLabel: 'Parcours',
    probability: 45,
    nextAction: 'Creuser le parcours',
    avatar: { pose: 'map', says: 'Petit tour de mon parcours, chiffres à l’appui.' },
  },
  {
    id: 'demo',
    label: 'Démo',
    navLabel: 'Projets',
    probability: 65,
    nextAction: 'Montrer des preuves',
    avatar: { pose: 'laptop', says: 'Place à la démo. Partage d’écran en cours… 💻' },
  },
  {
    id: 'objections',
    label: 'Objections',
    navLabel: 'FAQ',
    probability: 85,
    nextAction: 'Lever les doutes',
    avatar: { pose: 'shield', says: 'Vas-y, balance tes objections. Je suis prêt.' },
  },
  {
    id: 'closing',
    label: 'Closing',
    navLabel: 'Contact',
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
  navLabel: 'Navigation principale',
  menuLabel: 'Menu',
  cta: 'On cale un call ?',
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
  // Messages spéciaux déclenchés par certaines actions du visiteur
  reactions: {
    simulator: 'Belle objection. Je la note pour mon prochain call 😏',
    signed: 'DEAL SIGNÉ ! 🎉 Il ne reste plus qu’à caler le call.',
  },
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
    labels: { email: 'Email', phone: 'Tél.', linkedin: 'LinkedIn' },
  },
};

/* ---------------------------------------------------------------------
   7. QUALIFICATION — « Fiche lead : Alex »
   --------------------------------------------------------------------- */
const qualification = {
  title: 'Fiche lead : *Alex*',
  intro: 'Avant de signer, on qualifie. Voici ma fiche, remplie honnêtement.',

  record: {
    source: 'Lead entrant · source : portfolio',
    updated: 'Mis à jour à l’instant',
    fields: [
      { label: 'Nom', value: `${person.firstName} ${person.lastName}` },
      { label: 'Poste', value: 'Commercial B2B — LIJE Technologies (alternance)' },
      { label: 'Secteur', value: 'SaaS · BTP / Construction' },
      { label: 'Localisation', value: `${person.city}, ${person.region}` },
      { label: 'Formation', value: 'BUT TC — IUT du Limousin (3e année)' },
      { label: 'Disponibilité', value: 'Septembre 2027' }, // TODO: à remplacer
      { label: 'Langues', value: 'Français (natif), Anglais (B2)' }, // TODO: à remplacer
    ],
    score: { label: 'Score lead', value: 92, max: 100, tag: '🔥 Chaud' },
    nextAction: { label: 'Prochaine action', value: 'Planifier un échange', cta: 'Planifier' },
  },

  aboutTitle: 'Qui je suis, en vrai',
  about: [
    "Passionné d'IA et de business en ligne, j'ai l'esprit entrepreneur depuis toujours.",
    "J'ai appris la vente là où ça ne pardonne pas : en boutique, face au client, avec un objectif de CA à tenir chaque jour. Aujourd'hui, je vends du logiciel à des pros du BTP.",
    'Le terrain a changé, le réflexe est resté : écouter d’abord, proposer ensuite.',
  ],
  tagsLabel: 'Compétences clés',
  tags: ['#Prospection', '#Cold calling', '#LinkedIn', '#Démo visio', '#CRM', '#IA'],
};

/* ---------------------------------------------------------------------
   8. DÉCOUVERTE — dashboard KPI, parcours, apprentissages
   --------------------------------------------------------------------- */
const decouverte = {
  title: 'Mon parcours, *côté CRM*',
  intro: "Mon historique d'activités, comme dans un CRM : des dates, des étapes et des chiffres.",

  // Mini tableau de bord (les compteurs s'animent à l'écran)
  dashboard: {
    title: 'Tableau de bord',
    period: 'Alternance LIJE · depuis sept. 2026',
    kpis: [
      { value: 60, suffix: '', label: 'appels / semaine', trend: '+12 vs sept.' }, // TODO: à remplacer
      { value: 18, suffix: ' %', label: 'taux de prise de RDV', trend: 'moyenne équipe : 12 %' }, // TODO: à remplacer
      { value: 35, suffix: '', label: 'démos réalisées', trend: 'en visio' }, // TODO: à remplacer
      { value: 9, suffix: '', label: 'deals signés', trend: 'en 3 mois' }, // TODO: à remplacer
    ],
    chart: {
      title: 'Démos réalisées par semaine',
      // 12 semaines, de septembre à novembre. TODO: à remplacer par tes vrais chiffres
      labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'S12'],
      values: [1, 2, 2, 3, 2, 3, 3, 4, 3, 4, 4, 4],
      unit: 'démos',
    },
  },

  timelineTitle: 'Historique d’activités',
  timeline: [
    {
      date: 'Sept. 2026 → aujourd’hui',
      stage: 'Deal en cours',
      status: 'active', // active = en cours · done = terminé · school = formation
      title: 'Commercial B2B — LIJE Technologies',
      place: 'Limoges · alternance',
      text: 'Je vends i-Topo, un SaaS pour les pros du BTP : prospection téléphone, mail et LinkedIn, démos en visio, suivi du pipeline dans noCRM.',
      metrics: ['60 appels / semaine', '18 % de prise de RDV', '35 démos réalisées', '9 deals signés'], // TODO: à remplacer
    },
    {
      date: 'Sept. 2025 → août 2026',
      stage: 'Gagné',
      status: 'done',
      title: 'Conseiller de vente — K-Way Limoges',
      place: 'Groupe LOTHAIRE · magasin',
      text: 'Vente en magasin, conseil client, objectifs de chiffre d’affaires au quotidien.',
      metrics: ['112 % de l’objectif annuel', 'Panier moyen +14 %', 'Top vendeur 3 mois'], // TODO: à remplacer
    },
    {
      date: '2024 → 2027',
      stage: 'Formation',
      status: 'school',
      title: 'BUT Techniques de Commercialisation',
      place: 'IUT du Limousin · parcours MMPV',
      text: 'Marketing et Management du Point de Vente.',
      metrics: ['Négociation', 'Études de marché', 'Marketing digital', 'Relation client'],
    },
  ],

  lessons: {
    title: 'Ce que le terrain m’a *appris*',
    columns: [
      {
        kicker: 'Avant',
        title: 'B2C en face à face',
        where: 'K-Way Limoges',
        items: [
          'Lire un client en 10 secondes : posture, regard, hésitation.',
          'Un panier se construit : le bon rebond produit au bon moment.',
          'Tenir un objectif chaque jour, pas seulement en fin de mois.',
        ],
      },
      {
        kicker: 'Maintenant',
        title: 'B2B à distance',
        where: 'LIJE Technologies',
        items: [
          'Sans visage, tout passe par la voix et les bonnes questions.',
          'Un deal, c’est plusieurs décideurs : il faut tous les embarquer.',
          'La relance fait le deal : la plupart de mes RDV arrivent au 2e contact.',
        ],
      },
    ],
  },
};

/* ---------------------------------------------------------------------
   9. DÉMO — projets, mail annoté, simulateur d'objections, IA
   --------------------------------------------------------------------- */
const demo = {
  title: 'Place à la *démo*',
  intro: 'Trois projets, trois preuves. Clique sur une carte pour voir le détail.',
  openLabel: 'Voir le détail',
  closeLabel: 'Fermer',
  modalHeadings: {
    context: 'Contexte',
    role: 'Mon rôle',
    actions: 'Ce que j’ai fait',
    results: 'Résultats',
    tools: 'Outils',
  },

  projects: [
    {
      id: 'itopo',
      status: 'won', // won = Gagné · progress = En cours · delivered = Livré
      statusLabel: 'Gagné ✅',
      kicker: 'Étude de cas · LIJE Technologies',
      title: 'i-Topo — Prospection & démo B2B',
      summary: 'Ma méthode pour transformer des entreprises du BTP en clients d’un SaaS métier.',
      color: 'sky',
      image: 'images/projet-itopo.svg', // TODO: remplace par une capture (anonymisée) ou un visuel
      imageAlt: 'Visuel du projet i-Topo',
      details: {
        context:
          "i-Topo est une application SaaS pour les professionnels du BTP et de la construction. Ma mission : générer des rendez-vous qualifiés et faire des démos qui convertissent.", // TODO: précise le bénéfice principal d'i-Topo
        role: 'Commercial B2B en alternance : de la recherche de comptes jusqu’à la signature.',
        actions: [
          'Cible : entreprises du BTP de 10 à 200 salariés, décideurs = dirigeants et conducteurs de travaux.', // TODO: à adapter
          'Séquence multicanale sur 3 semaines : appel → mail → LinkedIn → relance.',
          'Démo en visio de 20 min, construite sur les problèmes cités pendant l’appel.',
          'Suivi de chaque deal dans noCRM, avec une prochaine action toujours datée.',
        ],
        results: ['18 % de prise de RDV', '35 démos', '9 deals signés'], // TODO: à remplacer
        tools: ['noCRM', 'LinkedIn', 'Google Meet', 'IA générative'], // TODO: à adapter
      },
    },
    {
      id: 'fonds',
      status: 'progress',
      statusLabel: 'En cours ⏳',
      kicker: 'Projet perso',
      title: 'Fonds de Commerce — le jeu pour apprendre à créer sa boîte',
      summary: 'Un jeu de simulation pédagogique, développé avec l’aide de l’IA (Claude Code).',
      color: 'butter',
      image: 'images/projet-fonds.svg', // TODO: remplace par une capture du jeu
      imageAlt: 'Visuel du jeu Fonds de Commerce',
      details: {
        context:
          'Créer une entreprise, ça s’apprend mieux en jouant. Fonds de Commerce simule les premières décisions d’un entrepreneur : budget, prix, clients.',
        role: 'Porteur du projet : concept, game design, contenus pédagogiques. Développement assisté par l’IA.',
        actions: [
          'Définition des mécaniques de jeu à partir des cours de gestion et de marketing.',
          'Développement avec Claude Code : je décris, je teste, j’itère.',
          'Tests auprès d’étudiants pour ajuster la difficulté.', // TODO: à adapter
        ],
        results: ['Prototype jouable', 'Statut : en cours de développement'], // TODO: à mettre à jour
        tools: ['Claude Code', 'IA générative', 'Game design'],
      },
    },
    {
      id: 'carr',
      status: 'delivered',
      statusLabel: 'Livré 📦',
      kicker: 'Projet associatif · Rilhac-Rancon',
      title: 'CARR — Refonte de la com’ d’un club de foot',
      summary: 'Nouvelle identité et nouveaux supports de communication pour un club local.',
      color: 'mint',
      image: 'images/projet-carr.svg', // TODO: remplace par un visuel du club
      imageAlt: 'Visuel du projet CARR',
      details: {
        context: 'Le club de football de Rilhac-Rancon avait une communication vieillissante et peu visible.',
        role: 'Refonte de l’identité et des supports de communication.',
        actions: [
          'Audit de la communication existante (réseaux, affiches, partenaires).', // TODO: à adapter
          'Nouvelle charte graphique et templates pour les réseaux sociaux.',
          'Supports pour les partenaires et sponsors du club.',
        ],
        results: ['Identité refondue', 'Supports livrés au club'], // TODO: ajoute un chiffre (abonnés, sponsors…)
        tools: ['Canva', 'Réseaux sociaux'], // TODO: à adapter
      },
    },
  ],

  // Le faux mail de prospection annoté (anonymisé)
  // TODO: remplace par un vrai mail de ta séquence (anonymisé) et adapte les chiffres
  mail: {
    title: 'Le mail qui décroche des *RDV*',
    intro: 'Un mail de ma séquence, anonymisé. Clique sur les pastilles pour voir pourquoi chaque ligne est là.',
    windowTitle: 'Nouveau message',
    labels: { from: 'De', to: 'À', subject: 'Objet' },
    from: 'Alex · LIJE Technologies',
    to: 'Julien M. — Conducteur de travaux', // destinataire fictif
    parts: [
      {
        id: 'objet',
        label: 'Objet',
        zone: 'subject',
        text: 'Julien, vos relevés de chantier vous prennent combien de temps ?',
        note: 'Objet = une question sur SON quotidien, avec son prénom. Pas le nom du produit : il ne le connaît pas encore.',
      },
      {
        id: 'accroche',
        label: 'Accroche',
        zone: 'body',
        text: 'Bonjour Julien, j’ai vu que votre équipe avait lancé 3 nouveaux chantiers sur Limoges ce trimestre. Bravo !',
        note: 'Accroche personnalisée : je montre que j’ai fait mes devoirs. Le prospect sent que ce n’est pas un mail de masse.',
      },
      {
        id: 'valeur',
        label: 'Proposition de valeur',
        zone: 'body',
        text: 'Les conducteurs de travaux avec qui j’échange perdent souvent 3 à 4 h par semaine en saisies terrain. i-Topo leur en rend une bonne partie.',
        note: 'Proposition de valeur : un problème concret et chiffré, puis le bénéfice. Pas de liste de fonctionnalités.',
      },
      {
        id: 'cta',
        label: 'Appel à l’action',
        zone: 'body',
        text: 'On en parle 15 minutes jeudi ou vendredi matin ?',
        note: 'Un seul CTA, simple, avec une alternative fermée : il choisit le jour, pas « si » on se parle.',
      },
    ],
    signature: 'Alex — LIJE Technologies',
    noteLabel: 'Note',
  },

  // Le simulateur d'objections
  // TODO: adapte les réponses au vrai bénéfice d'i-Topo (ici : gain de temps sur les saisies terrain)
  simulator: {
    title: 'Simulateur d’*objections*',
    intro: 'À toi de jouer le prospect. Choisis une objection, je te réponds comme en vrai.',
    groupLabel: 'Choisis une objection',
    techniqueLabel: 'Technique utilisée :',
    placeholder: 'Choisis une objection ci-dessus 👆',
    youLabel: 'Prospect',
    meLabel: 'Alex',
    objections: [
      {
        label: 'C’est trop cher',
        answer:
          "Je comprends, c'est un vrai budget. Si je reformule : vous voulez être sûr que ça se rentabilise, c'est ça ? Combien d'heures vos conducteurs de travaux passent-ils chaque semaine sur les saisies terrain ? S'ils en gagnent deux, l'abonnement est remboursé avant la fin du mois.",
        technique: 'Reformulation + questionnement + calcul du retour sur investissement',
      },
      {
        label: 'On a déjà un outil',
        answer:
          "Tant mieux, ça veut dire que le sujet compte pour vous. Qu'est-ce qui marche bien avec votre outil actuel… et qu'est-ce qui vous agace encore ? D'autres entreprises du BTP de la région ont fait la comparaison : 20 minutes, et vous gardez ce qui est le mieux pour vos équipes.",
        technique: 'Valorisation + questionnement ouvert + preuve sociale',
      },
      {
        label: 'Pas le temps',
        answer:
          "Justement, c'est pour ça que je vous appelle : i-Topo sert à faire gagner du temps sur le terrain. Je vous propose 15 minutes montre en main : jeudi 8 h avant le chantier, ou vendredi 17 h ?",
        technique: 'Retournement de l’objection + alternative fermée',
      },
      {
        label: 'Envoyez-moi une doc',
        answer:
          "Avec plaisir. Pour ne pas vous noyer sous 20 pages : c'est plutôt le suivi de chantier ou les relevés qui vous font perdre du temps ? Je vous envoie la partie qui vous concerne, et on prend 10 minutes jeudi pour en parler.",
        technique: 'Questionnement + preuve ciblée + engagement sur un RDV',
      },
    ],
  },

  // La prospection boostée à l'IA
  ai: {
    title: 'Ma prospection *boostée à l’IA*',
    intro: 'L’IA prépare, je vérifie et je signe. Voici mon flux en 4 étapes.',
    steps: [
      { title: 'Recherche du compte', text: 'Actualités, chantiers en cours, taille de l’équipe : un résumé en 2 minutes au lieu de 20.' },
      { title: 'Identification du décideur', text: 'Qui décide, qui utilise, qui paie ? L’IA m’aide à cartographier les rôles.' },
      { title: 'Message personnalisé', text: 'Un premier jet adapté au compte, que je réécris avec mon ton et mes infos terrain.' },
      { title: 'Relance', text: 'Des relances qui apportent quelque chose de neuf, au bon moment, sans copier-coller.' },
    ],
    exampleLabel: 'Exemple de message généré, puis retouché par moi',
    exampleMeta: 'LinkedIn · 1er message',
    // TODO: remplace par un vrai exemple (anonymisé)
    example:
      'Bonjour Sophie, j’ai vu passer votre post sur le chantier de l’école de Panazol : beau projet ! Question rapide : comment vos équipes font remonter les infos terrain aujourd’hui ? Je travaille avec des entreprises du BTP sur ce sujet précis.',
    disclaimer: 'Jamais d’envoi automatique : chaque message est relu et signé par moi.',
  },
};

/* ---------------------------------------------------------------------
   10. OBJECTIONS — FAQ
   --------------------------------------------------------------------- */
const objections = {
  title: 'Tes objections, *mes réponses*.',
  intro: 'Les questions qu’un recruteur se pose. Je préfère qu’on en parle franchement.',
  handledTag: 'Objection traitée ✅',
  items: [
    {
      q: 'Tu es encore étudiant, tu as vraiment de l’expérience ?',
      // TODO: mets à jour les chiffres de cette réponse avec les tiens
      a: "Oui, et du concret : un an de vente en magasin avec 112 % de mon objectif annuel, puis la vente B2B d'un SaaS avec 60 appels par semaine et 9 deals signés. L'alternance, c'est pas un stage photocopies : j'ai un pipeline, des objectifs et des résultats.",
    },
    {
      q: 'Pourquoi le commercial IT plutôt que le retail ?',
      a: "Parce qu'en IT, on vend des solutions, pas des produits. Les cycles sont plus longs, les interlocuteurs plus nombreux, et c'est exactement ce qui me plaît : comprendre un métier, trouver le vrai problème et construire la réponse. Le retail m'a appris à vendre. L'IT me pousse à conseiller.",
    },
    {
      q: 'Tu sais vendre un produit technique sans être développeur ?',
      a: "Mes clients ne sont pas développeurs non plus. Mon job, c'est de traduire la technique en bénéfices concrets pour un conducteur de travaux. Et quand une question va trop loin, je ne bluffe pas : je note et je reviens avec la bonne réponse, ou avec l'expert.",
    },
    {
      q: 'Tu utilises l’IA pour prospecter, c’est pas tricher ?',
      a: "Pas plus que d'utiliser un CRM au lieu d'un carnet. L'IA me fait gagner du temps sur la recherche et le premier jet. Le jugement, le ton et la relation, ça reste moi. Résultat : plus de temps au téléphone, moins à fouiller des sites web.",
    },
    {
      q: 'Tu es dispo quand, et où ?',
      a: 'Dès septembre 2027, en CDI ou CDD. Basé à Limoges, ouvert à toute la Nouvelle-Aquitaine, au télétravail partiel et à la mobilité pour le bon poste.', // TODO: à adapter
    },
  ],
};

/* ---------------------------------------------------------------------
   11. CLOSING — contact + bon de commande
   --------------------------------------------------------------------- */
const closing = {
  title: 'Alors, on *signe* ?',
  subtitle: 'Pas de contrat à rallonge, juste un call de 15 minutes.',
  ctaCalendly: 'Réserver mes 15 minutes',
  contactsTitle: 'Ou si tu préfères :',
  contacts: { email: 'Email', linkedin: 'LinkedIn', cv: 'Mon CV (PDF)' },

  order: {
    title: 'Bon de commande',
    ref: 'N° 2027-001',
    date: 'Date : aujourd’hui',
    lines: [
      { label: 'Produit', value: 'Alex — Commercial B2B' },
      { label: 'Quantité', value: '1' },
      { label: 'Prix', value: 'Un entretien' },
      { label: 'Garantie', value: 'Motivation illimitée' },
      { label: 'Livraison', value: 'Septembre 2027' }, // TODO: à remplacer
    ],
    terms: 'Conditions : aucune. Satisfait ou on en reparle autour d’un café.',
    signLabel: 'Signer',
    signHint: 'Un clic suffit, promis.',
    stamp: 'DEAL WON 🎉',
    after: {
      title: 'Deal signé ! 🎉',
      text: 'Dernière formalité : on cale le call.',
      calendly: 'Choisir mon créneau',
      mail: 'Plutôt par mail',
    },
    mailSubject: 'On signe ? Échange de 15 min',
    mailBody: 'Bonjour Alex,\n\nJ’ai vu ton portfolio et j’aimerais qu’on échange.\n\nMes disponibilités : ',
  },
};

/* ---------------------------------------------------------------------
   12. FOOTER
   --------------------------------------------------------------------- */
const footer = {
  phrase: 'Pipeline terminé. Merci d’être allé jusqu’au *closing*.',
  linksTitle: 'Liens',
  links: { linkedin: 'LinkedIn', email: 'Email', cv: 'CV', legal: 'Mentions légales' },
  copyright: `© 2026 ${person.firstName} ${person.lastName} · Site fait main avec Vite`,
  backToTop: 'Retour en haut ↑',
};

/* ---------------------------------------------------------------------
   13. MENTIONS LÉGALES (page mentions-legales.html)
   --------------------------------------------------------------------- */
const legal = {
  title: 'Mentions légales',
  pageTitle: `Mentions légales — ${person.firstName} ${person.lastName}`,
  back: '← Retour au portfolio',
  sections: [
    {
      title: 'Éditeur du site',
      text: `${person.firstName} ${person.lastName}, particulier. Adresse : [ADRESSE]. Contact : ${links.email}.`, // TODO: à remplacer
    },
    {
      title: 'Hébergement',
      text: 'Netlify, Inc. — 512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis — netlify.com', // TODO: à adapter si tu utilises un autre hébergeur
    },
    {
      title: 'Données personnelles',
      text: "Ce site ne dépose aucun cookie et ne collecte aucune donnée personnelle. Les liens vers Calendly et LinkedIn mènent vers des services tiers qui ont leur propre politique de confidentialité.",
    },
    {
      title: 'Propriété intellectuelle',
      text: `Les textes, visuels et l'avatar de ce site sont la propriété de ${person.firstName} ${person.lastName}, sauf mention contraire. Les marques citées appartiennent à leurs propriétaires respectifs.`,
    },
    {
      title: 'Crédits',
      text: 'Polices : Instrument Serif et Inter (licence SIL Open Font).',
    },
  ],
};

/* ---------------------------------------------------------------------
   EXPORT — ne pas modifier
   --------------------------------------------------------------------- */
export const content = {
  settings,
  person,
  links,
  site,
  pipeline,
  header,
  avatar,
  hero,
  qualification,
  decouverte,
  demo,
  objections,
  closing,
  footer,
  legal,
};
export default content;

export const experiences = [
  {
    id: 'elevex',
    company: 'Agence Elevex',
    period: { fr: 'Janv. 2026 — Juin 2026', en: 'Jan 2026 — Jun 2026' },
    length: { fr: '6 mois', en: '6 months' },
    stack: ['SEO technique', 'GEO', 'AIO', 'Schema.org', 'Core Web Vitals', 'Search Console', 'Ahrefs'],
    fr: {
      role: 'Spécialiste SEO / GEO / AIO',
      summary:
        "Optimisation de la visibilité de sites clients à la fois dans les moteurs de recherche classiques et dans les réponses générées par les IA.",
      bullets: [
        "Audits SEO techniques : indexation, maillage interne, Core Web Vitals, données structurées Schema.org.",
        "GEO (Generative Engine Optimization) : structuration des contenus pour être cité par les moteurs génératifs.",
        "AIO (AI Optimization) : préparation des pages pour la lecture par les agents et assistants IA.",
        "Suivi des positions et du trafic, reporting d'activité et recommandations d'amélioration continue.",
      ],
    },
    en: {
      role: 'SEO / GEO / AIO Specialist',
      summary:
        'Improving client visibility both in classic search engines and inside AI-generated answers.',
      bullets: [
        'Technical SEO audits: indexing, internal linking, Core Web Vitals, Schema.org structured data.',
        'GEO (Generative Engine Optimization): structuring content so generative engines cite it.',
        'AIO (AI Optimization): preparing pages to be read by AI agents and assistants.',
        'Ranking and traffic tracking, activity reporting and continuous-improvement recommendations.',
      ],
    },
  },
  {
    id: 'freelance',
    company: { fr: 'Indépendant — Kaelah AI', en: 'Independent — Kaelah AI' },
    period: { fr: '2025 — Présent', en: '2025 — Present' },
    current: true,
    stack: ['React', 'Node.js', 'PostgreSQL', 'OpenAI', 'Claude Agent', 'Stripe', 'Vercel', 'Docker'],
    fr: {
      role: 'Développeur Full Stack & Intégrateur IA',
      summary:
        "Conception et exploitation de produits web assistés par IA, de la base de données jusqu'à la mise en production.",
      bullets: [
        "Développement de Kaelah AI Seller, un vendeur IA qui répond aux clients et prend les commandes sur les messageries sociales.",
        "Intégration de modèles de langage et d'agents Claude dans des parcours métier réels.",
        "Plateformes e-commerce et sites vitrines : PHP, JavaScript, API REST, paiement en ligne.",
        "Mise en place des chaînes CI/CD, conteneurisation Docker et déploiement continu.",
      ],
    },
    en: {
      role: 'Full Stack Developer & AI Integrator',
      summary:
        'Building and running AI-assisted web products, from the database to production.',
      bullets: [
        'Built Kaelah AI Seller, an AI seller that answers customers and takes orders on social inboxes.',
        'Integrated language models and Claude agents into real business workflows.',
        'E-commerce platforms and marketing sites: PHP, JavaScript, REST APIs, online payment.',
        'Set up CI/CD pipelines, Docker containerisation and continuous deployment.',
      ],
    },
  },
  {
    id: 'digidatale',
    company: 'Digidatale',
    period: { fr: '2025 — Présent', en: '2025 — Present' },
    current: true,
    stack: ['React', 'JavaScript', 'REST API', 'SQL', 'Jira', 'Agile'],
    fr: {
      role: 'Développeur Full Stack',
      summary:
        "Développement et évolution d'applications web métier, avec un travail rapproché des équipes produit et backend.",
      bullets: [
        "Développement d'interfaces utilisateur dynamiques avec React pour la consultation et le suivi de données.",
        "Conception et consommation d'API REST assurant la communication entre applications.",
        "Analyse des anomalies remontées par les utilisateurs, identification des causes et corrections.",
        "Optimisation du code et des requêtes, rédaction de la documentation technique et tests.",
      ],
    },
    en: {
      role: 'Full Stack Developer',
      summary:
        'Building and evolving business web applications, working closely with product and backend teams.',
      bullets: [
        'Dynamic React user interfaces for browsing and tracking data.',
        'Designing and consuming REST APIs that connect applications together.',
        'Analysing user-reported defects, finding root causes and shipping fixes.',
        'Code and query optimisation, technical documentation and testing.',
      ],
    },
  },
  {
    id: 'design-prog-it',
    company: 'Design Prog IT',
    period: { fr: '2024 — 2025', en: '2024 — 2025' },
    stack: ['React', 'PHP', 'Node.js', 'MySQL', 'REST API', 'Jira'],
    fr: {
      role: 'Développeur Full Stack',
      summary:
        "Conception et développement d'une application web de gestion de commandes pour restaurant, du besoin à la mise en service.",
      bullets: [
        "Suivi des commandes de bout en bout, de la prise de commande à l'encaissement.",
        "Structuration des données dans MySQL et intégration d'API pour centraliser les informations.",
        "Identification des lenteurs et des erreurs de traitement, puis optimisation des performances.",
        "Suivi des tâches et des priorités avec Jira dans un cadre Agile.",
      ],
    },
    en: {
      role: 'Full Stack Developer',
      summary:
        'Designed and built a restaurant order management web application, from requirements to go-live.',
      bullets: [
        'End-to-end order tracking, from order taking to checkout.',
        'MySQL data modelling and API integration to centralise information.',
        'Found processing bottlenecks and errors, then optimised performance.',
        'Task and priority tracking with Jira in an Agile setting.',
      ],
    },
  },
  {
    id: 'tanit',
    company: "TAN'IT Technologie",
    period: { fr: '2022 — 2024', en: '2022 — 2024' },
    stack: ['React', 'JavaScript', 'Node.js', 'SQL', 'Git', 'Agile'],
    fr: {
      role: 'Développeur Full Stack',
      summary:
        "Développement et maintenance d'applications métier au sein d'une équipe produit en méthodologie Agile.",
      bullets: [
        "Développement d'interfaces web avec React et création de composants réutilisables.",
        "Maintenance corrective et évolutive des applications existantes.",
        "Fiabilisation des données affichées et correction des anomalies récurrentes.",
        "Collaboration avec les équipes produit et backend, suivi des incidents et des évolutions.",
      ],
    },
    en: {
      role: 'Full Stack Developer',
      summary:
        'Built and maintained business applications inside an Agile product team.',
      bullets: [
        'React web interfaces and reusable component work.',
        'Corrective and evolutive maintenance of existing applications.',
        'Made displayed data reliable and fixed recurring defects.',
        'Worked with product and backend teams, tracking incidents and change requests.',
      ],
    },
  },
]

export const education = [
  {
    id: 'eni',
    school: "École Nationale d'Informatique (ENI)",
    period: '2019 — 2022',
    fr: { degree: 'Licence en Informatique', note: 'Diplômé avec mention' },
    en: { degree: "Bachelor's degree in Computer Science", note: 'Graduated with distinction' },
  },
]

export const languages = [
  { fr: 'Français', en: 'French', levelFr: 'Courant', levelEn: 'Fluent', value: 95 },
  { fr: 'Malgache', en: 'Malagasy', levelFr: 'Langue maternelle', levelEn: 'Native', value: 100 },
  { fr: 'Anglais', en: 'English', levelFr: 'Technique', levelEn: 'Technical', value: 70 },
]

export const stats = [
  { id: 'years', value: 4, suffix: '+', fr: "Années d'expérience", en: 'Years of experience' },
  { id: 'projects', value: 20, suffix: '+', fr: 'Projets livrés', en: 'Projects delivered' },
  { id: 'repos', value: 13, suffix: '', fr: 'Dépôts publics', en: 'Public repositories' },
  { id: 'stacks', value: 25, suffix: '+', fr: 'Technologies maîtrisées', en: 'Technologies used' },
]

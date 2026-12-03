/**
 * Content for the downloadable CV, in French and English.
 * Kept here (rather than imported from src/data) so the generator stays a
 * plain Node script with no React or bundler dependency.
 */

export const contact = {
  name: 'FANASINA Michaël',
  location: 'Toliara, Madagascar',
  remoteFr: 'Full remote',
  remoteEn: 'Full remote',
  email: 'kaelmic13@gmail.com',
  phone: '+261 33 59 88 899',
  whatsapp: '+261 38 77 393 90',
  portfolio: 'my-portolio-roan.vercel.app',
  github: 'github.com/Maroon1306',
}

export const cv = {
  fr: {
    lang: 'fr',
    role: 'Développeur Full Stack · IA & Agents · SEO / GEO / AIO',
    labels: {
      profile: 'Profil',
      experience: 'Expérience professionnelle',
      projects: 'Projets sélectionnés',
      skills: 'Compétences techniques',
      education: 'Formation',
      languages: 'Langues',
      qualities: 'Qualités',
      stack: 'Stack',
    },
    summary:
      "Développeur Full Stack avec quatre ans d'expérience dans la conception, le développement et la mise en production d'applications web et de plateformes e-commerce. Pratique de React, Node.js, PHP et SQL, conception d'API REST, intégration de modèles de langage et d'agents IA dans des parcours métier réels. Expérience en SEO technique, GEO et AIO, et en chaînes CI/CD (GitHub Actions, Docker, Vercel). Autonome, rigoureux, habitué au travail en équipe produit en méthodologie Agile.",
    experience: [
      {
        role: 'Spécialiste SEO / GEO / AIO',
        company: 'Agence Elevex',
        period: 'Janv. 2026 — Juin 2026 · 6 mois',
        bullets: [
          "Audits SEO techniques : indexation, maillage interne, Core Web Vitals et données structurées Schema.org.",
          "GEO (Generative Engine Optimization) : structuration des contenus pour être cité par les moteurs génératifs.",
          "AIO (AI Optimization) : préparation des pages pour la lecture par les agents et assistants IA.",
          "Suivi des positions et du trafic (Google Search Console, Ahrefs), reporting et recommandations d'amélioration continue.",
        ],
        stack: ['SEO technique', 'GEO', 'AIO', 'Schema.org', 'Core Web Vitals', 'Search Console', 'Ahrefs'],
      },
      {
        role: 'Développeur Full Stack & Intégrateur IA',
        company: 'Indépendant — Kaelah AI',
        period: '2025 — Présent',
        bullets: [
          "Conception et développement de Kaelah AI Seller, un vendeur IA qui répond aux clients sur Facebook, Messenger et Instagram et prend les commandes.",
          "Intégration de modèles de langage et d'agents Claude dans des parcours métier réels.",
          "Développement de plateformes e-commerce et de sites vitrines : PHP, JavaScript, API REST, paiement en ligne.",
          "Mise en place des chaînes CI/CD, conteneurisation Docker et déploiement continu.",
        ],
        stack: ['React', 'Node.js', 'PostgreSQL', 'OpenAI', 'Claude Agent', 'Stripe', 'Docker', 'Vercel'],
      },
      {
        role: 'Développeur Full Stack',
        company: 'Digidatale',
        period: '2025 — Présent',
        bullets: [
          "Développement d'interfaces utilisateur dynamiques avec React pour la consultation et le suivi de données.",
          "Conception et consommation d'API REST assurant la communication entre applications.",
          "Analyse des anomalies remontées par les utilisateurs, identification des causes et mise en place des corrections.",
          "Optimisation du code et des requêtes, rédaction de la documentation technique et tests des développements.",
        ],
        stack: ['React', 'JavaScript', 'API REST', 'SQL', 'Jira', 'Agile'],
      },
      {
        role: 'Développeur Full Stack',
        company: 'Design Prog IT',
        period: '2024 — 2025',
        bullets: [
          "Conception et développement d'une application web de gestion de commandes pour restaurant, du besoin à la mise en service.",
          "Structuration des données dans MySQL et intégration d'API pour centraliser les informations de différentes sources.",
          "Identification des lenteurs et des erreurs de traitement, puis optimisation des performances.",
          "Suivi des tâches et des priorités avec Jira dans un cadre Agile.",
        ],
        stack: ['React', 'PHP', 'Node.js', 'MySQL', 'API REST', 'Jira'],
      },
      {
        role: 'Développeur Full Stack',
        company: "TAN'IT Technologie",
        period: '2022 — 2024',
        bullets: [
          "Développement d'interfaces web avec React et création de composants réutilisables.",
          "Maintenance corrective et évolutive des applications existantes.",
          "Fiabilisation des données affichées et correction des anomalies récurrentes.",
          "Collaboration avec les équipes produit et backend, suivi des incidents et des demandes d'évolution.",
        ],
        stack: ['React', 'JavaScript', 'Node.js', 'SQL', 'Git', 'Agile'],
      },
    ],
    projects: [
      {
        name: 'Kaelah AI Seller',
        url: 'seller.kaelah-ai.com',
        desc: "Vendeur IA qui répond aux clients sur les messageries sociales 24h/24, en malgache et en français, et prend les commandes à la place du marchand.",
        stack: 'React · Node.js · PostgreSQL · OpenAI · Stripe · PrestaShop · WordPress',
      },
      {
        name: 'Capston AI',
        url: 'apps.shopify.com/capstonai',
        desc: "Plateforme de plugins e-commerce assistés par IA publiée sur le Shopify App Store, avec un backend NestJS partagé et des connecteurs Shopify, WordPress, Drupal et Odoo.",
        stack: 'TypeScript · NestJS · React · Turborepo · Shopify · Drupal',
      },
      {
        name: 'Pipeline MLOps',
        url: 'github.com/Maroon1306/ProjetMrJosue',
        desc: "Projet d'IA couvrant le cycle MLOps complet : données versionnées, entraînement suivi, API de prédiction, CI/CD, Docker, déploiement et monitoring de la dérive.",
        stack: 'Python · FastAPI · DVC · MLflow · Docker · GitHub Actions',
      },
      {
        name: 'SIGAP',
        url: 'frontend-sigap.vercel.app',
        desc: "Plateforme de gestion et de suivi d'activité avec authentification JWT, gestion documentaire et API REST dédiée.",
        stack: 'React · Express · PostgreSQL · MySQL · JWT',
      },
      {
        name: 'E-Learning IT Hub',
        url: 'e-learning-it-hub.vercel.app',
        desc: "Plateforme de formation en ligne : catalogue de cours, parcours d'apprentissage et tableaux de bord de progression visualisés avec D3.",
        stack: 'React · Redux Toolkit · Tailwind CSS · D3.js',
      },
      {
        name: 'Gestion de courrier MEF',
        url: 'github.com/Maroon1306/Projet-Finance',
        desc: "Application de gestion du courrier pour cinq directions d'un ministère : import, archivage, recherche et export PDF, avec un espace par direction.",
        stack: 'PHP · MySQL · JavaScript',
      },
    ],
    skills: [
      { title: 'Frontend', body: 'React.js, Vue 3, TypeScript, JavaScript ES6+, Tailwind CSS, Bootstrap, HTML5/CSS3, Responsive Design, UX/UI' },
      { title: 'Backend & API', body: 'Node.js, Express.js, NestJS, PHP, Java / Spring Boot, API REST, webservices, authentification JWT' },
      { title: 'IA & Agents', body: "Intégration OpenAI API, agents Claude / Claude Code, assistants conversationnels, prompt engineering, automatisation de workflows, FastAPI, MLflow, DVC" },
      { title: 'SEO · GEO · AIO', body: 'SEO technique, Core Web Vitals, données structurées Schema.org, maillage interne, GEO, AIO, Google Search Console, Ahrefs' },
      { title: 'DevOps & CI/CD', body: 'Git, GitHub, GitHub Actions, Docker, Vercel, déploiement continu, tests, monitoring, gestion des environnements' },
      { title: 'Bases de données', body: 'PostgreSQL, MySQL, SQL avancé, Firebase, NoSQL, migrations, optimisation de requêtes' },
      { title: 'E-commerce & CMS', body: 'Shopify, WordPress, PrestaShop, Drupal, Odoo, Stripe, thèmes et modules sur mesure' },
      { title: 'Méthodes & outils', body: 'Agile / Scrum, Jira, Linear, code review, documentation technique, debugging, VS Code' },
    ],
    education: [
      { degree: 'Licence en Informatique', school: "École Nationale d'Informatique (ENI)", period: '2019 — 2022', note: 'Diplômé avec mention' },
    ],
    languages: [
      ['Malgache', 'Langue maternelle'],
      ['Français', 'Courant'],
      ['Anglais', 'Technique'],
    ],
    qualities: ['Autonomie', 'Rigueur', 'Organisation', "Esprit d'équipe", 'Communication', 'Résolution de problèmes', 'Sens du détail'],
  },

  en: {
    lang: 'en',
    role: 'Full Stack Developer · AI & Agents · SEO / GEO / AIO',
    labels: {
      profile: 'Profile',
      experience: 'Professional experience',
      projects: 'Selected projects',
      skills: 'Technical skills',
      education: 'Education',
      languages: 'Languages',
      qualities: 'Strengths',
      stack: 'Stack',
    },
    summary:
      'Full Stack Developer with four years of experience designing, building and shipping web applications and e-commerce platforms. Hands-on with React, Node.js, PHP and SQL, REST API design, and the integration of language models and AI agents into real business workflows. Experienced in technical SEO, GEO and AIO, and in CI/CD pipelines (GitHub Actions, Docker, Vercel). Independent, thorough, and used to working in Agile product teams.',
    experience: [
      {
        role: 'SEO / GEO / AIO Specialist',
        company: 'Agence Elevex',
        period: 'Jan 2026 — Jun 2026 · 6 months',
        bullets: [
          'Technical SEO audits: indexing, internal linking, Core Web Vitals and Schema.org structured data.',
          'GEO (Generative Engine Optimization): structuring content so generative engines cite it.',
          'AIO (AI Optimization): preparing pages to be read by AI agents and assistants.',
          'Ranking and traffic tracking (Google Search Console, Ahrefs), reporting and continuous-improvement recommendations.',
        ],
        stack: ['Technical SEO', 'GEO', 'AIO', 'Schema.org', 'Core Web Vitals', 'Search Console', 'Ahrefs'],
      },
      {
        role: 'Full Stack Developer & AI Integrator',
        company: 'Independent — Kaelah AI',
        period: '2025 — Present',
        bullets: [
          'Designed and built Kaelah AI Seller, an AI seller that answers customers on Facebook, Messenger and Instagram and takes their orders.',
          'Integrated language models and Claude agents into real business workflows.',
          'Built e-commerce platforms and marketing sites: PHP, JavaScript, REST APIs, online payment.',
          'Set up CI/CD pipelines, Docker containerisation and continuous deployment.',
        ],
        stack: ['React', 'Node.js', 'PostgreSQL', 'OpenAI', 'Claude Agent', 'Stripe', 'Docker', 'Vercel'],
      },
      {
        role: 'Full Stack Developer',
        company: 'Digidatale',
        period: '2025 — Present',
        bullets: [
          'Built dynamic React user interfaces for browsing and tracking data.',
          'Designed and consumed REST APIs connecting applications together.',
          'Analysed user-reported defects, traced root causes and shipped fixes.',
          'Optimised code and queries, wrote technical documentation and tested the work delivered.',
        ],
        stack: ['React', 'JavaScript', 'REST API', 'SQL', 'Jira', 'Agile'],
      },
      {
        role: 'Full Stack Developer',
        company: 'Design Prog IT',
        period: '2024 — 2025',
        bullets: [
          'Designed and built a restaurant order management web application, from requirements to go-live.',
          'Modelled the data in MySQL and integrated APIs to centralise information from several sources.',
          'Identified processing bottlenecks and errors, then optimised performance.',
          'Tracked tasks and priorities with Jira in an Agile setting.',
        ],
        stack: ['React', 'PHP', 'Node.js', 'MySQL', 'REST API', 'Jira'],
      },
      {
        role: 'Full Stack Developer',
        company: "TAN'IT Technologie",
        period: '2022 — 2024',
        bullets: [
          'Built React web interfaces and reusable components.',
          'Corrective and evolutive maintenance of existing applications.',
          'Made displayed data reliable and fixed recurring defects.',
          'Worked with product and backend teams, tracking incidents and change requests.',
        ],
        stack: ['React', 'JavaScript', 'Node.js', 'SQL', 'Git', 'Agile'],
      },
    ],
    projects: [
      {
        name: 'Kaelah AI Seller',
        url: 'seller.kaelah-ai.com',
        desc: 'An AI seller that answers customers on social inboxes around the clock, in Malagasy and French, and takes orders on the merchant behalf.',
        stack: 'React · Node.js · PostgreSQL · OpenAI · Stripe · PrestaShop · WordPress',
      },
      {
        name: 'Capston AI',
        url: 'apps.shopify.com/capstonai',
        desc: 'AI-assisted e-commerce plugin platform published on the Shopify App Store, with a shared NestJS backend and Shopify, WordPress, Drupal and Odoo connectors.',
        stack: 'TypeScript · NestJS · React · Turborepo · Shopify · Drupal',
      },
      {
        name: 'MLOps pipeline',
        url: 'github.com/Maroon1306/ProjetMrJosue',
        desc: 'An AI project covering the full MLOps cycle: versioned data, tracked training, a prediction API, CI/CD, Docker, deployment and drift monitoring.',
        stack: 'Python · FastAPI · DVC · MLflow · Docker · GitHub Actions',
      },
      {
        name: 'SIGAP',
        url: 'frontend-sigap.vercel.app',
        desc: 'Activity management and tracking platform with JWT authentication, document handling and a dedicated REST API.',
        stack: 'React · Express · PostgreSQL · MySQL · JWT',
      },
      {
        name: 'E-Learning IT Hub',
        url: 'e-learning-it-hub.vercel.app',
        desc: 'Online training platform: course catalogue, learning paths and progress dashboards drawn with D3.',
        stack: 'React · Redux Toolkit · Tailwind CSS · D3.js',
      },
      {
        name: 'Ministry mail management',
        url: 'github.com/Maroon1306/Projet-Finance',
        desc: 'Mail management application for five departments of a ministry: import, archiving, search and PDF export, with a workspace per department.',
        stack: 'PHP · MySQL · JavaScript',
      },
    ],
    skills: [
      { title: 'Frontend', body: 'React.js, Vue 3, TypeScript, JavaScript ES6+, Tailwind CSS, Bootstrap, HTML5/CSS3, Responsive Design, UX/UI' },
      { title: 'Backend & API', body: 'Node.js, Express.js, NestJS, PHP, Java / Spring Boot, REST APIs, web services, JWT authentication' },
      { title: 'AI & Agents', body: 'OpenAI API integration, Claude / Claude Code agents, conversational assistants, prompt engineering, workflow automation, FastAPI, MLflow, DVC' },
      { title: 'SEO · GEO · AIO', body: 'Technical SEO, Core Web Vitals, Schema.org structured data, internal linking, GEO, AIO, Google Search Console, Ahrefs' },
      { title: 'DevOps & CI/CD', body: 'Git, GitHub, GitHub Actions, Docker, Vercel, continuous deployment, testing, monitoring, environment management' },
      { title: 'Databases', body: 'PostgreSQL, MySQL, advanced SQL, Firebase, NoSQL, migrations, query optimisation' },
      { title: 'E-commerce & CMS', body: 'Shopify, WordPress, PrestaShop, Drupal, Odoo, Stripe, custom themes and modules' },
      { title: 'Methods & tools', body: 'Agile / Scrum, Jira, Linear, code review, technical documentation, debugging, VS Code' },
    ],
    education: [
      { degree: "Bachelor's degree in Computer Science", school: "École Nationale d'Informatique (ENI)", period: '2019 — 2022', note: 'Graduated with distinction' },
    ],
    languages: [
      ['Malagasy', 'Native'],
      ['French', 'Fluent'],
      ['English', 'Technical'],
    ],
    qualities: ['Independent', 'Thorough', 'Organised', 'Team player', 'Clear communicator', 'Problem solver', 'Detail-oriented'],
  },
}

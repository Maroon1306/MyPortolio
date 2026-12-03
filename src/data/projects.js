/**
 * Projects — sourced from the public repositories of github.com/Maroon1306
 * plus the live products that are not open-sourced.
 *
 *   kind: 'live' (public URL) | 'repo' (source only) | 'private' (no public link)
 *   tags: used by the filter bar — keep them in sync with `projectFilters`.
 */

export const projectFilters = [
  { id: 'all', fr: 'Tout', en: 'All' },
  { id: 'ai', fr: 'IA & Agents', en: 'AI & Agents' },
  { id: 'web', fr: 'Applications web', en: 'Web apps' },
  { id: 'ecommerce', fr: 'E-commerce & CMS', en: 'E-commerce & CMS' },
  { id: 'devops', fr: 'DevOps & CI/CD', en: 'DevOps & CI/CD' },
]

export const projects = [
  {
    id: 'kaelah-ai-seller',
    name: 'Kaelah AI Seller',
    year: '2026',
    featured: true,
    kind: 'live',
    tags: ['ai', 'ecommerce'],
    live: 'https://seller.kaelah-ai.com',
    repo: 'https://github.com/Maroon1306/Kaelah_ai',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'OpenAI', 'Stripe', 'PrestaShop', 'WordPress'],
    fr: {
      role: 'Conception, développement et intégration IA',
      summary:
        "Vendeur IA qui répond aux clients sur Facebook, Messenger et Instagram 24h/24, en malgache et en français, et qui prend les commandes à la place du marchand.",
      highlights: [
        'Agent conversationnel connecté aux messageries sociales',
        'Prise de commande, catalogue et paiement en ligne',
        'Modules PrestaShop, WordPress et Drupal pour brancher une boutique existante',
      ],
    },
    en: {
      role: 'Product design, development and AI integration',
      summary:
        'An AI seller that answers customers on Facebook, Messenger and Instagram around the clock, in Malagasy and French, and takes orders on the merchant behalf.',
      highlights: [
        'Conversational agent wired into social inboxes',
        'Order taking, catalogue and online payment',
        'PrestaShop, WordPress and Drupal modules to plug into an existing shop',
      ],
    },
  },
  {
    id: 'capston-ai',
    name: 'Capston AI',
    year: '2026',
    featured: true,
    kind: 'live',
    tags: ['ai', 'ecommerce'],
    live: 'https://apps.shopify.com/capstonai',
    repo: 'https://github.com/Maroon1306/CapstonAI-Drupal',
    stack: ['TypeScript', 'NestJS', 'React', 'Turborepo', 'Shopify', 'Drupal', 'WordPress', 'Odoo'],
    fr: {
      role: 'Développement full stack du monorepo et des plugins',
      summary:
        "Plateforme de plugins e-commerce assistés par IA, publiée sur le Shopify App Store, avec un backend NestJS partagé et des connecteurs Shopify, WordPress, Drupal et Odoo.",
      highlights: [
        'Monorepo Turborepo : backoffice, backend, paquets partagés et quatre plugins',
        'API unique consommée par chaque CMS',
        'Back-office React pour piloter les installations',
      ],
    },
    en: {
      role: 'Full stack development of the monorepo and plugins',
      summary:
        'AI-assisted e-commerce plugin platform published on the Shopify App Store, with a shared NestJS backend and Shopify, WordPress, Drupal and Odoo connectors.',
      highlights: [
        'Turborepo monorepo: back office, backend, shared packages and four plugins',
        'One API consumed by every CMS',
        'React back office to drive installations',
      ],
    },
  },
  {
    id: 'mlops-pipeline',
    name: 'Pipeline MLOps',
    year: '2026',
    featured: true,
    kind: 'repo',
    tags: ['ai', 'devops'],
    repo: 'https://github.com/Maroon1306/ProjetMrJosue',
    stack: ['Python', 'FastAPI', 'DVC', 'MLflow', 'Docker', 'GitHub Actions', 'Evidently'],
    fr: {
      role: 'Conception du pipeline de bout en bout',
      summary:
        "Projet d'IA couvrant le cycle MLOps complet : données versionnées, entraînement suivi, API de prédiction, CI/CD, conteneurisation, déploiement et monitoring de la dérive.",
      highlights: [
        'Versionnage des données avec DVC et suivi des expériences avec MLflow',
        'CI/CD GitHub Actions, image Docker et déploiement automatique',
        'Monitoring de la dérive avec Evidently et boucle de ré-entraînement',
      ],
    },
    en: {
      role: 'End-to-end pipeline design',
      summary:
        'An AI project covering the full MLOps cycle: versioned data, tracked training, a prediction API, CI/CD, containerisation, deployment and drift monitoring.',
      highlights: [
        'Data versioning with DVC and experiment tracking with MLflow',
        'GitHub Actions CI/CD, Docker image and automatic deployment',
        'Drift monitoring with Evidently and a retraining loop',
      ],
    },
  },
  {
    id: 'sigap',
    name: 'SIGAP',
    year: '2026',
    kind: 'live',
    tags: ['web'],
    live: 'https://frontend-sigap.vercel.app',
    repo: 'https://github.com/Maroon1306/Sigap_Backend',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'JWT'],
    fr: {
      role: 'Développement full stack',
      summary:
        "Plateforme de gestion et de suivi d'activité avec authentification JWT, gestion documentaire et API REST dédiée.",
      highlights: ['API REST Express et base relationnelle', 'Authentification et rôles', 'Dépôt de fichiers et suivi des dossiers'],
    },
    en: {
      role: 'Full stack development',
      summary:
        'Activity management and tracking platform with JWT authentication, document handling and a dedicated REST API.',
      highlights: ['Express REST API and relational database', 'Authentication and roles', 'File uploads and case tracking'],
    },
  },
  {
    id: 'faniloerp',
    name: 'Fanilo ERP',
    year: '2026',
    kind: 'repo',
    tags: ['web'],
    repo: 'https://github.com/Maroon1306/FaniloERP',
    stack: ['TypeScript', 'React', 'Node.js', 'Mobile', 'REST API'],
    fr: {
      role: 'Architecture et développement',
      summary:
        "ERP modulaire composé d'un backend d'API, d'une application web de gestion et d'une application mobile partageant le même domaine métier.",
      highlights: ['Backend, web et mobile dans un même dépôt', 'Modules métier partagés', 'API REST commune aux deux clients'],
    },
    en: {
      role: 'Architecture and development',
      summary:
        'Modular ERP made of an API backend, a web management app and a mobile app sharing the same business domain.',
      highlights: ['Backend, web and mobile in one repository', 'Shared business modules', 'One REST API for both clients'],
    },
  },
  {
    id: 'e-learning',
    name: 'E-Learning IT Hub',
    year: '2025',
    kind: 'live',
    tags: ['web'],
    live: 'https://e-learning-it-hub.vercel.app',
    repo: 'https://github.com/Maroon1306/E-learning-IT-Hub',
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'D3.js', 'Framer Motion'],
    fr: {
      role: 'Développement frontend et intégration API',
      summary:
        "Plateforme de formation en ligne : catalogue de cours, parcours d'apprentissage et tableaux de bord de progression visualisés avec D3.",
      highlights: ['État applicatif géré avec Redux Toolkit', 'Visualisations de progression en D3', 'Interface responsive et animée'],
    },
    en: {
      role: 'Frontend development and API integration',
      summary:
        'Online training platform: course catalogue, learning paths and progress dashboards drawn with D3.',
      highlights: ['Application state handled with Redux Toolkit', 'D3 progress visualisations', 'Responsive, animated interface'],
    },
  },
  {
    id: 'gestion-personnel',
    name: 'Gestion du Personnel',
    year: '2026',
    kind: 'repo',
    tags: ['web'],
    repo: 'https://github.com/Maroon1306/Gestion_Personel',
    stack: ['TypeScript', 'React', 'Node.js', 'SQL'],
    fr: {
      role: 'Développement full stack',
      summary:
        "Application de gestion des ressources humaines : fiches employés, contrats, congés et suivi des présences, avec un backend et un frontend typés.",
      highlights: ['Modèle de données RH complet', 'Interface de consultation et de saisie', 'Backend TypeScript et API REST'],
    },
    en: {
      role: 'Full stack development',
      summary:
        'HR management application: employee records, contracts, leave and attendance tracking, with a typed backend and frontend.',
      highlights: ['Complete HR data model', 'Browsing and data-entry interface', 'TypeScript backend and REST API'],
    },
  },
  {
    id: 'gencv',
    name: 'GenCV',
    year: '2025',
    kind: 'repo',
    tags: ['web', 'ai'],
    repo: 'https://github.com/Maroon1306/GenCV',
    stack: ['React', 'Vite', 'Tailwind CSS', 'DaisyUI', 'Context API'],
    fr: {
      role: 'Conception produit et développement',
      summary:
        "Générateur de CV et de lettres de motivation : aperçu en temps réel, sauvegarde locale, export PDF et génération assistée du contenu.",
      highlights: ['Aperçu temps réel du document', 'Génération assistée des lettres', 'Thème clair/sombre et export PDF'],
    },
    en: {
      role: 'Product design and development',
      summary:
        'Resume and cover-letter generator: live preview, local saving, PDF export and assisted content generation.',
      highlights: ['Live document preview', 'Assisted cover-letter generation', 'Light/dark theme and PDF export'],
    },
  },
  {
    id: 'resto-commande',
    name: 'RestoCommande',
    year: '2025',
    kind: 'private',
    tags: ['web'],
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    fr: {
      role: 'Conception et développement — Design Prog IT',
      summary:
        "Application web de gestion de commandes pour restaurant : prise de commande, suivi de bout en bout, cuisine et encaissement.",
      highlights: ['Suivi des commandes en temps réel', 'Structuration des données et intégration API', 'Optimisation des temps de traitement'],
    },
    en: {
      role: 'Design and development — Design Prog IT',
      summary:
        'Restaurant order management web app: order taking, end-to-end tracking, kitchen flow and checkout.',
      highlights: ['Real-time order tracking', 'Data modelling and API integration', 'Processing-time optimisation'],
    },
  },
  {
    id: 'quizz-vue',
    name: 'Quizz Vue 3',
    year: '2025',
    kind: 'live',
    tags: ['web'],
    live: 'https://quizz-vue-js-3.vercel.app',
    repo: 'https://github.com/Maroon1306/Quizz_VueJS3',
    stack: ['Vue 3', 'Vite', 'Tailwind CSS 4', 'DaisyUI'],
    fr: {
      role: 'Développement frontend',
      summary: "Application de quiz interactive construite avec la Composition API de Vue 3 et Tailwind CSS 4.",
      highlights: ['Composition API et état réactif', 'Score et correction instantanés', 'Interface entièrement responsive'],
    },
    en: {
      role: 'Frontend development',
      summary: 'Interactive quiz app built with the Vue 3 Composition API and Tailwind CSS 4.',
      highlights: ['Composition API and reactive state', 'Instant scoring and correction', 'Fully responsive interface'],
    },
  },
  {
    id: 'courrier-mef',
    name: 'Gestion de courrier MEF',
    year: '2024',
    kind: 'repo',
    tags: ['web'],
    repo: 'https://github.com/Maroon1306/Projet-Finance',
    stack: ['PHP', 'MySQL', 'JavaScript', 'PDF'],
    fr: {
      role: 'Développement full stack',
      summary:
        "Application de gestion du courrier pour cinq directions d'un ministère : import, archivage, recherche, corbeille et export PDF, avec un espace par direction.",
      highlights: ['Comptes et réinitialisation de mot de passe par direction', 'Recherche et filtres sur les courriers archivés', 'Export et visualisation PDF des documents'],
    },
    en: {
      role: 'Full stack development',
      summary:
        'Mail management application for five departments of a ministry: import, archiving, search, trash and PDF export, with a workspace per department.',
      highlights: ['Per-department accounts and password reset', 'Search and filters over archived mail', 'PDF export and in-app document viewing'],
    },
  },
  {
    id: 'projet-boss',
    name: 'ProjetBoss',
    year: '2025',
    kind: 'repo',
    wip: true,
    tags: ['web'],
    repo: 'https://github.com/Maroon1306/ProjetBoss',
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'React Router', 'DaisyUI'],
    fr: {
      role: 'Développement frontend',
      summary:
        "Interface d'application de gestion en cours de construction, bâtie sur la dernière génération de l'écosystème React : React 19, Vite et Tailwind CSS 4.",
      highlights: ['Routage et navigation avec React Router 7', 'Système de notifications applicatives', 'Base de composants réutilisables'],
    },
    en: {
      role: 'Frontend development',
      summary:
        'Management app interface under construction, built on the latest generation of the React ecosystem: React 19, Vite and Tailwind CSS 4.',
      highlights: ['Routing and navigation with React Router 7', 'In-app notification system', 'Reusable component foundation'],
    },
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    year: '2026',
    kind: 'live',
    tags: ['web', 'devops'],
    live: 'https://my-portolio-roan.vercel.app',
    repo: 'https://github.com/Maroon1306/MyPortolio',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    fr: {
      role: 'Design et développement',
      summary: "Ce portfolio : direction artistique éditoriale, animations au défilement, bilingue et déployé en continu sur Vercel.",
      highlights: ['Design system sur mesure, thème clair et sombre', 'Animations Framer Motion et curseur personnalisé', 'Déploiement continu depuis GitHub'],
    },
    en: {
      role: 'Design and development',
      summary: 'This portfolio: editorial art direction, scroll-driven animations, bilingual and continuously deployed on Vercel.',
      highlights: ['Custom design system, light and dark themes', 'Framer Motion animations and custom cursor', 'Continuous deployment from GitHub'],
    },
  },
]

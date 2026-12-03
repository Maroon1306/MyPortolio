import {
  Code2, Server, Bot, Search, GitBranch, Database, ShoppingCart, Wrench,
  Smartphone, Gauge, Layers, LineChart, ShieldCheck, Palette,
} from 'lucide-react'

export const skillGroups = [
  {
    id: 'frontend',
    icon: Code2,
    fr: 'Frontend',
    en: 'Frontend',
    descFr: "Interfaces rapides, accessibles et pensées pour l'usage réel.",
    descEn: 'Fast, accessible interfaces designed for real use.',
    items: ['React.js', 'Vue 3', 'TypeScript', 'JavaScript ES6+', 'Tailwind CSS', 'Bootstrap', 'HTML5 / CSS3', 'Responsive Design', 'Framer Motion'],
  },
  {
    id: 'backend',
    icon: Server,
    fr: 'Backend & API',
    en: 'Backend & API',
    descFr: "Services, API REST et passerelles d'intégration entre applications.",
    descEn: 'Services, REST APIs and integration gateways between applications.',
    items: ['Node.js', 'Express.js', 'NestJS', 'PHP', 'Java / Spring Boot', 'API REST', 'Webservices', 'JWT / Authentification', 'Architecture applicative'],
  },
  {
    id: 'ai',
    icon: Bot,
    fr: 'IA & Agents',
    en: 'AI & Agents',
    descFr: "Intégration de modèles de langage et d'agents dans des produits réels.",
    descEn: 'Wiring language models and agents into real products.',
    items: ['Intégration OpenAI API', 'Agents Claude / Claude Code', 'Assistants conversationnels', 'Prompt engineering', 'Automatisation de workflows', 'MLflow / DVC', 'FastAPI', 'Monitoring de modèles'],
  },
  {
    id: 'seo',
    icon: Search,
    fr: 'SEO · GEO · AIO',
    en: 'SEO · GEO · AIO',
    descFr: 'Être trouvé par les moteurs de recherche et cité par les IA.',
    descEn: 'Get found by search engines and cited by AI.',
    items: ['SEO technique', 'Core Web Vitals', 'Données structurées Schema.org', 'Maillage interne', 'GEO', 'AIO', 'Google Search Console', 'Ahrefs', 'Reporting SEO'],
  },
  {
    id: 'devops',
    icon: GitBranch,
    fr: 'DevOps & CI/CD',
    en: 'DevOps & CI/CD',
    descFr: 'Du commit à la production, sans étape manuelle.',
    descEn: 'From commit to production, with no manual step.',
    items: ['Git / GitHub', 'GitHub Actions', 'Docker', 'Vercel', 'Déploiement continu', 'Tests automatisés', 'Monitoring', 'Gestion des environnements'],
  },
  {
    id: 'data',
    icon: Database,
    fr: 'Bases de données',
    en: 'Databases',
    descFr: 'Modélisation, requêtes et fiabilité des données.',
    descEn: 'Modelling, querying and data reliability.',
    items: ['PostgreSQL', 'MySQL', 'SQL avancé', 'Firebase', 'NoSQL', 'Migrations', 'Optimisation de requêtes'],
  },
  {
    id: 'cms',
    icon: ShoppingCart,
    fr: 'E-commerce & CMS',
    en: 'E-commerce & CMS',
    descFr: 'Boutiques et sites éditables par leurs propriétaires.',
    descEn: 'Shops and sites their owners can actually edit.',
    items: ['Shopify / App Store', 'WordPress', 'PrestaShop', 'Drupal', 'Odoo', 'Stripe', 'Thèmes et plugins sur mesure'],
  },
  {
    id: 'method',
    icon: Wrench,
    fr: 'Méthodes & outils',
    en: 'Methods & tools',
    descFr: 'Travailler en équipe et livrer de façon prévisible.',
    descEn: 'Working in a team and shipping predictably.',
    items: ['Agile / Scrum', 'Jira', 'Linear', 'Code review', 'Documentation technique', 'Debugging', 'Optimisation des performances', 'VS Code'],
  },
]

export const services = [
  {
    id: 'webapp',
    icon: Layers,
    fr: { title: 'Applications web sur mesure', desc: "Du cahier des charges à la mise en production : React, Node.js, PHP, base de données et API REST." },
    en: { title: 'Custom web applications', desc: 'From specification to production: React, Node.js, PHP, database and REST APIs.' },
  },
  {
    id: 'ai',
    icon: Bot,
    fr: { title: 'Intégration IA & agents', desc: "Assistants conversationnels, agents Claude et automatisations branchés sur vos outils existants." },
    en: { title: 'AI & agent integration', desc: 'Conversational assistants, Claude agents and automations wired into your existing tools.' },
  },
  {
    id: 'seo',
    icon: LineChart,
    fr: { title: 'SEO, GEO et AIO', desc: "Audit technique, données structurées et contenus préparés pour les moteurs de recherche comme pour les IA." },
    en: { title: 'SEO, GEO and AIO', desc: 'Technical audit, structured data and content prepared for search engines and AI alike.' },
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    fr: { title: 'E-commerce & CMS', desc: "Boutiques Shopify, PrestaShop et WordPress : thèmes, modules sur mesure et paiement en ligne." },
    en: { title: 'E-commerce & CMS', desc: 'Shopify, PrestaShop and WordPress stores: themes, custom modules and online payment.' },
  },
  {
    id: 'cicd',
    icon: GitBranch,
    fr: { title: 'CI/CD & déploiement', desc: "Pipelines GitHub Actions, conteneurs Docker et déploiement continu sur Vercel ou votre serveur." },
    en: { title: 'CI/CD & deployment', desc: 'GitHub Actions pipelines, Docker containers and continuous deployment to Vercel or your own server.' },
  },
  {
    id: 'perf',
    icon: Gauge,
    fr: { title: 'Performance & maintenance', desc: "Core Web Vitals, correction de bugs, reprise de code existant et maintenance évolutive." },
    en: { title: 'Performance & maintenance', desc: 'Core Web Vitals, bug fixing, taking over existing code and ongoing maintenance.' },
  },
  {
    id: 'uiux',
    icon: Palette,
    fr: { title: 'Interface & design system', desc: "Design d'interface, composants réutilisables, thème clair/sombre et cohérence sur tous les écrans." },
    en: { title: 'Interface & design system', desc: 'Interface design, reusable components, light/dark theming and consistency across screens.' },
  },
  {
    id: 'mobile',
    icon: Smartphone,
    fr: { title: 'Responsive & mobile', desc: "Expérience pensée mobile d'abord, testée sur les appareils et les connexions réels de vos utilisateurs." },
    en: { title: 'Responsive & mobile', desc: 'Mobile-first experience, tested on the devices and connections your users actually have.' },
  },
  {
    id: 'audit',
    icon: ShieldCheck,
    fr: { title: 'Audit & conseil technique', desc: "Revue d'architecture, de sécurité et de dette technique, avec un plan d'action priorisé." },
    en: { title: 'Technical audit & advice', desc: 'Architecture, security and technical-debt review, with a prioritised action plan.' },
  },
]

/* Short claims shown next to the portrait. */
export const highlights = [
  { id: 'fullstack', icon: Code2, fr: 'Full Stack', en: 'Full Stack' },
  { id: 'ai', icon: Bot, fr: 'IA & Agents', en: 'AI & Agents' },
  { id: 'seo', icon: Search, fr: 'SEO / GEO / AIO', en: 'SEO / GEO / AIO' },
  { id: 'cicd', icon: GitBranch, fr: 'CI/CD', en: 'CI/CD' },
]

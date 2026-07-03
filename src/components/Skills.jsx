import { motion } from 'framer-motion'

const translations = {
  en: {
    title: 'Skills & Expertise',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
    tools: 'Tools & Methodologies'
  },
  fr: {
    title: 'Compétences & Expertise',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Base de Données',
    tools: 'Outils & Méthodologies'
  }
}

const skillsData = {
  frontend: [
    'React.js',
    'Vue.js',
    'JavaScript (ES6+)',
    'TypeScript',
    'TailwindCSS',
    'Bootstrap',
    'Responsive Design',
    'HTML5 / CSS3'
  ],
  backend: [
    'Node.js',
    'Express.js',
    'REST API Development',
    'Symfony',
    'Drupal',
    'Shopify App Development',
    'API Integration'
  ],
  database: [
    'MySQL',
    'PostgreSQL',
    'Firebase',
    'NoSQL'
  ],
  tools: [
    'Git',
    'GitHub',
    'Jira',
    'Linear',
    'Agile Methodology',
    'Debugging',
    'Performance Optimization',
    'Web Application Architecture'
  ]
}

export default function Skills({ lang = 'en' }) {
  const t = translations[lang] || translations.en
  const categories = [
    { key: 'frontend', label: t.frontend },
    { key: 'backend', label: t.backend },
    { key: 'database', label: t.database },
    { key: 'tools', label: t.tools }
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary dark:text-slate-100 mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-slate-200 dark:border-slate-600"
            >
              <h3 className="text-xl font-bold mb-4 text-primary dark:text-accent-light">{category.label}</h3>
              <ul className="space-y-3">
                {skillsData[category.key].map((skill, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center text-slate-600 dark:text-slate-300"
                  >
                    <span className="inline-block w-2 h-2 rounded-full bg-accent mr-3"></span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

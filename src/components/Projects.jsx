import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

const translations = {
  en: {
    title: 'Featured Projects',
    viewProject: 'View Project'
  },
  fr: {
    title: 'Projets Vedettes',
    viewProject: 'Voir le Projet'
  }
}

export default function Projects({ lang = 'en' }) {
  const t = translations[lang] || translations.en
  
  const projects = [
    { id: 1, name: 'SIgap', tech: ['React', 'Node.js', 'Express', 'PostgreSQL'], link: 'https://frontend-sigap.vercel.app' },
    { id: 2, name: 'E-Learning IT Hub', tech: ['React', 'Node.js', 'PostgreSQL'], link: 'https://e-learning-it-hub.vercel.app' },
    { id: 3, name: 'Quiz Vue.js', tech: ['Vue.js'], link: 'https://quizz-vue-js-3.vercel.app' },
    { id: 4, name: 'RestoCommande', tech: ['React', 'Node.js', 'Express', 'PostgreSQL'], link: 'https://github.com/Maroon1306/ProjetREstoCommande' },
    { id: 5, name: 'Gestion de courrier MEF', tech: ['React', 'PHP', 'PostgreSQL'], link: 'https://github.com/Maroon1306/Projet-Finance' },
    { id: 6, name: 'Capston Shopify App', tech: ['React', 'Node.js', 'Shopify', 'PostgreSQL'], link: 'https://apps.shopify.com/capstonai?locale=fr&st_source=autocomplete&surface_detail=autocomplete_apps' },
    { id: 7, name: 'Generateur de CV', tech: ['React', 'Node.js', 'Express', 'PostgreSQL'], link: 'https://github.com/Maroon1306/GenCV' }
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="bg-white dark:bg-slate-700 rounded-xl overflow-hidden group shadow-md hover:shadow-lg transition-shadow border border-slate-200 dark:border-slate-600">
              <div className="h-48 bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
                <span className="text-4xl font-bold text-white opacity-30">{i + 1}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary dark:text-white mb-2">{project.name}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="text-xs font-semibold px-3 py-1 rounded-full bg-accent/20 text-accent dark:text-accent-light">{t}</span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-full px-4 py-2 bg-accent hover:bg-accent-light text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
                  {t.viewProject} <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Code, Users, Zap, Award } from 'lucide-react'

const translations = {
  en: {
    title: 'Achievements & Milestones',
    projects: 'Projects Completed',
    clients: 'Satisfied Clients',
    years: 'Years Experience',
    technologies: 'Technologies Mastered',
    projectsCount: '15+',
    clientsCount: '8+',
    yearsCount: '3+',
    technologiesCount: '10+'
  },
  fr: {
    title: 'Réalisations et Jalon',
    projects: 'Projets Complétés',
    clients: 'Clients Satisfaits',
    years: 'Années d\'Expérience',
    technologies: 'Technologies Maîtrisées',
    projectsCount: '15+',
    clientsCount: '8+',
    yearsCount: '3+',
    technologiesCount: '10+'
  }
}

export default function Statistics({ lang = 'en', theme = 'light' }) {
  const t = translations[lang] || translations.en
  
  const stats = [
    { icon: Code, label: t.projects, value: t.projectsCount, color: 'from-blue-500 to-cyan-500' },
    { icon: Users, label: t.clients, value: t.clientsCount, color: 'from-purple-500 to-pink-500' },
    { icon: Zap, label: t.years, value: t.yearsCount, color: 'from-orange-500 to-red-500' },
    { icon: Award, label: t.technologies, value: t.technologiesCount, color: 'from-green-500 to-emerald-500' }
  ]

  return (
    <section id="stats" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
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
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-light rounded-xl opacity-0 group-hover:opacity-20 transition-opacity blur-xl"></div>
                <div className="relative bg-white dark:bg-slate-700 p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-slate-200 dark:border-slate-600 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="p-3 rounded-lg bg-accent/20">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <div>
                    <p className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</p>
                    <p className="text-slate-600 dark:text-slate-300 font-semibold">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

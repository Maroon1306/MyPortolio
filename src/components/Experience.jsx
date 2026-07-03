import { motion } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'

const translations = {
  en: {
    title: 'Professional Experience'
  },
  fr: {
    title: 'Expérience Professionnelle'
  }
}

export default function Experience({ lang = 'en' }) {
  const t = translations[lang] || translations.en
  
  const experiences = [
    { title: 'Full Stack Developer', company: 'Digidatale', period: '2025 - Present', description: 'Developing web applications' },
    { title: 'Full Stack Developer', company: 'TAN\'IT Technologie', period: '2023 - 2024', description: 'Built web applications' },
    { title: 'Junior Developer', company: 'Design Prog IT', period: '2022 - 2023', description: 'Developed responsive web applications' }
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-4xl mx-auto">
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
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-md border border-slate-200 dark:border-slate-600">
                <div className="flex gap-3">
                  <Briefcase className="text-accent flex-shrink-0" size={24} />
                  <div className="w-full">
                    <h3 className="text-xl font-bold text-primary dark:text-white">{exp.title}</h3>
                    <p className="text-accent font-semibold">{exp.company}</p>
                    <p className="flex gap-2 text-sm text-slate-600 dark:text-slate-300 mt-1"><Calendar size={16} />{exp.period}</p>
                    <p className="text-slate-600 dark:text-slate-300 mt-2">{exp.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

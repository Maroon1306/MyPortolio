import { motion } from 'framer-motion'

const translations = {
  en: {
    title: 'About Me',
    name: 'Michaël Fanasina',
    location: 'Toliara, Madagascar',
    description: 'I\'m a passionate Full Stack Developer with expertise in creating modern web applications using React, Node.js, Express, and MySQL. With a strong focus on clean code and user experience, I transform ideas into elegant, scalable solutions.',
    education: 'Bachelor\'s degree in Computer Science from ENI (2019-2022), graduated with distinction.',
    experience: '3+ years of professional experience in full-stack development, from frontend interfaces to backend optimization.',
    specialties: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'Responsive Design']
  },
  fr: {
    title: 'À Propos De Moi',
    name: 'Michaël Fanasina',
    location: 'Toliara, Madagascar',
    description: 'Je suis un développeur Full Stack passionné avec expertise en création d\'applications web modernes utilisant React, Node.js, Express et MySQL. En mettant l\'accent sur un code propre et une excellente expérience utilisateur, je transforme les idées en solutions élégantes et évolutives.',
    education: 'Diplôme de Licence en Informatique de l\'ENI (2019-2022), diplômé avec mention.',
    experience: '3+ ans d\'expérience professionnelle en développement full-stack, des interfaces frontend à l\'optimisation backend.',
    specialties: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'API REST', 'Design Responsive']
  }
}

export default function About({ lang = 'en' }) {
  const t = translations[lang] || translations.en

  return (
    <section id="about" className="py-20 px-4 bg-slate-50 dark:bg-slate-800">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-primary dark:text-slate-100 mb-2">{t.name}</h3>
              <p className="text-accent font-semibold">{t.location}</p>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.description}
            </p>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-primary dark:text-slate-100 mb-2">Education</h4>
                <p className="text-slate-600 dark:text-slate-400">{t.education}</p>
              </div>
              <div>
                <h4 className="font-semibold text-primary dark:text-slate-100 mb-2">Experience</h4>
                <p className="text-slate-600 dark:text-slate-400">{t.experience}</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Specialties Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-primary dark:text-slate-100">Specialties</h3>
            <div className="grid grid-cols-2 gap-3">
              {t.specialties.map((specialty, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-slate-700 p-4 rounded-lg border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="font-semibold text-primary dark:text-accent-light">{specialty}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

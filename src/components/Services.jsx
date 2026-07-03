import { motion } from 'framer-motion'
import { Code, Smartphone, Database, Zap, Palette, Settings } from 'lucide-react'

export default function Services({ lang = 'en' }) {
  const services = [
    { icon: Code, title: 'Web Development', desc: 'Full stack web development' },
    { icon: Smartphone, title: 'Responsive Design', desc: 'Beautiful mobile-first interfaces' },
    { icon: Database, title: 'Database Design', desc: 'Scalable database architecture' },
    { icon: Zap, title: 'API Development', desc: 'RESTful APIs and services' },
    { icon: Palette, title: 'UI/UX Design', desc: 'User-centered design' },
    { icon: Settings, title: 'App Maintenance', desc: 'Ongoing support and updates' }
  ]

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div key={i} whileHover={{ y: -10 }} className="bg-primary/10 p-8 rounded-xl space-y-4 group">
                <div className="inline-block p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                  <Icon size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

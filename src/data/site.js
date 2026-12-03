import { Github, Mail, MessageCircle } from 'lucide-react'

export const profile = {
  firstName: 'Michaël',
  lastName: 'Fanasina',
  fullName: 'Michaël Fanasina',
  initials: 'MF',
  location: 'Toliara, Madagascar',
  email: 'kaelmic13@gmail.com',
  phone: '+261 33 59 88 899',
  phoneRaw: '+261335988899',
  whatsapp: '261387739390',
  whatsappDisplay: '+261 38 77 393 90',
  github: 'https://github.com/Maroon1306',
  portrait: '/1.jpg',
  cv: {
    fr: '/CV-Michael-FANASINA-Developpeur-Full-Stack-FR.pdf',
    en: '/CV-Michael-FANASINA-Full-Stack-Developer-EN.pdf',
  },
  availableFrom: { fr: 'Disponible pour missions freelance et CDI', en: 'Open to freelance work and full-time roles' },
}

export const whatsappLink = (text) =>
  `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`

export const socials = [
  { id: 'github', label: 'GitHub', icon: Github, href: profile.github },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: MessageCircle,
    href: whatsappLink('Bonjour Michaël, je vous contacte depuis votre portfolio.'),
  },
  { id: 'mail', label: 'Email', icon: Mail, href: `mailto:${profile.email}` },
]

export const sections = [
  { id: 'home', num: '00', fr: 'Accueil', en: 'Home' },
  { id: 'about', num: '01', fr: 'Profil', en: 'Profile' },
  { id: 'expertise', num: '02', fr: 'Expertise', en: 'Expertise' },
  { id: 'work', num: '03', fr: 'Projets', en: 'Work' },
  { id: 'career', num: '04', fr: 'Parcours', en: 'Career' },
  { id: 'services', num: '05', fr: 'Services', en: 'Services' },
  { id: 'contact', num: '06', fr: 'Contact', en: 'Contact' },
]

/* Technologies shown in the scrolling band under the hero. */
export const techBand = [
  'React', 'Node.js', 'Express', 'TypeScript', 'Vue 3', 'PHP', 'Spring Boot',
  'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Docker', 'GitHub Actions', 'Vercel',
  'OpenAI API', 'Claude Agent', 'Prompt Engineering', 'Shopify', 'WordPress',
  'PrestaShop', 'Drupal', 'SEO technique', 'GEO', 'AIO', 'Schema.org',
]

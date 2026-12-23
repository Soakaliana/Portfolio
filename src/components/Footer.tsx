'use client'

import { motion } from 'framer-motion'
import { Heart, Github, Mail } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export default function Footer() {
  const { lang } = useLanguage()
  const currentYear = new Date().getFullYear()

  const texts = {
    fr: {
      brand: 'Portfolio',
      desc: `Ingénieur en informatique orienté infrastructure et déploiement, passionné par la création d'applications web et mobiles robustes.`,
      navTitle: 'Navigation',
      nav: [
        { name: 'Accueil', href: '#home' },
        { name: 'À propos', href: '#about' },
        { name: 'Expérience', href: '#experience' },
        { name: 'Compétences', href: '#skills' },
        { name: 'Projets', href: '#projects' },
        { name: 'Contact', href: '#contact' },
      ],
      servicesTitle: 'Services',
      services: ['Développement Web', 'Applications Mobile', 'Infrastructure & Déploiement', 'Consulting'],
      techTitle: 'Technologies',
      tech: ['Next.js & React', 'Laravel & Node.js', 'Docker & Nginx', 'TypeScript'],
      copyright: `© ${currentYear} Portfolio. Tous droits réservés.`,
      madeWith: 'Développé avec',
      and: 'et Next.js',
      privacy: 'Politique de confidentialité',
      terms: "Conditions d'utilisation",
      legal: 'Mentions légales',
      backToTop: 'Retour en haut',
    },
    en: {
      brand: 'Portfolio',
      desc: `Computer engineer focused on infrastructure and deployment, passionate about building robust web and mobile applications.`,
      navTitle: 'Navigation',
      nav: [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
      ],
      servicesTitle: 'Services',
      services: ['Web Development', 'Mobile Apps', 'Infrastructure & Deployment', 'Consulting'],
      techTitle: 'Technologies',
      tech: ['Next.js & React', 'Laravel & Node.js', 'Docker & Nginx', 'TypeScript'],
      copyright: `© ${currentYear} Portfolio. All rights reserved.`,
      madeWith: 'Made with',
      and: 'and Next.js',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      legal: 'Legal Notice',
      backToTop: 'Back to top',
    },
  }
  const t = texts[lang]

  const social = [
    { icon: Github, href: 'https://github.com/Soakaliana', label: 'GitHub' },
    { icon: Mail, href: 'mailto:kevinannopsoraya@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="bg-neutral-900 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">{t.brand}</h3>
            <p className="text-white/70 mb-6">{t.desc}</p>
            <div className="flex space-x-4">
              {social.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-accent transition-colors border border-white/10"
                  aria-label={item.label}
                >
                  <item.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">{t.navTitle}</h4>
            <ul className="space-y-2">
              {t.nav.map((link, linkIndex) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + linkIndex * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a href={link.href} className="text-white/60 hover:text-accent transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">{t.servicesTitle}</h4>
            <ul className="space-y-2">
              {t.services.map((service, index) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a href="#contact" className="text-white/60 hover:text-accent transition-colors">
                    {service}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">{t.techTitle}</h4>
            <ul className="space-y-2">
              {t.tech.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                  viewport={{ once: true }}
                  className="text-white/60"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/15 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-white/70">
              <span>{t.copyright}</span>
              <span>•</span>
              <span>{t.madeWith}</span>
              <Heart size={16} className="text-accent" />
              <span>{t.and}</span>
            </div>

            <div className="flex items-center space-x-6 text-sm text-white/70">
              <a href="#" className="hover:text-accent transition-colors">
                {t.privacy}
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                {t.terms}
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                {t.legal}
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-white text-neutral-900 border border-white/20 rounded-full shadow-lg hover:shadow-xl hover:bg-neutral-100 transition-all flex items-center justify-center z-50"
        aria-label={t.backToTop}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </footer>
  )
}

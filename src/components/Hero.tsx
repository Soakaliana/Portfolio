'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { FaGithub, FaWhatsapp } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { useLanguage } from './LanguageProvider'
import HeroScene from './three/HeroScene'

const TECH_STACK = ['Next.js', 'React', 'Laravel', 'Node.js', 'Docker', 'Nginx', 'Flutter']

export default function Hero() {
  const name = 'KEVIN Annop Soraya'
  const { lang } = useLanguage()

  const texts = {
    fr: {
      greeting: 'Bonjour, je suis',
      subtitle: 'Ingénieur en informatique',
      subtitleAccent: 'Développement full-stack, infrastructure et déploiement',
      description:
        'Je conçois, développe et mets en production des applications web et mobiles robustes pour des entreprises et des institutions, avec Docker, Nginx et des serveurs Linux. Plus de 9 projets menés de la conception au déploiement.',
      location: 'Antananarivo, Madagascar · Master Informatique ENI Fianarantsoa',
      downloadCv: 'Télécharger CV',
      contact: 'Me contacter',
      scroll: 'Découvrir',
      scene: 'Illustration 3D : des conteneurs Docker, un serveur Nginx et une base de données MySQL reliés entre eux',
    },
    en: {
      greeting: 'Hi, I am',
      subtitle: 'Computer Engineer',
      subtitleAccent: 'Full-stack development, infrastructure and deployment',
      description:
        'I design, build, and ship robust web and mobile applications to production for businesses and institutions, using Docker, Nginx and Linux servers. 9+ projects delivered end-to-end, from conception to deployment.',
      location: 'Antananarivo, Madagascar · Master\'s in CS at ENI Fianarantsoa',
      downloadCv: 'Download CV',
      contact: 'Contact me',
      scroll: 'Explore',
      scene: '3D illustration: Docker containers, an Nginx server and a MySQL database connected together',
    },
  }

  const t = texts[lang]

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Soakaliana', label: 'GitHub', hoverClass: 'hover:border-[#181717] hover:bg-[#181717] hover:text-white' },
    { icon: MdEmail, href: 'mailto:kevinannopsoraya@gmail.com', label: 'Email', hoverClass: 'hover:border-[#EA4335] hover:bg-[#EA4335] hover:text-white' },
    { icon: FaWhatsapp, href: 'https://wa.me/261345140952', label: 'WhatsApp', hoverClass: 'hover:border-[#25D366] hover:bg-[#25D366] hover:text-white', isExternal: true },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-light via-white to-white" />
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-32 left-8 w-64 h-64 bg-accent/15 rounded-full blur-3xl animate-blob opacity-50" />
        <div className="absolute top-48 right-12 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-blob animation-delay-2000 opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-8 items-center">
        <div className="text-center lg:text-left">
          {/* Greeting */}
          <motion.p
            initial={{ y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-lg sm:text-xl text-accent font-semibold mb-3 tracking-wide"
          >
            {t.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-6xl font-extrabold text-black mb-5 leading-tight"
          >
            <span className="relative inline-block">
              {name}
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mb-6"
          >
            <p className="text-xl sm:text-2xl font-bold text-black/85">
              {t.subtitle}
              <span className="mt-1 block text-lg sm:text-xl font-semibold text-accent">{t.subtitleAccent}</span>
            </p>
            <motion.div
              className="mx-auto lg:mx-0 lg:origin-left mt-4 h-1 w-20 bg-accent rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-base sm:text-lg text-black/55 mb-4 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            {t.description}
          </motion.p>

          {/* Location */}
          <motion.p
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="inline-flex items-center gap-2 text-sm text-black/60 mb-8"
          >
            <MapPin size={15} className="text-accent shrink-0" />
            {t.location}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8"
          >
            <motion.a
              href="/CV-Kevin-Annop-Soraya.pdf"
              download="CV-Kevin-Annop-Soraya.pdf"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative bg-accent text-white px-8 py-3.5 rounded-xl font-bold text-base flex items-center gap-2.5 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all hover:bg-accent/90 min-w-[200px] justify-center"
            >
              <Download size={18} />
              {t.downloadCv}
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-xl font-bold text-base border-2 border-accent/30 text-accent bg-white/80 backdrop-blur-sm hover:border-accent hover:bg-accent-light transition-all min-w-[200px] text-center"
            >
              {t.contact}
            </motion.a>
          </motion.div>

          {/* Tech stack */}
          <motion.div
            initial={{ y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8 max-w-xl mx-auto lg:mx-0"
          >
            {TECH_STACK.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.65 + index * 0.05 }}
                className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white/70 border border-black/8 text-black/60 backdrop-blur-sm shadow-sm"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex justify-center lg:justify-start gap-4"
          >
            {socialLinks.map((social, index) => {
              const extraProps = social.isExternal
                ? { target: '_blank' as const, rel: 'noopener noreferrer' }
                : {}
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  {...extraProps}
                  initial={{ y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 + index * 0.08 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3.5 rounded-xl bg-white border border-black/10 text-black/70 shadow-sm transition-all ${social.hoverClass}`}
                  aria-label={social.label}
                >
                  <social.icon size={22} />
                </motion.a>
              )
            })}
          </motion.div>
        </div>

        <HeroScene label={t.scene} />
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-black/35 hover:text-accent transition-colors"
        aria-label={t.scroll}
      >
        <span className="text-xs font-medium tracking-widest uppercase">{t.scroll}</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}

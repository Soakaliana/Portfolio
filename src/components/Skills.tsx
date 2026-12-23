'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code, Palette, Database as DatabaseIcon, Server, LayoutList, Cloud, Container, Wrench, Layers } from 'lucide-react'
import {
  SiPhp, SiPython, SiTypescript, SiDart, SiFlutter,
  SiHtml5, SiCss3, SiJavascript, SiReact, SiVuedotjs, SiNextdotjs, SiTailwindcss,
  SiLaravel, SiLivewire, SiCodeigniter, SiNodedotjs, SiExpress, SiFlask,
  SiMysql, SiPostgresql, SiMongodb, SiSqlite, SiSupabase,
  SiDocker, SiNginx, SiUbuntu, SiOvh, SiCpanel,
  SiGit, SiGithub, SiJsonwebtokens, SiSocketdotio,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { useLanguage } from './LanguageProvider'
import TechKeyboard from './three/TechKeyboard'
import { ReactNode } from 'react'

type Skill = {
  name: string
  description: string
  icon: ReactNode
}

type SkillCategory = {
  title: string
  skills: Skill[]
  icon: React.ElementType
}

type ViewMode = 'list' | 'cloud'

/** Touches du clavier 3D, rangée par rangée (6 par rangée). */
const KEYBOARD = [
  'PHP', 'JavaScript', 'TypeScript', 'Python', 'JAVA', 'Dart',
  'Laravel', 'Livewire', 'Node.js', 'React', 'Vue.js', 'Next.js',
  'Flutter', 'Express', 'Flask', 'Tailwind CSS', 'HTML5', 'CSS3',
]

export default function Skills() {
  const { lang } = useLanguage()
  const [view, setView] = useState<ViewMode>('list')

  const texts = {
    fr: {
      title: 'Mes Compétences',
      desc: 'Un aperçu des technologies et outils que je maîtrise pour concevoir, développer et déployer des applications web et mobiles modernes.',
      viewList: 'Liste',
      viewCloud: 'Nuage',
      keyboardHint: 'Survolez ou touchez une touche du clavier',
      categories: [
        {
          title: 'Infrastructure & DevOps',
          skills: [
            { name: 'Docker', description: "Conteneurisation d'applications" },
            { name: 'Nginx', description: 'Reverse proxy & serveur web' },
            { name: 'Linux (Ubuntu)', description: 'Administration serveur' },
            { name: 'VPS OVH', description: 'Hébergement & déploiement VPS' },
            { name: 'cPanel', description: 'Hébergement mutualisé multi-domaines' },
          ],
        },
        {
          title: 'Langages de Programmation',
          skills: [
            { name: 'PHP', description: 'Développement web backend' },
            { name: 'Python', description: 'Scripting et développement' },
            { name: 'TypeScript', description: 'JavaScript typé' },
            { name: 'JAVA', description: 'Développement orienté objet' },
            { name: 'Dart', description: 'Développement mobile' },
          ],
        },
        {
          title: 'Frontend & Design',
          skills: [
            { name: 'HTML5', description: 'Structure web' },
            { name: 'CSS3', description: 'Style web' },
            { name: 'JavaScript', description: 'Interactivité web' },
            { name: 'React', description: 'Interface utilisateur' },
            { name: 'Vue.js', description: 'Framework progressif' },
            { name: 'Next.js', description: 'React full-stack' },
            { name: 'Tailwind CSS', description: 'CSS utility-first' },
            { name: 'Flutter', description: 'Applications mobiles multiplateformes' },
          ],
        },
        {
          title: 'Backend & Frameworks',
          skills: [
            { name: 'Laravel', description: 'Framework PHP moderne' },
            { name: 'Livewire', description: 'Interfaces réactives pour Laravel' },
            { name: 'CodeIgniter', description: 'Framework PHP léger' },
            { name: 'Node.js', description: 'Runtime JavaScript serveur' },
            { name: 'Express', description: 'Framework Node.js minimaliste' },
            { name: 'Flask', description: 'Micro-framework Python' },
          ],
        },
        {
          title: 'Bases de Données',
          skills: [
            { name: 'MySQL', description: 'SGBD relationnel' },
            { name: 'PostgreSQL', description: 'SGBD avancé' },
            { name: 'MongoDB', description: 'Base NoSQL' },
            { name: 'SQLite', description: 'Base légère' },
            { name: 'Supabase', description: 'Backend-as-a-Service (Postgres)' },
          ],
        },
        {
          title: 'Outils & Méthodologies',
          skills: [
            { name: 'Git', description: 'Gestion de versions' },
            { name: 'GitHub / GitLab', description: 'Hébergement de code, collaboration' },
            { name: 'JWT', description: 'Authentification par tokens' },
            { name: 'Socket.io', description: 'Communication temps réel' },
            { name: 'UML · Merise · Agile', description: 'Conception & méthodologie projet' },
          ],
        },
      ],
    },
    en: {
      title: 'My Skills',
      desc: 'An overview of the technologies and tools I use to design, build and deploy modern web and mobile applications.',
      viewList: 'List',
      viewCloud: 'Tags',
      keyboardHint: 'Hover or tap a key',
      categories: [
        {
          title: 'Infrastructure & DevOps',
          skills: [
            { name: 'Docker', description: 'Application containerization' },
            { name: 'Nginx', description: 'Reverse proxy & web server' },
            { name: 'Linux (Ubuntu)', description: 'Server administration' },
            { name: 'VPS OVH', description: 'VPS hosting & deployment' },
            { name: 'cPanel', description: 'Multi-domain shared hosting' },
          ],
        },
        {
          title: 'Programming Languages',
          skills: [
            { name: 'PHP', description: 'Backend web development' },
            { name: 'Python', description: 'Scripting and development' },
            { name: 'TypeScript', description: 'Typed JavaScript' },
            { name: 'JAVA', description: 'Object-oriented development' },
            { name: 'Dart', description: 'Mobile development' },
          ],
        },
        {
          title: 'Frontend & Design',
          skills: [
            { name: 'HTML5', description: 'Web structure' },
            { name: 'CSS3', description: 'Web styling' },
            { name: 'JavaScript', description: 'Web interactivity' },
            { name: 'React', description: 'User interface' },
            { name: 'Vue.js', description: 'Progressive framework' },
            { name: 'Next.js', description: 'Full-stack React' },
            { name: 'Tailwind CSS', description: 'Utility-first CSS' },
            { name: 'Flutter', description: 'Cross-platform mobile apps' },
          ],
        },
        {
          title: 'Backend & Frameworks',
          skills: [
            { name: 'Laravel', description: 'Modern PHP framework' },
            { name: 'Livewire', description: 'Reactive interfaces for Laravel' },
            { name: 'CodeIgniter', description: 'Lightweight PHP framework' },
            { name: 'Node.js', description: 'Server-side JavaScript runtime' },
            { name: 'Express', description: 'Minimalist Node.js framework' },
            { name: 'Flask', description: 'Python micro-framework' },
          ],
        },
        {
          title: 'Databases',
          skills: [
            { name: 'MySQL', description: 'Relational DBMS' },
            { name: 'PostgreSQL', description: 'Advanced DBMS' },
            { name: 'MongoDB', description: 'NoSQL database' },
            { name: 'SQLite', description: 'Lightweight database' },
            { name: 'Supabase', description: 'Backend-as-a-Service (Postgres)' },
          ],
        },
        {
          title: 'Tools & Methodologies',
          skills: [
            { name: 'Git', description: 'Version control' },
            { name: 'GitHub / GitLab', description: 'Code hosting, collaboration' },
            { name: 'JWT', description: 'Token-based authentication' },
            { name: 'Socket.io', description: 'Real-time communication' },
            { name: 'UML · Merise · Agile', description: 'Project design & methodology' },
          ],
        },
      ],
    },
  }

  const skillCategories: SkillCategory[] = [
    {
      ...texts[lang].categories[0],
      icon: Container,
      skills: [
        { ...texts[lang].categories[0].skills[0], icon: <SiDocker className="text-[#2496ed]" size={22} /> },
        { ...texts[lang].categories[0].skills[1], icon: <SiNginx className="text-[#009639]" size={22} /> },
        { ...texts[lang].categories[0].skills[2], icon: <SiUbuntu className="text-[#e95420]" size={22} /> },
        { ...texts[lang].categories[0].skills[3], icon: <SiOvh className="text-[#123f6d]" size={22} /> },
        { ...texts[lang].categories[0].skills[4], icon: <SiCpanel className="text-[#ff6c2c]" size={22} /> },
      ],
    },
    {
      ...texts[lang].categories[1],
      icon: Code,
      skills: [
        { ...texts[lang].categories[1].skills[0], icon: <SiPhp className="text-[#777bb4]" size={22} /> },
        { ...texts[lang].categories[1].skills[1], icon: <SiPython className="text-[#3776ab]" size={22} /> },
        { ...texts[lang].categories[1].skills[2], icon: <SiTypescript className="text-[#3178c6]" size={22} /> },
        { ...texts[lang].categories[1].skills[3], icon: <FaJava className="text-[#007396]" size={22} /> },
        { ...texts[lang].categories[1].skills[4], icon: <SiDart className="text-[#0175c2]" size={22} /> },
      ],
    },
    {
      ...texts[lang].categories[2],
      icon: Palette,
      skills: [
        { ...texts[lang].categories[2].skills[0], icon: <SiHtml5 className="text-[#e34f26]" size={22} /> },
        { ...texts[lang].categories[2].skills[1], icon: <SiCss3 className="text-[#1572b6]" size={22} /> },
        { ...texts[lang].categories[2].skills[2], icon: <SiJavascript className="text-[#f7df1e]" size={22} /> },
        { ...texts[lang].categories[2].skills[3], icon: <SiReact className="text-[#61dafb]" size={22} /> },
        { ...texts[lang].categories[2].skills[4], icon: <SiVuedotjs className="text-[#42b883]" size={22} /> },
        { ...texts[lang].categories[2].skills[5], icon: <SiNextdotjs className="text-black" size={22} /> },
        { ...texts[lang].categories[2].skills[6], icon: <SiTailwindcss className="text-[#38bdf8]" size={22} /> },
        { ...texts[lang].categories[2].skills[7], icon: <SiFlutter className="text-[#02569b]" size={22} /> },
      ],
    },
    {
      ...texts[lang].categories[3],
      icon: Server,
      skills: [
        { ...texts[lang].categories[3].skills[0], icon: <SiLaravel className="text-[#ff2d20]" size={22} /> },
        { ...texts[lang].categories[3].skills[1], icon: <SiLivewire className="text-[#4e56a6]" size={22} /> },
        { ...texts[lang].categories[3].skills[2], icon: <SiCodeigniter className="text-[#ee4623]" size={22} /> },
        { ...texts[lang].categories[3].skills[3], icon: <SiNodedotjs className="text-[#339933]" size={22} /> },
        { ...texts[lang].categories[3].skills[4], icon: <SiExpress className="text-black" size={22} /> },
        { ...texts[lang].categories[3].skills[5], icon: <SiFlask className="text-black" size={22} /> },
      ],
    },
    {
      ...texts[lang].categories[4],
      icon: DatabaseIcon,
      skills: [
        { ...texts[lang].categories[4].skills[0], icon: <SiMysql className="text-[#4479a1]" size={22} /> },
        { ...texts[lang].categories[4].skills[1], icon: <SiPostgresql className="text-[#336791]" size={22} /> },
        { ...texts[lang].categories[4].skills[2], icon: <SiMongodb className="text-[#47a248]" size={22} /> },
        { ...texts[lang].categories[4].skills[3], icon: <SiSqlite className="text-[#003b57]" size={22} /> },
        { ...texts[lang].categories[4].skills[4], icon: <SiSupabase className="text-[#3ecf8e]" size={22} /> },
      ],
    },
    {
      ...texts[lang].categories[5],
      icon: Wrench,
      skills: [
        { ...texts[lang].categories[5].skills[0], icon: <SiGit className="text-[#f05032]" size={22} /> },
        { ...texts[lang].categories[5].skills[1], icon: <SiGithub className="text-[#181717]" size={22} /> },
        { ...texts[lang].categories[5].skills[2], icon: <SiJsonwebtokens className="text-black" size={22} /> },
        { ...texts[lang].categories[5].skills[3], icon: <SiSocketdotio className="text-black" size={22} /> },
        { ...texts[lang].categories[5].skills[4], icon: <Layers className="text-accent" size={22} /> },
      ],
    },
  ]

  const t = texts[lang]
  const allSkills = skillCategories.flatMap((category) => category.skills)
  const keyboardTechs = KEYBOARD.flatMap((name) => allSkills.find((skill) => skill.name === name) ?? [])

  return (
    <section id="skills" className="relative py-20 bg-[#f1f2f4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-5xl font-extrabold text-black mb-6 relative inline-block"
          >
            <span className="relative">
              {t.title}
              <motion.span
                className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-accent rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              />
            </span>
          </motion.h2>
          <p className="text-xl text-black/60 max-w-2xl mx-auto leading-relaxed mb-8">{t.desc}</p>

          <TechKeyboard techs={keyboardTechs} hint={t.keyboardHint} />

          <div
            className="inline-flex rounded-full border-2 border-black/15 bg-white p-1 shadow-sm"
            role="group"
            aria-label={lang === 'fr' ? 'Style d’affichage' : 'Display style'}
          >
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                view === 'list' ? 'bg-accent text-white' : 'text-black/70 hover:text-accent'
              }`}
            >
              <LayoutList size={18} aria-hidden />
              {t.viewList}
            </button>
            <button
              type="button"
              onClick={() => setView('cloud')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                view === 'cloud' ? 'bg-accent text-white' : 'text-black/70 hover:text-accent'
              }`}
            >
              <Cloud size={18} aria-hidden />
              {t.viewCloud}
            </button>
          </div>
        </motion.div>

        <div className={view === 'list' ? '' : 'max-w-4xl mx-auto'}>
          <AnimatePresence mode="wait">
            {view === 'list' ? (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 lg:grid-cols-2"
              >
                {skillCategories.map((category) => (
                  <article key={category.title} className="slab rounded-md bg-white px-6 pb-8 pt-6 sm:px-8 sm:pt-7">
                    <h3 className="mb-6 text-xl font-bold text-black">{category.title}</h3>
                    <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                      {category.skills.map((skill) => (
                        <li key={skill.name} className="flex gap-3.5">
                          <span className="mt-0.5 shrink-0 [&>svg]:h-6 [&>svg]:w-6" aria-hidden>
                            {skill.icon}
                          </span>
                          <span className="min-w-0 leading-snug">
                            <span className="block font-semibold text-black">{skill.name}</span>
                            <span className="block text-sm text-black/60">{skill.description}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="cloud"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-10 sm:space-y-12"
              >
                {skillCategories.map((category, categoryIndex) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: categoryIndex * 0.06 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-black/20 bg-white text-black">
                        <category.icon size={18} strokeWidth={2} />
                      </span>
                      <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-black">
                        {category.title}
                      </h3>
                      <span className="hidden sm:block h-px flex-1 bg-black/15 min-w-[2rem]" aria-hidden />
                    </div>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {category.skills.map((skill) => (
                        <span
                          key={skill.name}
                          title={skill.description}
                          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-cv-muted px-3 py-2 text-sm font-medium text-black shadow-sm transition-colors hover:border-black/30 hover:bg-white cursor-default"
                        >
                          <span className="flex shrink-0 [&>svg]:block">{skill.icon}</span>
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

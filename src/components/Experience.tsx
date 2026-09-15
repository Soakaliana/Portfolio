'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, ExternalLink } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

type ExperienceItem = {
  role: string
  company: string
  companyUrl?: string
  period: string
  current?: boolean
  bullets: string[]
  tech: string[]
}

export default function Experience() {
  const { lang } = useLanguage()

  const texts = {
    fr: {
      title: 'Expérience Professionnelle',
      desc: 'Un parcours construit projet après projet, de la conception à la mise en production.',
      currentLabel: 'En cours',
      experiences: [
        {
          role: 'Développeur Full-Stack',
          company: "Human Cart'Office",
          period: 'Novembre 2025 — en cours',
          current: true,
          bullets: [
            "Conception et développement d'une application SaaS SIRH v2 (Laravel, Livewire, MySQL) : pointage, congés, permissions, paie et contrats.",
            'Déploiement, configuration SMTP et automatisation de tâches planifiées (cron) sur environnement cPanel ; diagnostic et résolution d’incidents de production.',
          ],
          tech: ['Laravel', 'Livewire', 'MySQL', 'cPanel'],
        },
        {
          role: 'Développeur Full-Stack (mission en parallèle)',
          company: 'FARCO France',
          period: '2025 — Août 2026',
          bullets: [
            'Développement d’une plateforme PSAD (prestataire de santé à domicile) : suivi des collaborateurs, techniciens, managers et patients à distance.',
            'Déploiement et administration de la plateforme sur VPS OVH.',
          ],
          tech: ['Node.js', 'Flutter', 'MongoDB', 'VPS OVH'],
        },
        {
          role: 'Développeur Full-Stack — Freelance',
          company: 'CGA Mobile Banking (Madagascar)',
          period: 'Novembre 2025 — Juin 2026',
          bullets: [
            'Plateforme de gestion opérationnelle pour un réseau d’agences multi-opérateurs (YAS, Airtel, Orange) : stocks, caisse, facturation et rapprochement bancaire.',
            'Déploiement conteneurisé (Docker) derrière un reverse proxy Nginx, authentification JWT et communication temps réel (Socket.io).',
          ],
          tech: ['Node.js/Express', 'Docker', 'Nginx', 'JWT', 'Socket.io'],
        },
        {
          role: 'Développeur Full-Stack — Freelance',
          company: 'Cafeo — Backoffice ERP (huiles essentielles)',
          period: '2026',
          bullets: [
            'Mise en place de l’architecture technique (Laravel 12/Sanctum + Next.js/TypeScript) et rédaction du cahier des charges fonctionnel.',
            'Backoffice complet de la chaîne de valeur (collecte → distillation → vente), module de trésorerie et dashboards avec exports Excel/PDF.',
          ],
          tech: ['Laravel 12', 'Sanctum', 'Next.js', 'TypeScript'],
        },
        {
          role: 'Développeur Full-Stack Mobile — Projet personnel/freelance',
          company: 'Zavamisy (petites annonces)',
          period: '2026',
          bullets: [
            'Application multiplateforme (Android, iOS, Web) avec Flutter, back-end Supabase, publiée sur le Play Store.',
            'Annonces géolocalisées, favoris, likes et commentaires ; gestion d’état (Provider) et navigation déclarative (go_router).',
          ],
          tech: ['Flutter', 'Supabase'],
        },
        {
          role: 'Développeur Full-Stack — Freelance',
          company: 'Comexoi Madagascar',
          period: 'Juillet – Octobre 2025',
          bullets: [
            'Développement d’une PWA de gestion de la filière litchi : suivi des collectes, livraisons, pesage et paiements.',
            'Déploiement sur hébergement cPanel.',
          ],
          tech: ['Laravel', 'Next.js', 'MySQL', 'PWA'],
        },
        {
          role: 'Chef de projet & Développeur Full-Stack',
          company: 'Via Industries',
          companyUrl: 'https://viaindustries.mg',
          period: 'Janvier – Juin 2025',
          bullets: [
            'Diagnostic et résolution d’une panne serveur causée par une montée de version PHP incompatible : rollback via cPanel MultiPHP Manager, purge OPcache et résolution des erreurs CORS/404.',
            'Pilotage de 3 équipes sur une plateforme de gestion de matières premières agricoles, déployée sur cPanel.',
          ],
          tech: ['Laravel', 'Next.js', 'MySQL'],
        },
        {
          role: 'Développeur Full-Stack',
          company: 'Université Polytechnique de MASCA',
          period: 'Août – Décembre 2024',
          bullets: [
            'Développement d’une application de gestion universitaire (Laravel, MySQL, Blade, Bootstrap).',
            'Gestion des rôles et automatisation des processus : notes, finances et génération de documents PDF.',
          ],
          tech: ['Laravel', 'MySQL', 'Bootstrap'],
        },
        {
          role: 'Développeur Full-Stack — Freelance',
          company: "Mission planning d'entreprise",
          period: 'Avril – Juin 2024',
          bullets: [
            'Application de gestion de planning d’entreprise (Laravel, Vue.js, MySQL, Tailwind) : personnel et planification des tâches.',
            'Tableau de bord interactif et génération de rapports PDF.',
          ],
          tech: ['Laravel', 'Vue.js', 'MySQL'],
        },
      ] as ExperienceItem[],
    },
    en: {
      title: 'Professional Experience',
      desc: 'A track record built project by project, from design to production deployment.',
      currentLabel: 'Current',
      experiences: [
        {
          role: 'Full-Stack Developer',
          company: "Human Cart'Office",
          period: 'November 2025 — present',
          current: true,
          bullets: [
            'Designed and built a SaaS HR application v2 (Laravel, Livewire, MySQL): time tracking, leave, permissions, payroll and contracts.',
            'Deployment, SMTP configuration and scheduled-task automation (cron) on cPanel; diagnosed and resolved production incidents.',
          ],
          tech: ['Laravel', 'Livewire', 'MySQL', 'cPanel'],
        },
        {
          role: 'Full-Stack Developer (parallel engagement)',
          company: 'FARCO France',
          period: '2025 — August 2026',
          bullets: [
            'Built a home-healthcare provider (PSAD) platform: tracking staff, technicians, managers and remote patients.',
            'Deployment and administration of the platform on an OVH VPS.',
          ],
          tech: ['Node.js', 'Flutter', 'MongoDB', 'VPS OVH'],
        },
        {
          role: 'Full-Stack Developer — Freelance',
          company: 'CGA Mobile Banking (Madagascar)',
          period: 'November 2025 — June 2026',
          bullets: [
            'Operations management platform for a multi-operator agency network (YAS, Airtel, Orange): stock, cash register, billing and bank reconciliation.',
            'Docker-based containerized deployment behind an Nginx reverse proxy, JWT authentication and real-time communication (Socket.io).',
          ],
          tech: ['Node.js/Express', 'Docker', 'Nginx', 'JWT', 'Socket.io'],
        },
        {
          role: 'Full-Stack Developer — Freelance',
          company: 'Cafeo — ERP Backoffice (essential oils)',
          period: '2026',
          bullets: [
            'Set up the technical architecture (Laravel 12/Sanctum + Next.js/TypeScript) and wrote the functional specifications.',
            'Full value-chain backoffice (collection → distillation → sales), treasury module and dashboards with Excel/PDF exports.',
          ],
          tech: ['Laravel 12', 'Sanctum', 'Next.js', 'TypeScript'],
        },
        {
          role: 'Full-Stack Mobile Developer — Personal/freelance project',
          company: 'Zavamisy (classifieds app)',
          period: '2026',
          bullets: [
            'Multiplatform app (Android, iOS, Web) with Flutter, Supabase backend, published on the Play Store.',
            'Geolocated listings, favorites, likes and comments; state management (Provider) and declarative navigation (go_router).',
          ],
          tech: ['Flutter', 'Supabase'],
        },
        {
          role: 'Full-Stack Developer — Freelance',
          company: 'Comexoi Madagascar',
          period: 'July – October 2025',
          bullets: [
            'Built a PWA for lychee supply-chain management: tracking collections, deliveries, weighing and payments.',
            'Deployed on cPanel hosting.',
          ],
          tech: ['Laravel', 'Next.js', 'MySQL', 'PWA'],
        },
        {
          role: 'Project Lead & Full-Stack Developer',
          company: 'Via Industries',
          companyUrl: 'https://viaindustries.mg',
          period: 'January – June 2025',
          bullets: [
            'Diagnosed and resolved a server outage caused by an incompatible PHP upgrade: rollback via cPanel MultiPHP Manager, OPcache purge and CORS/404 fixes.',
            'Led 3 teams on an agricultural raw-materials management platform, deployed on cPanel.',
          ],
          tech: ['Laravel', 'Next.js', 'MySQL'],
        },
        {
          role: 'Full-Stack Developer',
          company: 'Université Polytechnique de MASCA',
          period: 'August – December 2024',
          bullets: [
            'Built a university management application (Laravel, MySQL, Blade, Bootstrap).',
            'Role management and process automation: grades, finance and PDF document generation.',
          ],
          tech: ['Laravel', 'MySQL', 'Bootstrap'],
        },
        {
          role: 'Full-Stack Developer — Freelance',
          company: 'Company scheduling platform',
          period: 'April – June 2024',
          bullets: [
            'Company scheduling management app (Laravel, Vue.js, MySQL, Tailwind): staff and task planning.',
            'Interactive dashboard and PDF report generation.',
          ],
          tech: ['Laravel', 'Vue.js', 'MySQL'],
        },
      ] as ExperienceItem[],
    },
  }

  const t = texts[lang]

  return (
    <section id="experience" className="relative py-20 bg-cv-muted overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-40 -z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-0" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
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
          <p className="text-xl text-black/60 max-w-2xl mx-auto leading-relaxed">{t.desc}</p>
        </motion.div>

        <div className="relative border-l-2 border-accent/20 ml-4 sm:ml-6">
          {t.experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
              viewport={{ once: true }}
              className="relative pl-8 sm:pl-10 pb-10 last:pb-0"
            >
              <span className="absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center">
                {exp.current && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                )}
                <span className="relative h-4 w-4 rounded-full bg-accent border-4 border-cv-muted shadow" />
              </span>

              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-lg border border-black/10 hover:border-accent/30 hover:shadow-xl transition-all">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                      <Briefcase size={18} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-black leading-snug">{exp.role}</h3>
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
                        >
                          {exp.company}
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <p className="text-accent font-semibold">{exp.company}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {t.currentLabel}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-cv-muted px-3 py-1 text-xs font-medium text-black/60">
                      <Calendar size={13} />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex gap-2.5 text-sm sm:text-[15px] leading-relaxed text-black/65">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-cv-muted text-black text-xs font-semibold rounded-full border border-black/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

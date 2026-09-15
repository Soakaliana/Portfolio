'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import React, { useState, useRef } from 'react';
import { useLanguage } from './LanguageProvider'

export default function Contact() {
  const { lang } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const contactInfo = [
    {
      icon: MdEmail,
      title: 'Email',
      value: 'kevinannopsoraya@gmail.com',
      href: 'mailto:kevinannopsoraya@gmail.com'
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp',
      value: '+261 34 51 409 52',
      href: 'https://wa.me/261345140952'
    },
    {
      icon: MapPin,
      title: 'Localisation',
      value: 'Amboditsiry, Antananarivo',
      href: '#'
    }
  ]

  const texts = {
    fr: {
      title: 'Contactez-moi',
      desc: "Intéressé par mon profil ? N'hésitez pas à me contacter pour discuter de vos projets ou opportunités de collaboration.",
      infoTitle: 'Informations de Contact',
      infoDesc: "Je suis toujours ouvert aux nouvelles opportunités et collaborations intéressantes. N'hésitez pas à me contacter pour discuter de vos projets.",
      formTitle: 'Envoyez-moi un message',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      subject: 'Sujet',
      message: 'Message',
      placeholderFirstName: 'Votre prénom',
      placeholderLastName: 'Votre nom',
      placeholderEmail: 'votre@email.com',
      placeholderSubject: 'Sujet de votre message',
      placeholderMessage: 'Votre message...',
      send: 'Envoyer le message',
      sending: 'Envoi en cours...',
      success: 'Merci, votre message a bien été envoyé !',
      error: 'Une erreur est survenue. Veuillez réessayer.',
    },
    en: {
      title: 'Contact Me',
      desc: "Interested in my profile? Feel free to contact me to discuss your projects or collaboration opportunities.",
      infoTitle: 'Contact Information',
      infoDesc: "I am always open to new opportunities and interesting collaborations. Feel free to contact me to discuss your projects.",
      formTitle: 'Send me a message',
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      placeholderFirstName: 'Your first name',
      placeholderLastName: 'Your last name',
      placeholderEmail: 'your@email.com',
      placeholderSubject: 'Subject of your message',
      placeholderMessage: 'Your message...',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Thank you, your message has been sent!',
      error: 'An error occurred. Please try again.',
    }
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-accent-light via-cv-muted to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-black mb-4">
            {texts[lang].title}
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mx-auto mb-6 shadow-lg"></div>
          <p className="text-lg text-black/60 max-w-2xl mx-auto">
            {texts[lang].desc}
          </p>
        </motion.div>

        {/* Contact Info + Form Side by Side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Contact Info Card */}
          <div>
            <h3 className="text-2xl font-semibold text-black mb-6">
              {texts[lang].infoTitle}
            </h3>
            <p className="text-black/60 mb-6">
              {texts[lang].infoDesc}
            </p>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl border border-black/10 transition-all space-y-6"
            >
              {contactInfo.map((info) => {
                const content = (
                  <>
                    <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-lg">
                      <info.icon size={28} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-black">{info.title}</h4>
                      <p className="text-black/60">{info.value}</p>
                    </div>
                  </>
                )
                return info.href && info.href !== '#' ? (
                  <a
                    key={info.title}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 group"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={info.title} className="flex items-center space-x-4">
                    {content}
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-2xl border border-black/10"
          >
            <h3 className="text-2xl font-semibold text-black mb-6">
              {texts[lang].formTitle}
            </h3>

            <form
              ref={formRef}
              className="space-y-6"
              method="POST"
              action="https://formspree.io/f/xwpqewek"
              onSubmit={async (e) => {
                e.preventDefault();
                setStatus('sending');
                const form = e.currentTarget;
                const data = new FormData(form);
                try {
                  const res = await fetch(form.action, {
                    method: 'POST',
                    body: data,
                    headers: { Accept: 'application/json' },
                  });
                  if (res.ok) {
                    setStatus('success');
                    formRef.current?.reset();
                  } else {
                    setStatus('error');
                  }
                } catch {
                  setStatus('error');
                }
              }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-black/80 mb-2">
                    {texts[lang].firstName}
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-5 py-3 border border-black/15 rounded-2xl bg-cv-muted text-black placeholder-black/35 focus:ring-2 focus:ring-accent focus:outline-none transition-all shadow-sm"
                    placeholder={texts[lang].placeholderFirstName}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-black/80 mb-2">
                    {texts[lang].lastName}
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-5 py-3 border border-black/15 rounded-2xl bg-cv-muted text-black placeholder-black/35 focus:ring-2 focus:ring-accent focus:outline-none transition-all shadow-sm"
                    placeholder={texts[lang].placeholderLastName}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-black/80 mb-2">
                  {texts[lang].email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-5 py-3 border border-black/15 rounded-2xl bg-cv-muted text-black placeholder-black/35 focus:ring-2 focus:ring-accent focus:outline-none transition-all shadow-sm"
                  placeholder={texts[lang].placeholderEmail}
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-black/80 mb-2">
                  {texts[lang].subject}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-5 py-3 border border-black/15 rounded-2xl bg-cv-muted text-black placeholder-black/35 focus:ring-2 focus:ring-accent focus:outline-none transition-all shadow-sm"
                  placeholder={texts[lang].placeholderSubject}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-black/80 mb-2">
                  {texts[lang].message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-5 py-3 border border-black/15 rounded-2xl bg-cv-muted text-black placeholder-black/35 focus:ring-2 focus:ring-accent focus:outline-none transition-all shadow-sm"
                  placeholder={texts[lang].placeholderMessage}
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 px-8 bg-accent text-white rounded-2xl font-semibold text-lg shadow-lg hover:bg-accent/90 transition-all"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? texts[lang].sending : texts[lang].send}
              </button>
              {status === 'success' && (
                <p className="text-accent font-medium text-center mt-4 border border-accent/25 rounded-xl py-3 px-4 bg-accent-light">{texts[lang].success}</p>
              )}
              {status === 'error' && (
                <p className="text-accent font-medium text-center mt-4 border-2 border-accent rounded-xl py-3 px-4">{texts[lang].error}</p>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

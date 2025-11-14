'use client'

import { useState, FormEvent } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // TODO: Connecter à un service d'email (ex: SendGrid, Resend, ou API route Next.js)
    // Pour l'instant, on simule juste l'envoi
    console.log('Form submitted:', formData)

    // Simuler un délai d'envoi
    await new Promise(resolve => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setSubmitStatus('success')
    
    // Réinitialiser le formulaire
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })

    // Réinitialiser le message de succès après 5 secondes
    setTimeout(() => setSubmitStatus('idle'), 5000)
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-12 text-center">
          Contact
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informations de contact */}
          <div>
            <h2 className="text-3xl font-serif text-gray-900 mb-8">
              Rosset Gaulejac
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Joaillier créateur
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-gold-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">Adresse</p>
                  <p className="text-gray-700">23 Rue Jacob</p>
                  <p className="text-gray-700">75006, Paris</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-gold-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">Téléphone</p>
                  <a href="tel:0142611036" className="text-gray-700 hover:text-gold-600 transition-colors">
                    01 42 61 10 36
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-gold-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">Email</p>
                  <a 
                    href="mailto:rosset-gaulejac@hotmail.fr" 
                    className="text-gray-700 hover:text-gold-600 transition-colors"
                  >
                    rosset-gaulejac@hotmail.fr
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-gold-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">Horaires d'ouverture</p>
                  <p className="text-gray-700">Lundi : 10h30 - 18h00</p>
                  <p className="text-gray-700">Mardi - Samedi : 10h30 - 19h00</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937596!2d2.333106315675123!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2s23%20Rue%20Jacob%2C%2075006%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation de Rosset Gaulejac"
              />
            </div>
          </div>

          {/* Formulaire de contact */}
          <div>
            <h2 className="text-3xl font-serif text-gray-900 mb-8">
              Envoyez-nous un message
            </h2>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                Une erreur s'est produite. Veuillez réessayer ou nous contacter directement par téléphone.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Sujet *
                </label>
                <select
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="rendez-vous">Prendre rendez-vous</option>
                  <option value="sur-mesure">Projet sur-mesure</option>
                  <option value="fiancailles">Bague de fiançailles</option>
                  <option value="reparation">Réparation / Entretien</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-3 bg-gold-600 text-white font-medium rounded-md hover:bg-gold-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}


import Link from 'next/link'
import { Mail, Phone, MapPin, Clock, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact */}
          <div>
            <h3 className="text-xl font-serif mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="mailto:rosset-gaulejac@hotmail.fr"
                className="flex items-center space-x-2 text-gray-300 hover:text-gold-400 transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>rosset-gaulejac@hotmail.fr</span>
              </a>
              <a
                href="tel:0142611036"
                className="flex items-center space-x-2 text-gray-300 hover:text-gold-400 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>01 42 61 10 36</span>
              </a>
            </div>
          </div>

          {/* Adresse */}
          <div>
            <h3 className="text-xl font-serif mb-4">Adresse</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2 text-gray-300">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p>23 Rue Jacob</p>
                  <p>75006, Paris</p>
                </div>
              </div>
            </div>
          </div>

          {/* Horaires */}
          <div>
            <h3 className="text-xl font-serif mb-4">Horaires d'ouverture</h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <div>
                  <p>Lundi : 10h30 - 18h00</p>
                  <p>Mardi - Samedi : 10h30 - 19h00</p>
                </div>
              </div>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-300 hover:text-gold-400 transition-colors mt-4"
              >
                <Instagram className="h-5 w-5" />
                <span>Notre Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Rosset Gaulejac. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}


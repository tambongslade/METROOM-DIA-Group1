import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Company info */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              {/* REPLACE WITH YOUR LOGO: public/images/logo-white.png */}
              <div className="w-10 h-10 border-2 border-white/80 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MM</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Agence de production audiovisuelle impliquée dans la production
              cinématographique, événementielle et la communication.
            </p>
            {/* Social icons placeholder */}
            <div className="flex gap-3 mt-4">
              {['fb', 'tw', 'ig', 'yt', 'in'].map((s) => (
                <div
                  key={s}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-gray-400 hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Help Center */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 tracking-wide">
              Help Center
            </h3>
            <ul className="space-y-2">
              {['FAQ', 'Contact Us', 'Support', 'Terms', 'Refund Policy', 'Careers'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-500 hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 tracking-wide flex items-center gap-2">
              <MapPin size={14} />
              Address
            </h3>
            <div className="text-sm text-gray-500 space-y-1">
              <p>Avenue</p>
              <p>Rue Califfe, Carrefour Nsam</p>
              <p>Yaoundé, Cameroun</p>
            </div>
          </div>

          {/* Phones */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 tracking-wide flex items-center gap-2">
              <Phone size={14} />
              Phones
            </h3>
            <div className="text-sm text-gray-500 space-y-2">
              <p>(+237) 695 188 048</p>
              <p>(+237) 675 914 111</p>
              <div className="flex items-center gap-2 mt-3">
                <Mail size={14} />
                <a
                  href="mailto:info@metromediagroup.com"
                  className="hover:text-white transition-colors"
                >
                  info@metromediagroup.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Metroo Media Group. Tous droits réservés.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="px-4 py-2 text-xs border border-white/20 rounded-full text-gray-400 hover:text-white hover:border-white/40 transition-all"
            >
              Work With Us
            </a>
            <a
              href="#"
              className="px-4 py-2 text-xs border border-white/20 rounded-full text-gray-400 hover:text-white hover:border-white/40 transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

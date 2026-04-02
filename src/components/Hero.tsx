import { motion } from 'framer-motion'
import { MapPin, Phone } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {/* REPLACE WITH YOUR IMAGE: public/images/hero-bg.jpg */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        {/* Decorative silver arcs */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <div className="absolute top-1/4 right-10 w-64 h-64 rounded-full border border-white/20 blur-sm" />
          <div className="absolute top-1/3 right-20 w-48 h-48 rounded-full border border-white/10" />
        </div>
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Silver metallic arc decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none">
        <svg viewBox="0 0 400 800" className="w-full h-full opacity-30">
          <defs>
            <linearGradient id="silver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c0c0c0" />
              <stop offset="50%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#808080" />
            </linearGradient>
          </defs>
          <path d="M 200 0 Q 400 200 300 400 Q 200 600 350 800" stroke="url(#silver)" strokeWidth="2" fill="none" />
          <path d="M 250 0 Q 450 250 350 450 Q 250 650 400 800" stroke="url(#silver)" strokeWidth="1" fill="none" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-none mb-4">
              METRO MEDIA
              <br />
              <span className="text-gray-400 font-light tracking-widest text-3xl sm:text-4xl md:text-5xl">
                GROUP
              </span>
            </h1>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-400 font-light mt-4 mb-2"
          >
            Studio Mpah Dooh
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-base text-gray-500 max-w-xl mt-4 mb-8 leading-relaxed"
          >
            Nous réalisons tous vos supports de communication audiovisuelle.
            Films d'entreprise, publicité, couverture d'événements, motion design,
            mapping 3D et plus encore.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#services"
              className="px-8 py-3 bg-white text-black rounded-full font-medium text-sm hover:bg-gray-200 transition-all duration-300 inline-flex items-center gap-2"
            >
              LEARN MORE
            </a>
          </motion.div>

          {/* Contact info frame */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap gap-6 text-sm text-gray-500"
          >
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-gray-600" />
              <span>Yaoundé, Cameroun</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-gray-600" />
              <span>(+237) 695 188 048</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carousel dots (decorative) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-white" />
        <div className="w-2 h-2 rounded-full bg-white/30" />
        <div className="w-2 h-2 rounded-full bg-white/30" />
      </div>
    </section>
  )
}

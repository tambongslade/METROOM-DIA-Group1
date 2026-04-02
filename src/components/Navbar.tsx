import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavbarProps {
  onBookStudio: () => void
}

export default function Navbar({ onBookStudio }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Solutions', href: '#services' },
    { label: 'Services', href: '#services' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/60 backdrop-blur-xl border-b border-white/10 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            {/* REPLACE WITH YOUR LOGO: public/images/logo-white.png */}
            <div className="w-10 h-10 border-2 border-white/80 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">MM</span>
            </div>
            <span className="hidden sm:block text-white font-semibold tracking-widest text-sm uppercase">
              Metroo Media Group
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-4 py-2 text-sm text-white border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300">
              Log in
            </button>
            <button className="px-4 py-2 text-sm bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-all duration-300">
              Sign Up
            </button>
            <button
              onClick={onBookStudio}
              className="px-4 py-2 text-sm bg-white/10 text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              Book Studio
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-white text-lg font-medium"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 space-y-3 border-t border-white/10">
                <button className="w-full px-4 py-2 text-sm text-white border border-white/20 rounded-full">
                  Log in
                </button>
                <button className="w-full px-4 py-2 text-sm bg-white text-black rounded-full font-medium">
                  Sign Up
                </button>
                <button
                  onClick={() => {
                    onBookStudio()
                    setIsMobileMenuOpen(false)
                  }}
                  className="w-full px-4 py-2 text-sm bg-white/10 text-white border border-white/20 rounded-full font-medium"
                >
                  Book Studio
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import Calendar from 'react-calendar'
import toast from 'react-hot-toast'
import 'react-calendar/dist/Calendar.css'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedService: string
}

type CalendarValue = Date | null

const services = [
  'PRODUCTION STUDIO',
  'FILM & VIDEO',
  'AUDIO ENGINEERING',
  'POST-PRODUCTION',
]

const hours = Array.from({ length: 10 }, (_, i) => {
  const h = i + 9
  return `${h}:00`
})

export default function BookingModal({
  isOpen,
  onClose,
  preselectedService,
}: BookingModalProps) {
  const [service, setService] = useState('')
  const [date, setDate] = useState<CalendarValue>(null)
  const [hour, setHour] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService)
    }
  }, [preselectedService])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const isDateDisabled = ({ date: d }: { date: Date }) => {
    const day = d.getDay()
    // Disable weekends
    if (day === 0 || day === 6) return true
    // Disable 15th and 20th of current month
    const now = new Date()
    if (
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    ) {
      if (d.getDate() === 15 || d.getDate() === 20) return true
    }
    // Disable past dates
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (d < today) return true
    return false
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!service || !date || !hour || !name || !email || !phone) {
      toast.error('Veuillez remplir tous les champs.')
      return
    }
    toast.success(
      `Réservation confirmée ! ${service} le ${date.toLocaleDateString('fr-FR')} à ${hour}. Nous vous contacterons bientôt.`,
      { duration: 5000 }
    )
    // Reset form
    setService('')
    setDate(null)
    setHour('')
    setName('')
    setEmail('')
    setPhone('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-gray-950/90 backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                Réserver un studio
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service select */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Service
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-white/30 transition-colors appearance-none"
                  >
                    <option value="" className="bg-gray-900">
                      Sélectionner un service
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s} className="bg-gray-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Calendar */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Date
                  </label>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                    <Calendar
                      onChange={(value) => setDate(value as Date)}
                      value={date}
                      tileDisabled={isDateDisabled}
                      minDate={new Date()}
                      locale="fr-FR"
                    />
                  </div>
                </div>

                {/* Hour */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Heure
                  </label>
                  <select
                    value={hour}
                    onChange={(e) => setHour(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-white/30 transition-colors appearance-none"
                  >
                    <option value="" className="bg-gray-900">
                      Choisir une heure
                    </option>
                    {hours.map((h) => (
                      <option key={h} value={h} className="bg-gray-900">
                        {h}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name, Email, Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black rounded-full font-semibold text-sm hover:bg-gray-200 transition-all duration-300"
                >
                  Confirmer la réservation
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'

interface ServicesProps {
  onBookService: (service: string) => void
}

const services = [
  {
    title: 'PRODUCTION STUDIO',
    description:
      'Production cinématographique et événementielle. Location de matériels de production audiovisuels.',
    image: '/images/production-studio.jpg', // REPLACE WITH YOUR IMAGE
  },
  {
    title: 'FILM & VIDEO',
    description:
      'Captation multicaméra en direct ou en différé. Publicité, spot, billboard, habillage, packshot.',
    image: '/images/film-video.jpg', // REPLACE WITH YOUR IMAGE
  },
  {
    title: 'AUDIO ENGINEERING',
    description:
      'Podcast studio, sonorisation, ingénierie audio pour concerts, événements et congrès.',
    image: '/images/audio-engineering.jpg', // REPLACE WITH YOUR IMAGE
  },
  {
    title: 'POST-PRODUCTION',
    description:
      'Montage et étalonnage pour films et clips. 3D camera mapping, motion design et effets visuels.',
    image: '/images/post-production.jpg', // REPLACE WITH YOUR IMAGE
  },
]

export default function Services({ onBookService }: ServicesProps) {
  return (
    <section id="services" className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Camera className="mx-auto mb-4 text-gray-500" size={32} />
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Photos
          </h2>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 cursor-pointer"
            >
              {/* Image / placeholder */}
              <div className="relative h-64 md:h-72 overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url(${service.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all duration-500" />

                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-white/5 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <h3 className="text-lg md:text-xl font-bold text-white tracking-wide">
                    {service.title}
                  </h3>
                  <div>
                    <p className="text-sm text-gray-300 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {service.description}
                    </p>
                    <button
                      onClick={() => onBookService(service.title)}
                      className="px-5 py-2 text-sm bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    >
                      Booker ce studio
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-gray-600 mt-12 max-w-2xl mx-auto"
        >
          Nous proposons la création et la production exécutive de tous vos besoins
          en communication audiovisuelle. Films d'entreprise, publicité, couverture
          d'événements, motion design, mapping 3D.
        </motion.p>
      </div>
    </section>
  )
}

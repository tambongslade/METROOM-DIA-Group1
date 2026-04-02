import { motion } from 'framer-motion'
import { TrendingUp, PenTool, Truck, Settings } from 'lucide-react'

const features = [
  {
    icon: TrendingUp,
    title: 'STRATEGY',
    description:
      "Études des besoins audiovisuels, création de marque, marketing visuel. Conception de note d'intention, storyboard et moodboard.",
  },
  {
    icon: PenTool,
    title: 'CREATIVE',
    description:
      'Production cinématographique, montage et étalonnage, motion design, 3D camera mapping. Du concept à la réalisation.',
  },
  {
    icon: Truck,
    title: 'DELIVERY',
    description:
      'Diffusion web, TV, presse et supports mobiles. Captation multicaméra en direct live ou en différé pour DVD, écran géant.',
  },
]

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Settings className="mx-auto mb-4 text-gray-500" size={32} />
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Featured
          </h2>
          <p className="text-sm text-gray-500 mt-4 max-w-2xl mx-auto">
            Nous sommes une agence de production audiovisuelle impliquée dans la production
            cinématographique, la production événementielle et la communication.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500"
            >
              <feature.icon className="mb-6 text-gray-400 group-hover:text-white transition-colors duration-300" size={32} />
              <h3 className="text-lg font-bold text-white mb-3 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

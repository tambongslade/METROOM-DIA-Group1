import { motion } from 'framer-motion'
import { Video } from 'lucide-react'

export default function VideoSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Video className="mx-auto mb-4 text-gray-500" size={32} />
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Video
          </h2>
        </motion.div>

        {/* Video container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl"
        >
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-2xl blur-xl opacity-50" />

          <div className="relative aspect-video">
            {/* REPLACE URL: Change the YouTube embed URL below to your video */}
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Metroo Media Group Showreel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

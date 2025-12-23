"use client"

import { motion } from "framer-motion"

const images = [
  { src: "/tree.jpg", alt: "Christmas Tree 🎄" },
  { src: "/gifts.jpg", alt: "Christmas Gifts 🎁" },
  { src: "/lights.jpg", alt: "Christmas Lights ✨" },
  { src: "/snow.jpg", alt: "Winter Snow ❄️" },
  { src: "/fireplace.jpg", alt: "Cozy Fireplace 🔥" },
  { src: "/treats.jpg", alt: "Christmas Treats 🍪" },
]

export function GallerySection() {
  return (
    <section className="relative z-10 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">
            Christmas Gallery 📸
          </h2>
          <p className="mb-12 text-center text-xl text-gray-300">
            Capturing the beauty of the season
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="aspect-square overflow-hidden rounded-2xl border border-white/20">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="absolute bottom-0 w-full p-4 text-center">
                    <p className="text-lg font-semibold text-white">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

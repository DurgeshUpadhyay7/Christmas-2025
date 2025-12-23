"use client"

import { motion } from "framer-motion"

const images = [
  {
    query: "beautiful christmas tree with colorful lights and ornaments",
    alt: "Christmas Tree",
  },
  {
    query: "wrapped christmas gifts with red and gold ribbons",
    alt: "Christmas Gifts",
  },
  {
    query: "festive christmas lights glowing in the night",
    alt: "Christmas Lights",
  },
  {
    query: "snow covered winter landscape with pine trees",
    alt: "Winter Snow",
  },
  {
    query: "cozy fireplace with christmas stockings",
    alt: "Christmas Fireplace",
  },
  {
    query: "christmas cookies and hot chocolate",
    alt: "Christmas Treats",
  },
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
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">Christmas Gallery 📸</h2>
          <p className="mb-12 text-center text-xl text-gray-300">Capturing the beauty of the season</p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="aspect-square overflow-hidden rounded-xl border-2 border-white/20 bg-gradient-to-br from-red-900/20 to-green-900/20">
                  <img
                    src={`/.jpg?height=400&width=400&query=${encodeURIComponent(image.query)}`}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-center text-lg font-semibold text-white">{image.alt}</p>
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

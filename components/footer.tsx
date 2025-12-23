"use client"

import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-6 flex justify-center gap-4 text-4xl">
            <motion.span
              animate={{
                rotate: [0, -10, 10, 0],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
            >
              ❄️
            </motion.span>
            <motion.span
              animate={{
                rotate: [0, 10, -10, 0],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                delay: 0.2,
              }}
            >
              ⭐
            </motion.span>
            <motion.span
              animate={{
                rotate: [0, -10, 10, 0],
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                delay: 0.4,
              }}
            >
              ❄️
            </motion.span>
          </div>

          <p className="mb-4 text-2xl font-semibold text-white">Merry Christmas & Happy New Year! 🎄✨</p>

          <p className="text-lg text-gray-400">
            Made with <span className="text-red-500">Durgesh ❤️</span> for Christmas
          </p>

          <div className="mt-8 text-sm text-gray-500">
            © {new Date().getFullYear()} Christmas Celebration. All rights reserved.
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

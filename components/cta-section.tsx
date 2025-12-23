"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Gift } from "lucide-react"

export function CTASection() {
  const handleSendWishes = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="relative z-10 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border-2 border-red-500/30 bg-gradient-to-br from-red-950/60 via-green-950/60 to-red-950/60 p-12 text-center shadow-[0_0_60px_rgba(239,68,68,0.3)] backdrop-blur-xl"
        >
          <div className="absolute left-10 top-10 text-6xl opacity-20">🎄</div>
          <div className="absolute bottom-10 right-10 text-6xl opacity-20">🎅</div>

          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
            }}
            className="mb-6 text-7xl"
          >
            🎁
          </motion.div>

          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">Spread the Christmas Joy!</h2>
          <p className="mb-8 text-xl text-gray-300">
            Share your warmest wishes with friends and family this holiday season
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleSendWishes}
              size="lg"
              className="bg-gradient-to-r from-red-600 to-green-600 px-8 py-6 text-xl font-semibold shadow-[0_0_30px_rgba(239,68,68,0.5)] transition-shadow hover:shadow-[0_0_50px_rgba(239,68,68,0.7)]"
            >
              <Gift className="mr-3 h-6 w-6" />
              Send Christmas Wishes
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

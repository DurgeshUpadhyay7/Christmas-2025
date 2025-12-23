"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

const wishes = [
  {
    icon: "🎅",
    title: "Joy & Laughter",
    message: "May your home be filled with joy, laughter, and the warmth of loved ones this Christmas season.",
  },
  {
    icon: "🎄",
    title: "Peace & Hope",
    message: "Wishing you peace, hope, and all the joys the season brings. Merry Christmas!",
  },
  {
    icon: "🎁",
    title: "Love & Kindness",
    message: "May the spirit of Christmas bring you love, kindness, and countless blessings.",
  },
  {
    icon: "⛄",
    title: "Magic & Wonder",
    message: "May the magic of Christmas fill every corner of your heart and home with wonder.",
  },
  {
    icon: "🔔",
    title: "Health & Prosperity",
    message: "Wishing you good health, prosperity, and happiness throughout the coming year.",
  },
  {
    icon: "✨",
    title: "Dreams Come True",
    message: "May all your Christmas wishes and dreams come true. Have a blessed holiday!",
  },
]

export function WishesSection() {
  return (
    <section className="relative z-10 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">Christmas Wishes ⭐</h2>
          <p className="mb-12 text-center text-xl text-gray-300">Spreading love and cheer this holiday season</p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {wishes.map((wish, index) => (
              <motion.div
                key={wish.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  boxShadow: "0 0 40px rgba(239, 68, 68, 0.4)",
                }}
              >
                <Card className="h-full border-2 border-red-500/30 bg-gradient-to-br from-red-950/40 via-green-950/30 to-red-950/40 p-6 backdrop-blur-xl transition-all hover:border-red-500/50">
                  <div className="mb-4 text-6xl">{wish.icon}</div>
                  <h3 className="mb-3 text-2xl font-bold text-white">{wish.title}</h3>
                  <p className="leading-relaxed text-gray-300">{wish.message}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

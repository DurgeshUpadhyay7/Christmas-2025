"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const currentYear = now.getFullYear()
      let christmas = new Date(currentYear, 11, 25) // December 25

      if (now > christmas) {
        christmas = new Date(currentYear + 1, 11, 25)
      }

      const difference = christmas.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { label: "Days", value: timeLeft.days, emoji: "📅" },
    { label: "Hours", value: timeLeft.hours, emoji: "⏰" },
    { label: "Minutes", value: timeLeft.minutes, emoji: "⏱️" },
    { label: "Seconds", value: timeLeft.seconds, emoji: "⚡" },
  ]

  return (
    <section className="relative z-10 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">Christmas Countdown 🎄</h2>
          <p className="mb-12 text-center text-xl text-gray-300">The magic is almost here!</p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="border-2 border-green-500/30 bg-gradient-to-br from-green-950/40 to-red-950/40 p-6 text-center shadow-[0_0_30px_rgba(34,197,94,0.2)] backdrop-blur-xl">
                  <div className="mb-2 text-4xl">{unit.emoji}</div>
                  <div className="mb-2 text-5xl font-bold text-white md:text-6xl">
                    {String(unit.value).padStart(2, "0")}
                  </div>
                  <div className="text-lg font-medium text-gray-300">{unit.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

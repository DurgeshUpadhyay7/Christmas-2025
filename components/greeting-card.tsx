"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Share2, Copy, Check } from "lucide-react"

export function GreetingCard() {
  const [message, setMessage] = useState(
    "May your Christmas sparkle with moments of love, laughter and goodwill. Wishing you a joyous Christmas and a prosperous New Year! 🎄✨",
  )
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="relative z-10 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-12 text-center text-4xl font-bold text-white md:text-5xl">Send Your Christmas Wishes 💌</h2>

          <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
            <Card className="overflow-hidden border-2 border-red-500/30 bg-gradient-to-br from-red-950/40 via-green-950/40 to-red-950/40 p-8 shadow-[0_0_40px_rgba(239,68,68,0.3)] backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-center gap-3 text-5xl">
                <span>🎄</span>
                <span>✨</span>
                <span>🎅</span>
              </div>

              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mb-6 min-h-[150px] resize-none border-white/20 bg-white/5 text-lg text-white placeholder:text-gray-400"
                placeholder="Write your Christmas message..."
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button onClick={handleWhatsApp} className="flex-1 bg-green-600 text-lg hover:bg-green-700" size="lg">
                  <Share2 className="mr-2 h-5 w-5" />
                  Share on WhatsApp
                </Button>
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  className="flex-1 border-white/20 bg-white/5 text-lg text-white hover:bg-white/10"
                  size="lg"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 h-5 w-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-5 w-5" />
                      Copy Message
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { HeroSection } from "@/components/hero-section"
import { GreetingCard } from "@/components/greeting-card"
import { CountdownSection } from "@/components/countdown-section"
import { WishesSection } from "@/components/wishes-section"
import { GallerySection } from "@/components/gallery-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Snowfall } from "@/components/snowfall"

export default function ChristmasPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]">
      <Snowfall />
      <HeroSection />
      <GreetingCard />
      <CountdownSection />
      <WishesSection />
      <GallerySection />
      <CTASection />
      <Footer />
    </div>
  )
}

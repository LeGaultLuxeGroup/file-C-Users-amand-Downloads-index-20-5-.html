"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Listings } from "@/components/listings"
import { Ornament } from "@/components/ornament"
import { BuyerForm } from "@/components/buyer-form"
import { SellerForm } from "@/components/seller-form"
import { Reviews } from "@/components/reviews"
import { Story } from "@/components/story"
import { TVSection } from "@/components/tv-section"
import { CalendlySection } from "@/components/calendly-section"
import { Footer } from "@/components/footer"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export default function Home() {
  useScrollReveal()

  return (
    <>
      <Navigation />
      <Hero />
      <Listings />
      <Ornament />
      <BuyerForm />
      <Ornament background="bg-cream" />
      <SellerForm />
      <Ornament />
      <Reviews />
      <Ornament background="bg-cream" />
      <Story />
      <Ornament />
      <TVSection />
      <Ornament />
      <CalendlySection />
      <Footer />
    </>
  )
}

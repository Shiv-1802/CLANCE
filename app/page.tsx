"use client"

import { useEffect, useRef } from "react"
import Lenis from "@studio-freight/lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import HeroFeaturedSection from "@/components/herofeaturedsection"
import Promo from "@/components/promo"
import Footer from "@/components/footer"

gsap.registerPlugin(ScrollTrigger)

export default function HomePage() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4, // smoother & cinematic
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true, // enable wheel smoothing
      wheelMultiplier: 1, // control scroll speed (default: 1)
      touchMultiplier: 2, // smoother touch scroll on mobile
    })

    lenisRef.current = lenis

    // Sync Lenis with GSAP’s ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(() => {})
    }
  }, [])

  return (
    <main className="bg-[#0d0d0f] text-white overflow-hidden">
      <HeroFeaturedSection />
      <Promo />
      <Footer />
    </main>
  )
}

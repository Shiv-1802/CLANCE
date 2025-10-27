"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Hero from "./hero"
import Featured from "./featured"

export default function HeroFeaturedSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Hero transforms
  const heroX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4])

  // Featured transforms
  const featuredX = useTransform(scrollYProgress, [0, 1], ["25%", "0%"])
  const featuredScale = useTransform(scrollYProgress, [0, 1], [0.95, 1])
  const featuredOpacity = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div
      ref={containerRef}
      className="relative h-[200vh] overflow-hidden"
      style={{
        backgroundImage: "url('/123.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hero Section */}
      <motion.div
  style={{ x: heroX, scale: heroScale, opacity: heroOpacity }}
  className="sticky top-0 h-screen w-full z-20 relative overflow-hidden"
>
  <Hero />

  {/* Gradient blur overlay at bottom edge */}
  <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-b from-transparent via-black/60 to-black/80 blur-2xl pointer-events-none" />
</motion.div>

      {/* Featured Section */}
      <motion.div
        style={{ x: featuredX, scale: featuredScale, opacity: featuredOpacity }}
        className="sticky top-0 h-screen w-full z-10"
      >
        <Featured />
      </motion.div>
    </div>
  )
}

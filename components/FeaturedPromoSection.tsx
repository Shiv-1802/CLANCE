"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Promo from "./promo"

export default function FeaturedPromoSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Watch scroll progress only within this region
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // ClipPath from bottom → top reveal
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "inset(0% 0% 100% 0%)", // fully hidden
      "inset(0% 0% 40% 0%)",  // halfway open
      "inset(0% 0% 0% 0%)",   // fully revealed
    ]
  )

  // Small lift + opacity fade for smoother cloth feel
  const y = useTransform(scrollYProgress, [0.5, 1], ["10vh", "0vh"])
  const opacity = useTransform(scrollYProgress, [0.5, 1], [0, 1])

  return (
    <div
      ref={containerRef}
      className="relative h-[200vh] bg-transparent overflow-visible"
    >
      <motion.div
        style={{
          clipPath,
          y,
          opacity,
        }}
        transition={{ ease: "easeInOut", duration: 1 }}
        className="sticky top-0 h-screen w-full z-[60] bg-[#0d0d0f]"
      >
        <div className="absolute inset-0">
          <Promo />
        </div>
      </motion.div>
    </div>
  )
}

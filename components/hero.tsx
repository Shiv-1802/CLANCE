"use client"

import { useRef, useEffect, useState } from "react"
import { motion } from "framer-motion"
import Header from "./header"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showText, setShowText] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const checkTime = () => {
      if (video.currentTime >= 7.9) {
        video.pause()
        video.removeEventListener("timeupdate", checkTime)
      }
    }

    video.addEventListener("timeupdate", checkTime)
    return () => video.removeEventListener("timeupdate", checkTime)
  }, [])

  return (
    <div
      className="relative h-screen overflow-hidden"
      style={{
        background: "radial-gradient(circle at center, #000000ff 0%, #000000ff 60%, #000000ff 100%)",
      }}
    >
      <Header />

      {/* Background video with blurred/fading edges */}
      <div className="absolute inset-0 hero-video-container">
        <video
          ref={videoRef}
          src="/clance1.mp4"
          autoPlay
          muted
          playsInline
          loop
          className="object-cover w-full h-full hero-video"
          style={{
            filter: "brightness(0.95) contrast(1.05)",
          }}
        />
      </div>

      {/* Gradient + Blur overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0b0b0d] blur-2xl opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_70%,#0b0b0d_100%)] opacity-90" />
      </div>

      {/* Overlay content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-16 bg-gradient-to-t from-[#0d0d0f]/80 via-transparent to-transparent text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={showText ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center space-y-3"
        >
          <button className="px-8 py-3 border-2 border-white bg-transparent text-white text-lg tracking-wide transition-all duration-300 hover:bg-white hover:text-black cursor-pointer rounded-full shadow-lg backdrop-blur-sm">
            WORK WITH US
          </button>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="mt-2"
          >
            <ChevronDown size={32} className="text-white opacity-80" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

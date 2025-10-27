"use client"

import { useRef, useLayoutEffect, useState } from "react" // Import useState
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
// Assuming InfiniteGallery is at this path
import InfiniteGallery from "@/components/InfiniteGallery"

gsap.registerPlugin(ScrollTrigger)

export default function Promo() {
  const container = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const websiteRef = useRef<HTMLDivElement>(null)
  const reportsRef = useRef<HTMLDivElement>(null) // Ref name is unchanged, but content will be

  // 1. Add state to hold scroll progress and velocity
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrollVelocity, setScrollVelocity] = useState(0)

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 2. Your text/pin timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=300%",
          scrub: true,
          pin: true,
          // 3. Update state on every scroll tick
          onUpdate: (self) => {
            setScrollProgress(self.progress)
            // Divide velocity to map it to a smaller range for the shader
            setScrollVelocity(self.getVelocity() / 12000)
          },
        },
      })

      // Animations (Unchanged - GSAP animates *to* the new positions)
      tl.from(headingRef.current, { opacity: 0, y: -50, duration: 1 }, 0)

      tl.fromTo(
        socialRef.current,
        { x: -300, opacity: 0, scale: 0.8, rotationZ: -10 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          rotationZ: 0,
          duration: 1,
          ease: "power3.out",
        },
        "+=0.2"
      )

      tl.fromTo(
        websiteRef.current,
        { y: 200, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
        "+=1"
      )

      tl.fromTo(
        reportsRef.current,
        { x: 300, opacity: 0, scale: 0.8, rotationZ: 10 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          rotationZ: 0,
          duration: 1,
          ease: "power3.out",
        },
        "+=1"
      )
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={container}
      className="relative flex items-start justify-center min-h-screen overflow-hidden bg-black"
    >
      {/* 4. Background Container */}
      <div className="absolute inset-0 z-0 w-full h-full">
        {/* --- ADDED STATIC BACKGROUND IMAGE (BOTTOM LAYER) --- */}
        <img
          src="/123.png" // <-- Your static image
          alt="Dark background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* --- INFINITE GALLERY (TOP LAYER, TRANSPARENT) --- */}
        <InfiniteGallery
          // Pass the new props
          scrollProgress={scrollProgress}
          scrollVelocity={scrollVelocity}
          className="w-full h-full" // This div will sit on top of the img
          images={[
            "/images/1.webp",
            "/images/2.webp",
            "/images/3.webp",
            "/images/4.webp",
            "/images/5.webp",
          ]}
          // Use the settings from your original Promo component
          fadeSettings={{
            fadeIn: { start: 0.1, end: 0.25 },
            fadeOut: { start: 0.7, end: 0.9 },
          }}
          blurSettings={{
            blurIn: { start: 0.0, end: 0.1 },
            blurOut: { start: 0.85, end: 1.0 },
            maxBlur: 6.0,
          }}
        />
      </div>

      {/* --- UPDATED FOREGROUND CONTENT --- */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center h-screen">
        <h3
          ref={headingRef}
          className="uppercase text-white text-5xl md:text-6xl lg:text-7xl font-bold mb-32 mt-10 tracking-widest text-center"
        >
          Our Core Services
        </h3>

        {/* --- SOCIAL MEDIA (UPDATED CONTENT) --- */}
        <div
          ref={socialRef}
          className="absolute right-[70%] top-1/4 w-full max-w-xs md:max-w-sm text-left text-white space-y-2 p-6 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-lg"
        >
          <h4 className="text-xl font-semibold">Social Media Management</h4>
          <ul className="text-gray-200 text-sm md:text-base space-y-1">
            <li>Platforms: LinkedIn, Instagram, Facebook</li>
            <li>Engagement: Consistent posting (3+ / week)</li>
            <li>
              Content: Posts, Reels, Stories, Carousels, Newsletters, Blogs
            </li>
            <li>Services: Content creation, scheduling, profile optimization</li>
          </ul>
        </div>

        {/* --- WEBSITE SERVICES (UPDATED CONTENT) --- */}
        <div
          ref={websiteRef}
          className="absolute left-[55%] top-1/2 w-full max-w-xs md:max-w-sm text-center text-white space-y-2 p-6 backdrop-blur-md bg-white/5 border border-white/20 rounded-2xl shadow-lg transform -translate-x-1/2 -translate-y-1/2"
        >
          <h4 className="text-xl font-semibold">Website Services</h4>
          <ul className="text-gray-200 text-sm md:text-base space-y-1">
            <li>Modern, responsive website design</li>
            <li>Existing site improvement</li>
            <li>UI/UX & Mobile-first focus</li>
          </ul>
        </div>

        {/* --- YOUTUBE MANAGEMENT (UPDATED CONTENT) --- */}
        <div
          ref={reportsRef} // Ref name remains the same for the animation
          className="absolute left-[80%] top-1/2 w-full max-w-xs md:max-w-sm text-right text-white space-y-2 p-6 backdrop-blur-md bg-white/7 border border-white/20 rounded-2xl shadow-lg"
        >
          <h4 className="text-xl font-semibold">YouTube Management</h4>
          <ul className="text-gray-200 text-sm md:text-base space-y-1">
            <li>SEO-optimized video uploads</li>
            <li>Eye-catching thumbnail design</li>
            <li>Channel growth & optimization</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
import Link from "next/link"

export default function Footer() {
  return (
    <footer
      className="relative z-50 bg-[#0d0d0f] text-white overflow-hidden"
      // --- RESTORED ---
      // This style is the target for the "shutter" clip-path
      // animation, likely controlled by GSAP/ScrollTrigger
      // in a parent layout component.
      style={{
        clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Top Links */}
        <div className="flex flex-wrap gap-12 sm:gap-20 mb-12">
          {/* About */}
          <div className="flex flex-col gap-2">
            <h3 className="uppercase text-neutral-400 text-xs sm:text-sm mb-2">
              About
            </h3>
            <Link
              href="/projects"
              className="hover:text-neutral-400 transition-colors text-sm sm:text-base"
            >
              Projects
            </Link>
            <Link
              href="/mission"
              className="hover:text-neutral-400 transition-colors text-sm sm:text-base"
            >
              Our Mission
            </Link>
            <Link
              href="/contact"
              className="hover:text-neutral-400 transition-colors text-sm sm:text-base"
            >
              Contact Us
            </Link>
          </div>

          {/* Education */}
          <div className="flex flex-col gap-2">
            <h3 className="uppercase text-neutral-400 text-xs sm:text-sm mb-2">
              Education
            </h3>
            <Link
              href="/news"
              className="hover:text-neutral-400 transition-colors text-sm sm:text-base"
            >
              News
            </Link>
            <Link
              href="/learn"
              className="hover:text-neutral-400 transition-colors text-sm sm:text-base"
            >
              Learn
            </Link>
            <Link
              href="/publications"
              className="hover:text-neutral-400 transition-colors text-sm sm:text-base"
            >
              Publications
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <h1 className="text-[18vw] sm:text-[16vw] lg:text-[14vw] leading-[0.8] font-bold tracking-tight">
            CLANCE
          </h1>
          {/* Using the improved copyright text */}
          <p className="text-neutral-400 text-sm sm:text-base whitespace-nowrap">
            © {new Date().getFullYear()} CLANCE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
// Add this to the very top of your file
"use client"

import Image from "next/image"
import { motion, Variants } from "framer-motion"
import { ElementType } from "react" 

// Define types for the component props
type AnimatedTextProps = {
  text: string
  el?: ElementType 
  className?: string
}

/**
 * A reusable component to animate text letter by letter.
 * It uses Framer Motion's `whileInView` to trigger the animation on scroll.
 */
const AnimatedText = ({ text, el: Wrapper = "p", className }: AnimatedTextProps) => {
  // Animation variants for the container (staggers the children)
  const sentence: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
        staggerChildren: 0.02, 
      },
    },
  }

  // Animation variants for each letter
  const letter: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  const MotionWrapper = motion(Wrapper)

  return (
    <MotionWrapper
      className={className}
      variants={sentence}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {text.split("").map((char: string, index: number) => (
        <motion.span key={char + "-" + index} variants={letter}>
          {char}
        </motion.span>
      ))}
    </MotionWrapper>
  )
}

// Animation variants for the list and button
const listContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, 
    },
  },
}

const listItemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
  },
}

const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.3 } },
}


export default function Featured() {
  const servicesList = [
    "Social Media Management (Instagram, LinkedIn, Facebook)",
    "Content Creation (posts, reels, ads)",
    "Website Design",
  ]

  return (
    <div className="flex flex-col lg:flex-row min-h-screen px-6 py-12 lg:py-12 lg:gap-12 overflow-x-hidden">
      
      {/* Image container */}
      {/* MODIFIED: Added lg:-translate-x-24 to pull the image LEFT */}
      <div className="flex-1 h-[400px] lg:h-auto mb-8 lg:mb-0 lg:order-2 flex items-center lg:justify-end lg:-translate-x-40">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Image
            src="/images/3d masckot.png"
            alt="Clance Digital Marketing Mascot"
            width={800}
            height={800}
            className="w-full object-contain lg:-translate-y-16"
          />
        </motion.div>
      </div>

      {/* Text content */}
      {/* MODIFIED: Changed lg:-translate-x-12 to lg:translate-x-24 to push the text RIGHT */}
      <div className="flex-1 text-left flex flex-col justify-center lg:order-1 lg:translate-x-24">
        
        {/* === Who We Are === */}
        <AnimatedText
          el="h3"
          text="Who We Are"
          className="uppercase mb-4 text-sm tracking-widest text-neutral-400"
        />

        <AnimatedText
          el="p"
          text="We are a digital marketing company dedicated to helping early-stage & growing brands build a powerful online presence."
          className="text-2xl lg:text-4xl mb-8 leading-snug text-white max-w-xl"
        />

        {/* === What We Deliver === */}
        <AnimatedText
          el="h4"
          text="What We Deliver"
          className="text-xl font-semibold mb-4 text-white"
        />
        
        <AnimatedText
          el="p"
          text="Through Consistent Content & Creative Design, Performance-Driven Ads (Google Ads), and End-to-End Digital Marketing services, including:"
          className="text-lg text-neutral-300 mb-4 max-w-xl"
        />
        
        <motion.ul
          className="text-base text-neutral-300 space-y-3 mb-8 list-disc pl-5 max-w-xl"
          variants={listContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {servicesList.map((service, index) => (
            <motion.li key={index} variants={listItemVariants}>
              {service}
            </motion.li>
          ))}
        </motion.ul>

        {/* === Our Philosophy === */}
        <AnimatedText
          el="h4"
          text="Our Philosophy: Beyond Marketing"
          className="text-xl font-semibold mb-4 text-white"
        />
        
        <AnimatedText
          el="p"
          text="We don't just attract customers; we build trust and long-term engagement. We believe in telling your brand's unique story to connect, convert, and leave a lasting impact."
          className="text-lg text-neutral-300 mb-8 max-w-xl"
        />

        <motion.button 
          className="bg-black text-white border border-black px-6 py-3 text-sm uppercase tracking-wide transition-all duration-300 hover:bg-white hover:text-black cursor-pointer w-fit"
          variants={buttonVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Learn More
        </motion.button>
      </div>
    </div>
  )
}
import React, { ReactNode } from "react"
import { motion } from "framer-motion"
import { Chewy} from "next/font/google"

const pacifico = Chewy  ({
  weight: "400",
  subsets: ["latin"],
});

const DURATION = 0.25
const STAGGER = 0.025

interface FlipLinkProps {
  children: string
  href?: string
  onClick?: () => void
}

const FlipLink: React.FC<FlipLinkProps> = ({ children, href, onClick }) => {
  const Component = href ? motion.a : motion.div

  return (
    <Component
      initial="initial"
      whileHover="hovered"
      {...(href && { href, target: "_blank" })}
      {...(onClick && { onClick })}
      className={`relative block overflow-hidden whitespace-nowrap 
                  text-xl font-semibold uppercase cursor-pointer
                  text-electric-blue light:text-blue-600
                  ${pacifico.className}`}
      style={{ 
        lineHeight: 1.2,
        background: 'transparent !important',
        WebkitBackgroundClip: 'unset',
        backgroundClip: 'unset',
        WebkitTextFillColor: 'unset'
      }}
    >
      <div>
        {children.split("").map((l, i) => (
          <motion.span
            variants={{
              initial: {
                y: 0,
              },
              hovered: {
                y: "-110%",
              },
            }}
            transition={{
              duration: DURATION,
              ease: "easeInOut",
              delay: STAGGER * i,
            }}
            className="inline-block"
            key={i}
          >
            {l === " " ? "\u00A0" : l}
          </motion.span>
        ))}
      </div>
      <div className="absolute inset-0">
        {children.split("").map((l, i) => (
          <motion.span
            variants={{
              initial: {
                y: "100%",
              },
              hovered: {
                y: 0,
              },
            }}
            transition={{
              duration: DURATION,
              ease: "easeInOut",
              delay: STAGGER * i,
            }}
            className="inline-block text-neon-purple light:text-purple-600"
            key={i}
          >
            {l === " " ? "\u00A0" : l}
          </motion.span>
        ))}
      </div>
    </Component>
  )
}

export default FlipLink

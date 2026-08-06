'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Image from 'next/image'

const LOGO_SRC =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bvw%20logo%20png-1jce7kt517XIU42ieBYqpsYj9BWk56.png'

export default function IntroLoader() {
  const reduced = useReducedMotion()
  const [show, setShow] = useState(true)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => setShow(false), reduced ? 600 : 1900)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [reduced])

  const restore = () => {
    document.body.style.overflow = ''
  }

  return (
    <AnimatePresence onExitComplete={restore}>
      {show && (
        <motion.div
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0e1c2f]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* soft brand glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(20,168,75,0.35), transparent 70%)' }}
          />

          {/* Logo */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Image
              src={LOGO_SRC}
              alt="BVW — Vardhman Composites India"
              width={200}
              height={78}
              priority
              className="h-16 w-auto object-contain md:h-20"
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="relative mt-5 text-[10px] uppercase tracking-[0.34em] text-[#c8a84b] md:text-xs"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Save Green · Live Green
          </motion.p>

          {/* Progress line */}
          <div className="relative mt-7 h-px w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full w-full origin-left rounded-full"
              style={{ background: 'linear-gradient(90deg, #14a84b, #1a5dab)' }}
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduced ? 0.4 : 1.5, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

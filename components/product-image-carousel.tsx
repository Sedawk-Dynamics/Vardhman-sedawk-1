'use client'

import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import Image from 'next/image'

/**
 * Renders one or more product images inside a `relative` parent (the parent
 * must set position/aspect/overflow). Multiple images auto-crossfade and get
 * clickable dots. Safe to place inside a <Link> — dot clicks don't navigate.
 */
export default function ProductImageCarousel({
  images,
  alt,
  priority,
  overlay,
}: {
  images: string[]
  alt: string
  priority?: boolean
  overlay?: ReactNode
}) {
  const [idx, setIdx] = useState(0)
  const multi = images.length > 1

  useEffect(() => {
    if (!multi) return
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3200)
    return () => clearInterval(t)
  }, [multi, images.length])

  return (
    <>
      {images.map((src, i) => (
        <Image
          key={src}
          src={encodeURI(src)}
          alt={alt}
          fill
          priority={priority && i === 0}
          className={`object-contain transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      {overlay}
      {multi && (
        <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setIdx(i)
              }}
              aria-label={`Show image ${i + 1} of ${alt}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </>
  )
}

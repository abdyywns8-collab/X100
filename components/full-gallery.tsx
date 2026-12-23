"use client"

import { useCallback, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Maximize2 } from "lucide-react"
import GalleryLightbox from "@/components/gallery-lightbox"
import { useSoundSettings } from "@/components/sound-effects"
import { GALLERY_IMAGES } from "@/lib/gallery-images"

const pad = (value: number) => String(value).padStart(2, "0")

export default function FullGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [direction, setDirection] = useState<1 | -1>(1)
  const reduceMotion = useReducedMotion()
  const { playSound } = useSoundSettings()

  const openLightbox = useCallback((index: number) => {
    setDirection(1)
    setActiveIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    playSound("soft")
    setActiveIndex(null)
  }, [playSound])

  const showNext = useCallback(() => {
    playSound("shutter")
    setDirection(1)
    setActiveIndex((index) => (index === null ? null : (index + 1) % GALLERY_IMAGES.length))
  }, [playSound])

  const showPrevious = useCallback(() => {
    playSound("shutter")
    setDirection(-1)
    setActiveIndex((index) => (index === null ? null : (index - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length))
  }, [playSound])

  return (
    <section
      className="mx-auto w-full max-w-[1600px] px-4 pb-24 pt-24 sm:px-6 md:px-10 md:pt-28"
      aria-labelledby="full-gallery-heading"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 border-b border-border pb-8 md:mb-10"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-foreground/40" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                MOH PRODUCTION / Archive
              </p>
            </div>
            <h1
              id="full-gallery-heading"
              className="text-balance font-old-london text-5xl leading-none text-foreground sm:text-6xl md:text-7xl"
            >
              Full Gallery
            </h1>
          </div>

          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {GALLERY_IMAGES.length} frames across sport, city, portrait, and after hours. Select a frame to open the
              full-screen view.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/80">
              Khalil Mokran · MOH PRODUCTION
            </p>
          </div>
        </div>
      </motion.div>

      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
        {GALLERY_IMAGES.map((image, index) => (
          <motion.button
            key={image.src}
            type="button"
            onClick={() => openLightbox(index)}
            data-sound="shutter"
            aria-haspopup="dialog"
            aria-label={`Open ${image.title}, photograph ${index + 1} of ${GALLERY_IMAGES.length}`}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.6,
              delay: reduceMotion ? 0 : (index % 4) * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileTap={reduceMotion ? undefined : { scale: 0.985 }}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[6px] border border-border/60 bg-muted text-left shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:mb-4"
          >
            <span className="relative block w-full overflow-hidden rounded-[5px]">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="block h-auto w-full select-none object-cover transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] group-hover:brightness-[0.82] group-focus-visible:scale-[1.045] group-focus-visible:brightness-[0.82]"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-2.5 font-mono text-[9px] tabular-nums text-transparent transition-colors duration-500 group-hover:text-foreground/80 group-focus-visible:text-foreground/80"
              >
                {pad(index + 1)}
              </span>

              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 p-2.5 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-3">
                <span className="min-w-0">
                  <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-foreground/60 sm:text-[9px]">
                    {image.category}
                  </span>
                  <span className="mt-0.5 block truncate font-old-london text-[15px] leading-tight text-foreground sm:text-lg">
                    {image.title}
                  </span>
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/25 bg-background/40 text-foreground backdrop-blur-sm">
                  <Maximize2 size={12} aria-hidden="true" />
                </span>
              </span>
            </span>
            <span className="sr-only">{image.title}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <GalleryLightbox
            key="gallery-lightbox"
            images={GALLERY_IMAGES}
            activeIndex={activeIndex}
            direction={direction}
            onClose={closeLightbox}
            onNext={showNext}
            onPrevious={showPrevious}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

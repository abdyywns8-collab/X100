"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { GalleryImage } from "@/lib/gallery-images"

type GalleryLightboxProps = {
  images: GalleryImage[]
  activeIndex: number
  direction: 1 | -1
  onClose: () => void
  onNext: () => void
  onPrevious: () => void
}

const pad = (value: number) => String(value).padStart(2, "0")

export default function GalleryLightbox({
  images,
  activeIndex,
  direction,
  onClose,
  onNext,
  onPrevious,
}: GalleryLightboxProps) {
  const reduceMotion = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const activeImage = images[activeIndex]

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const backgroundRoots = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, footer"),
    )
    document.body.style.overflow = "hidden"
    backgroundRoots.forEach((root) => root.setAttribute("inert", ""))
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowRight") onNext()
      if (event.key === "ArrowLeft") onPrevious()

      if (event.key === "Tab") {
        const dialog = dialogRef.current
        if (!dialog) return
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>("button:not([tabindex='-1']), [href]"),
        ).filter((element) => element.offsetParent !== null)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      backgroundRoots.forEach((root) => root.removeAttribute("inert"))
      previouslyFocused?.focus?.()
    }
  }, [mounted, onClose, onNext, onPrevious])

  useEffect(() => {
    if (!mounted) return
    const neighbours = [(activeIndex + 1) % images.length, (activeIndex - 1 + images.length) % images.length]
    neighbours.forEach((index) => {
      const image = new Image()
      image.src = images[index].src
    })
  }, [activeIndex, images, mounted])

  if (!mounted || !activeImage) return null

  const imageVariants = {
    enter: (moveDirection: 1 | -1) =>
      reduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: moveDirection > 0 ? 44 : -44, scale: 0.985 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (moveDirection: 1 | -1) =>
      reduceMotion
        ? { opacity: 0 }
        : { opacity: 0, x: moveDirection > 0 ? -44 : 44, scale: 0.985 },
  }

  const lightbox = (
    <motion.div
      ref={dialogRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] flex h-[100dvh] w-full flex-col overflow-hidden bg-background/95 text-foreground backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeImage.title} — photograph ${activeIndex + 1} of ${images.length}`}
    >
        <motion.button
          type="button"
          aria-label="Close image preview"
          onClick={onClose}
          data-sound="none"
          tabIndex={-1}
          className="absolute inset-0 cursor-zoom-out bg-background/80"
        />

        <div className="relative z-10 flex items-center justify-between gap-4 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-6">
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground sm:text-[10px]">
              MOH PRODUCTION / Archive
            </p>
            <p className="mt-1 font-mono text-[10px] tabular-nums text-foreground/60">
              {pad(activeIndex + 1)} <span className="text-muted-foreground">/</span> {pad(images.length)}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            data-sound="none"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous photograph"
            className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.figure
              key={activeImage.src}
              custom={direction}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3 sm:gap-5"
            >
              <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  draggable={false}
                  className="max-h-full w-auto max-w-full select-none object-contain shadow-2xl"
                />
              </div>

              <figcaption className="flex w-full max-w-5xl shrink-0 items-end justify-between gap-4 px-1 pb-1 sm:pb-0">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground sm:text-[10px]">
                    {activeImage.category}
                  </p>
                  <h2 className="mt-1 truncate font-old-london text-2xl leading-tight text-foreground sm:text-3xl">
                    {activeImage.title}
                  </h2>
                  <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
                    Khalil Mokran · MOH PRODUCTION
                  </p>
                </div>
                <p className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground sm:text-xs">
                  {pad(activeIndex + 1)} / {pad(images.length)}
                </p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous photograph"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            {activeImage.category}
          </span>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next photograph"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 mt-auto h-[2px] w-full bg-border">
          <motion.div
            className="h-full bg-foreground"
            initial={false}
            animate={{ width: `${((activeIndex + 1) / images.length) * 100}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
    </motion.div>
  )

  return createPortal(lightbox, document.body)
}

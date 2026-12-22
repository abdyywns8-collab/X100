"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { GALLERY_IMAGES } from "@/lib/gallery-images"

export default function FullGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const close = useCallback(() => setActiveIndex(null), [])
  const showNext = useCallback(() => {
    setActiveIndex((index) => index === null ? null : (index + 1) % GALLERY_IMAGES.length)
  }, [])
  const showPrevious = useCallback(() => {
    setActiveIndex((index) => index === null ? null : (index - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") showNext()
      if (event.key === "ArrowLeft") showPrevious()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeIndex, close, showNext, showPrevious])

  const activeImage = activeIndex === null ? null : GALLERY_IMAGES[activeIndex]

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24 md:px-8" aria-labelledby="full-gallery-heading">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-primary-secondary">Selected frames</p>
          <h1 id="full-gallery-heading" className="text-balance text-4xl text-primary md:text-5xl">Full Gallery</h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-primary-secondary">
          Twenty moments in sport, travel, and the everyday. Select a frame to explore it up close.
        </p>
      </div>

      <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {GALLERY_IMAGES.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:mb-4"
              aria-label={`Open ${image.title}, photo ${index + 1} of ${GALLERY_IMAGES.length}`}
            >
              <span className="block w-full overflow-hidden" style={{ aspectRatio: ["4 / 5", "3 / 4", "1 / 1", "4 / 5"][index % 4] }}>
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                />
              </span>
              <span className="sr-only">{image.title}</span>
            </button>
          ))}
      </div>

      {activeImage && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeImage.title} by Khalil Mokran`}
          onClick={(event) => { if (event.target === event.currentTarget) close() }}
        >
          <button type="button" onClick={close} aria-label="Close image preview" className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20">
            <X size={22} />
          </button>
          <button type="button" onClick={showPrevious} aria-label="Previous image" className="absolute left-2 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6">
            <ChevronLeft size={24} />
          </button>
          <div className="flex max-h-full w-full max-w-6xl flex-col items-center justify-center gap-4">
            <img src={activeImage.src} alt={activeImage.alt} className="max-h-[78vh] max-w-full object-contain" />
            <div className="flex w-full max-w-4xl items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <h2 className="truncate text-lg">{activeImage.title}</h2>
                <p className="text-sm text-white/65">Khalil Mokran</p>
              </div>
              <p className="shrink-0 font-mono text-sm text-white/65">{String(activeIndex + 1).padStart(2, "0")} / {String(GALLERY_IMAGES.length).padStart(2, "0")}</p>
            </div>
          </div>
          <button type="button" onClick={showNext} aria-label="Next image" className="absolute right-2 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6">
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </section>
  )
}

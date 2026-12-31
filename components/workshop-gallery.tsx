'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { Modal } from '@/components/modal'

export type GalleryImage = {
  src: string
  alt: string
  caption: string
}

export function WorkshopGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const open = activeIndex !== null

  const close = useCallback(() => setActiveIndex(null), [])
  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current === null ? current : (current - 1 + images.length) % images.length))
  }, [images.length])
  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === null ? current : (current + 1) % images.length))
  }, [images.length])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, showPrevious, showNext])

  const activeImage = activeIndex !== null ? images[activeIndex] : null

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image, index) => (
          <button
            key={image.src + index}
            ref={(node) => {
              triggerRefs.current[index] = node
            }}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open larger view: ${image.caption}`}
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-secondary text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              aria-hidden="true"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <span className="text-sm font-medium leading-snug text-primary-foreground">
                {image.caption}
              </span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background/90 text-primary">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => {
          close()
          if (activeIndex !== null) triggerRefs.current[activeIndex]?.focus()
        }}
        labelledBy="gallery-lightbox-caption"
        className="max-w-4xl overflow-hidden"
      >
        {activeImage && (
          <div>
            <div className="relative aspect-[4/3] w-full bg-secondary">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(min-width: 768px) 60rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p id="gallery-lightbox-caption" className="text-sm font-medium text-foreground">
                  {activeImage.caption}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground" aria-live="polite">
                  Image {(activeIndex ?? 0) + 1} of {images.length}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useHasInteracted } from "@/hooks/use-has-interacted"
import { useAmbientMotion } from "../ambient-motion"

const VIDEO_MEDIA: Record<
  string,
  {
    mp4: string
    webm?: string
    poster: string
    width: number
    height: number
  }
> = {
  "/images/portfolio/bloxcraft.mp4": {
    mp4: "/images/portfolio/bloxcraft.mp4",
    poster: "/images/portfolio/bloxcraft-poster.png",
    width: 640,
    height: 480,
  },
  "/images/portfolio/gpg.nvim.mp4": {
    mp4: "/images/portfolio/gpg.nvim.mp4",
    webm: "/images/portfolio/gpg.nvim.webm",
    poster: "/images/portfolio/gpg.nvim-poster.png",
    width: 1152,
    height: 648,
  },
}

export type ImageSliderSlide = {
  src: string
  alt: string
  caption?: string
  /** Per-slide object-fit. Falls back to the slider-level `fit` prop when omitted. */
  fit?: "cover" | "contain"
}

interface ImageSliderProps {
  images?: string[]
  alt?: string
  slides?: ImageSliderSlide[]
  autoplayInterval?: number
  className?: string
  prioritizeFirstImage?: boolean
  showControls?: boolean
  fit?: "cover" | "contain"
  sizes?: string
  /** When true (default), wait for a user gesture before autoplaying. Detail heroes can set false. */
  requireInteractionForAutoplay?: boolean
  onIndexChange?: (index: number) => void
}

export default function ImageSlider({
  images,
  alt = "",
  slides,
  autoplayInterval = 1000,
  className = "",
  prioritizeFirstImage = false,
  showControls = false,
  fit = "cover",
  sizes = "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, calc(100vw - 6rem)",
  requireInteractionForAutoplay = true,
  onIndexChange,
}: ImageSliderProps) {
  const hasInteracted = useHasInteracted()
  const { paused } = useAmbientMotion()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [isNearViewport, setIsNearViewport] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const autoplayTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const placeholderImage = "/placeholder.svg?height=400&width=600"

  const slideList: ImageSliderSlide[] =
    slides && slides.length > 0
      ? slides.filter((slide) => slide.src && slide.src.trim() !== "")
      : (images ?? [])
          .filter((img) => img && img.trim() !== "")
          .map((src) => ({ src, alt }))

  const resolvedSlides =
    slideList.length > 0 ? slideList : [{ src: placeholderImage, alt: alt || "Portfolio image" }]
  const currentSlide = resolvedSlides[currentIndex] ?? resolvedSlides[0]!
  const currentSource = currentSlide.src
  const videoMedia = VIDEO_MEDIA[currentSource]
  const slideFit = currentSlide.fit ?? fit
  const objectFitClass = slideFit === "contain" ? "object-contain bg-black/20" : "object-cover"

  const resetAutoplay = () => {
    if (autoplayTimeoutRef.current) {
      clearTimeout(autoplayTimeoutRef.current)
      autoplayTimeoutRef.current = null
    }
    setAutoplay(false)
  }

  const goToIndex = (index: number) => {
    resetAutoplay()
    setCurrentIndex(index)
  }

  const goToNext = () => {
    goToIndex((currentIndex + 1) % resolvedSlides.length)
  }

  const goToPrevious = () => {
    goToIndex((currentIndex - 1 + resolvedSlides.length) % resolvedSlides.length)
  }

  useEffect(() => {
    onIndexChange?.(currentIndex)
  }, [currentIndex, onIndexChange])

  useEffect(() => {
    const interactionReady = requireInteractionForAutoplay ? hasInteracted : true
    const canAutoplay =
      autoplay &&
      interactionReady &&
      isNearViewport &&
      !paused &&
      resolvedSlides.length > 1

    if (canAutoplay) {
      autoplayTimeoutRef.current = setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % resolvedSlides.length)
      }, autoplayInterval)
    }

    return () => {
      if (autoplayTimeoutRef.current) {
        clearTimeout(autoplayTimeoutRef.current)
      }
    }
  }, [
    currentIndex,
    autoplay,
    autoplayInterval,
    hasInteracted,
    requireInteractionForAutoplay,
    paused,
    resolvedSlides.length,
    isNearViewport,
  ])

  useEffect(() => {
    const container = containerRef.current
    if (!container || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearViewport(Boolean(entry?.isIntersecting)),
      { rootMargin: "200px" },
    )
    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isNearViewport && !paused) {
      void video.play().catch(() => {
        // Autoplay can still be denied by user-agent policy; the poster remains visible.
      })
    } else {
      video.pause()
    }
  }, [isNearViewport, paused, videoMedia])

  const imageAlt =
    resolvedSlides.length > 1
      ? `${currentSlide.alt || alt} - image ${currentIndex + 1} of ${resolvedSlides.length}`
      : currentSlide.alt || alt

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={paused ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.5 }}
          transition={{ duration: paused ? 0 : 0.1 }}
          className="relative w-full h-full"
        >
          {videoMedia ? (
            <video
              ref={videoRef}
              aria-label={`${currentSlide.alt || alt} animation`}
              autoPlay={isNearViewport && !paused}
              className={`h-full w-full ${objectFitClass}`}
              height={videoMedia.height}
              loop
              muted
              playsInline
              poster={videoMedia.poster}
              preload={isNearViewport && !paused ? "auto" : "metadata"}
              width={videoMedia.width}
            >
              {videoMedia.webm ? <source src={videoMedia.webm} type="video/webm" /> : null}
              <source src={videoMedia.mp4} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={currentSource}
              alt={imageAlt}
              fetchPriority={prioritizeFirstImage && currentIndex === 0 ? "high" : undefined}
              fill
              priority={prioritizeFirstImage && currentIndex === 0}
              sizes={sizes}
              className={objectFitClass}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {resolvedSlides.length > 1 ? (
        <>
          {showControls ? (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-md transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                aria-label="Previous image"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white shadow-md transition-colors hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                aria-label="Next image"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </>
          ) : null}

          <div data-slot="slide-picker" className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 space-x-1">
            {resolvedSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToIndex(index)}
                className={`h-2 w-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
                  index === currentIndex ? "bg-white" : "bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Go to image ${index + 1}`}
                aria-current={index === currentIndex ? "true" : undefined}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}

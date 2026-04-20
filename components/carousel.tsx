"use client"

import { useState, useRef, useEffect, type ReactNode } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CarouselProps {
  children: ReactNode[]
  itemsPerView?: {
    mobile: number
    tablet: number
    desktop: number
  }
  className?: string
  showDots?: boolean
}

export function Carousel({
  children,
  itemsPerView = { mobile: 1, tablet: 2, desktop: 4 },
  className,
  showDots = true,
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visibleItems, setVisibleItems] = useState(itemsPerView.desktop)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateVisibleItems = () => {
      const width = window.innerWidth
      if (width < 640) {
        setVisibleItems(itemsPerView.mobile)
      } else if (width < 1024) {
        setVisibleItems(itemsPerView.tablet)
      } else {
        setVisibleItems(itemsPerView.desktop)
      }
    }

    updateVisibleItems()
    window.addEventListener("resize", updateVisibleItems)
    return () => window.removeEventListener("resize", updateVisibleItems)
  }, [itemsPerView])

  const maxIndex = Math.max(0, children.length - visibleItems)
  const totalDots = Math.ceil(children.length / visibleItems)

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index * visibleItems, maxIndex))
  }

  return (
    <div className={cn("relative", className)}>
      <div className="relative overflow-hidden" ref={containerRef}>
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / visibleItems)}%)`,
          }}
        >
          {children.map((child, index) => (
            <div
              key={index}
              className="shrink-0 px-2"
              style={{ width: `${100 / visibleItems}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      {children.length > visibleItems && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute -left-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full bg-white shadow-md hover:bg-muted"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute -right-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full bg-white shadow-md hover:bg-muted"
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </>
      )}

      {/* Dots */}
      {showDots && totalDots > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: totalDots }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-3 w-3 rounded-full transition-colors",
                Math.floor(currentIndex / visibleItems) === index
                  ? "bg-primary"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
            />
          ))}
        </div>
      )}
    </div>
  )
}

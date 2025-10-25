"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

const images = [
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Live at Club",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Live at Festival",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Live at Warehouse",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Live at After Hours",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Live at Underground",
  },
  {
    src: "/placeholder.svg?height=400&width=600",
    alt: "Live at Rooftop",
  },
]

export function Gallery() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen px-4 py-20 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-12">
          <h2
            className={`text-4xl md:text-5xl font-bold text-center mb-8 text-[#FFD27F] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Gallery
          </h2>
          <Button
            asChild
            variant="outline"
            className="border-[#FFD27F] text-[#FFD27F] hover:bg-[#FFD27F]/10 transition-all duration-300 bg-transparent"
          >
            <a
              href="https://drive.google.com/drive/folders/1sYzszCoMDj37vvHZuM7Ey1INE_ZEZzFH"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver más fotos (Drive)
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative aspect-[4/3] overflow-hidden rounded-lg border border-[#FFD27F]/20 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                <p className="text-[#FFD27F] text-xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-0 group-hover:blur-0">
                  {image.alt}
                </p>
              </div>
              <div className="absolute inset-0 group-hover:backdrop-blur-sm transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

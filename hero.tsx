"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://www.youtube.com/embed/I9_vgzTcUxQ?autoplay=1&mute=1&loop=1&playlist=I9_vgzTcUxQ&controls=0&showinfo=0&rel=0&modestbranding=1"
          className="absolute top-1/2 left-1/2 w-[177.77777778vh] h-[56.25vw] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2"
          allow="autoplay; encrypted-media"
          title="Background Video"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 transition-all duration-1000 ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="relative inline-block">
          {/* Glow effect */}
          <div className="absolute inset-0 blur-3xl bg-[#FFD27F]/20 animate-pulse" />
          <h1 className="relative text-6xl md:text-8xl font-bold tracking-wider mb-6 text-[#F5E0B7]">
            SANTIAGO SPERONI
          </h1>
        </div>
        <p className="text-xl md:text-2xl tracking-[0.3em] mb-12 text-[#FFD27F]/80">HOUSE · ORGANIC · GROOVE</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            className="bg-[#FFD27F] text-[#0A0A0A] hover:bg-[#F5E0B7] transition-all duration-300 px-8 py-6 text-lg font-semibold"
          >
            <a href="https://soundcloud.com/user-945107514" target="_blank" rel="noopener noreferrer">
              🎧 Escuchá el último set
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-[#FFD27F] text-[#FFD27F] hover:bg-[#FFD27F]/10 transition-all duration-300 px-8 py-6 text-lg font-semibold bg-transparent"
          >
            <a href="/PRESS-KIT-ESP.pdf" target="_blank" rel="noopener noreferrer">
              📄 Ver press kit 
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-[#FFD27F]/60" />
      </div>
    </section>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-[#0A0A0A] via-[#1A1410] to-[#0A0A0A]"
    >
      <div
        className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Text Content */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-[#FFD27F] leading-tight text-balance">
            Un viaje sonoro entre el groove y la emoción
          </h2>
          <p className="text-lg text-[#F5E0B7]/80 leading-relaxed text-pretty">
            Santiago Speroni es un DJ argentino con una propuesta que fusiona el house melódico y el groove orgánico,
            creando atmósferas profundas y sets envolventes donde la energía y la emoción se encuentran.
          </p>
          <Button
            asChild
            className="bg-[#FFD27F] text-[#0A0A0A] hover:bg-[#F5E0B7] transition-all duration-300 px-6 py-6 text-base font-semibold mt-4"
          >
            <a href="#contact">Contactar para bookings</a>
          </Button>
        </div>

        {/* Visual Element */}
        <div className="relative">
          <div className="aspect-square rounded-lg overflow-hidden relative">
            <img
              src="/images/design-mode/Captura%20de%20pantalla%202025-10-25%20a%20la%28s%29%2015.52.51.png"
              alt="Santiago Speroni DJing with controller in dark club setting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFD27F]/20 to-transparent" />
          </div>
          {/* Reflection effect */}
          <div className="absolute -bottom-20 left-0 right-0 h-20 bg-gradient-to-b from-[#FFD27F]/10 to-transparent blur-xl" />
        </div>
      </div>
    </section>
  )
}

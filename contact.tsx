"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Instagram, Youtube, Music, FileText } from "lucide-react"

export function Contact() {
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
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen px-4 py-20 bg-gradient-to-t from-[#1A1410] to-[#0A0A0A]"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#FFD27F]">Bookings & Contact</h2>
          <p className="text-lg text-[#F5E0B7]/80">
            Para fechas, prensa o management, completá el formulario o escribinos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div
            className={`transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <form className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Nombre"
                  className="bg-[#0A0A0A] border-[#FFD27F]/30 text-[#F5E0B7] placeholder:text-[#F5E0B7]/40 focus:border-[#FFD27F]"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  className="bg-[#0A0A0A] border-[#FFD27F]/30 text-[#F5E0B7] placeholder:text-[#F5E0B7]/40 focus:border-[#FFD27F]"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Mensaje"
                  rows={6}
                  className="bg-[#0A0A0A] border-[#FFD27F]/30 text-[#F5E0B7] placeholder:text-[#F5E0B7]/40 focus:border-[#FFD27F] resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-[#FFD27F] text-[#0A0A0A] hover:bg-[#F5E0B7] transition-all duration-300 py-6 text-lg font-semibold"
              >
                Enviar mensaje
              </Button>
            </form>
          </div>

          {/* Social Links */}
          <div
            className={`flex flex-col justify-center space-y-4 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <Button
              asChild
              variant="outline"
              className="border-[#FFD27F]/30 text-[#F5E0B7] hover:bg-[#FFD27F]/10 hover:border-[#FFD27F] transition-all duration-300 py-6 justify-start text-lg group bg-transparent"
            >
              <a
                href="https://www.instagram.com/santiagosperoni__"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <Instagram className="w-6 h-6 group-hover:text-[#FFD27F] transition-colors" />
                Instagram
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-[#FFD27F]/30 text-[#F5E0B7] hover:bg-[#FFD27F]/10 hover:border-[#FFD27F] transition-all duration-300 py-6 justify-start text-lg group bg-transparent"
            >
              <a
                href="https://www.youtube.com/watch?v=I9_vgzTcUxQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <Youtube className="w-6 h-6 group-hover:text-[#FFD27F] transition-colors" />
                YouTube
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-[#FFD27F]/30 text-[#F5E0B7] hover:bg-[#FFD27F]/10 hover:border-[#FFD27F] transition-all duration-300 py-6 justify-start text-lg group bg-transparent"
            >
              <a
                href="https://soundcloud.com/user-945107514"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <Music className="w-6 h-6 group-hover:text-[#FFD27F] transition-colors" />
                SoundCloud
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-[#FFD27F]/30 text-[#F5E0B7] hover:bg-[#FFD27F]/10 hover:border-[#FFD27F] transition-all duration-300 py-6 justify-start text-lg group bg-transparent"
            >
              <a
                href="https://open.spotify.com/playlist/6JVhNPhK9KjNijAaH8ArN4"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <Music className="w-6 h-6 group-hover:text-[#FFD27F] transition-colors" />
                Spotify
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="border-[#FFD27F]/30 text-[#F5E0B7] hover:bg-[#FFD27F]/10 hover:border-[#FFD27F] transition-all duration-300 py-6 justify-start text-lg group bg-transparent"
            >
              <a
                href="/PRESS-KIT-ESP.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <FileText className="w-6 h-6 group-hover:text-[#FFD27F] transition-colors" />
                Press Kit (PDF)
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

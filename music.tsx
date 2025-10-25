"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

export function Music() {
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
        <h2
          className={`text-4xl md:text-5xl font-bold text-center mb-16 text-[#FFD27F] transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Music & Sets
        </h2>

        <div className="space-y-12">
          {/* YouTube Embed */}
          <Card
            className={`bg-[#0A0A0A] border-[#FFD27F]/30 overflow-hidden transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#FFD27F]">🎥 Warm Up House Set</h3>
              <div className="aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/I9_vgzTcUxQ"
                  className="w-full h-full rounded-lg"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Warm Up House Set"
                />
              </div>
            </div>
          </Card>

          {/* SoundCloud Embed */}
          <Card
            className={`bg-[#0A0A0A] border-[#FFD27F]/30 overflow-hidden transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#FFD27F]">🔊 SoundCloud Profile</h3>
              <iframe
                width="100%"
                height="450"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/user-945107514&color=%23ffd27f&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
                title="SoundCloud Player"
                className="rounded-lg"
              />
            </div>
          </Card>

          {/* Spotify Embed */}
          <Card
            className={`bg-[#0A0A0A] border-[#FFD27F]/30 overflow-hidden transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#FFD27F]">🎵 Spotify Playlist</h3>
              <iframe
                src="https://open.spotify.com/embed/playlist/6JVhNPhK9KjNijAaH8ArN4?utm_source=generator&theme=0"
                width="100%"
                height="450"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify Playlist"
                className="rounded-lg"
              />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

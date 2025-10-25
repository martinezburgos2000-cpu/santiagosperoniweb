"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { LoadingScreen } from "@/components/loading-screen"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Music } from "@/components/music"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <main className="bg-[#0A0A0A] text-[#F5E0B7]">
          <Hero />
          <About />
          <Music />
          <Gallery />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  )
}

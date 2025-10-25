"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const audioContextRef = useRef<AudioContext | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext
        const audioContext = new AudioContext()
        audioContextRef.current = audioContext

        // Create gain node for volume control
        const gainNode = audioContext.createGain()
        gainNode.gain.value = 0.15 // Low volume (15%)
        gainNode.connect(audioContext.destination)
        gainNodeRef.current = gainNode

        // Function to play bass kick sound
        const playKick = () => {
          if (!audioContext || !gainNode) return

          // Create oscillator for bass kick
          const oscillator = audioContext.createOscillator()
          const kickGain = audioContext.createGain()

          oscillator.type = "sine"
          oscillator.frequency.setValueAtTime(150, audioContext.currentTime)
          oscillator.frequency.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

          kickGain.gain.setValueAtTime(1, audioContext.currentTime)
          kickGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

          oscillator.connect(kickGain)
          kickGain.connect(gainNode)

          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.5)
        }

        // Play kick at 120 BPM (500ms interval)
        const kickInterval = setInterval(playKick, 500)
        intervalRef.current = kickInterval

        // Play first kick immediately
        playKick()
      } catch (error) {
        console.log("[v0] Audio context not supported:", error)
      }
    }

    // Simulate loading progress
    const duration = 4000 // 4 seconds total
    const interval = 50 // Update every 50ms
    const increment = (100 / duration) * interval

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment
        if (next >= 100) {
          clearInterval(timer)

          if (gainNodeRef.current) {
            gainNodeRef.current.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current!.currentTime + 1)
          }

          // Trigger completion after a brief pause at 100%
          setTimeout(() => {
            onComplete()
          }, 800)
          return 100
        }
        return next
      })
    }, interval)

    return () => {
      clearInterval(timer)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [onComplete])

  // Calculate pulse intensity based on progress
  const pulseIntensity = Math.min(progress / 100, 1)

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A] overflow-hidden"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FFD27F]/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Circular waves expanding from center */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-[#FFD27F]/20"
            initial={{ width: 0, height: 0, opacity: 0 }}
            animate={{
              width: ["0px", "800px"],
              height: ["0px", "800px"],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 1,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Pulsating glow behind counter */}
        <motion.div
          className="absolute inset-0 blur-3xl"
          animate={{
            opacity: [0.3, 0.6 * pulseIntensity, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            background: `radial-gradient(circle, rgba(255, 210, 127, ${pulseIntensity * 0.4}) 0%, transparent 70%)`,
          }}
        />

        {/* Progress counter */}
        <motion.div
          className="relative"
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <div className="text-8xl md:text-9xl font-bold tracking-tight">
            <span className="bg-gradient-to-b from-[#FFD27F] to-[#F5E0B7] bg-clip-text text-transparent">
              {Math.round(progress)}
            </span>
            <span className="text-[#FFD27F]/60">%</span>
          </div>

          {/* Glow effect on numbers */}
          <motion.div
            className="absolute inset-0 blur-xl"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <div className="text-8xl md:text-9xl font-bold tracking-tight text-[#FFD27F]">{Math.round(progress)}%</div>
          </motion.div>
        </motion.div>

        {/* Artist name with pulsing glow */}
        <motion.div
          className="relative mt-4"
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <h1 className="text-2xl md:text-3xl font-light tracking-[0.3em] text-[#F5E0B7]">SANTIAGO SPERONI</h1>

          {/* Text glow */}
          <motion.div
            className="absolute inset-0 blur-md"
            animate={{
              opacity: [0.2, 0.5 * pulseIntensity, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <h1 className="text-2xl md:text-3xl font-light tracking-[0.3em] text-[#FFD27F]">SANTIAGO SPERONI</h1>
          </motion.div>
        </motion.div>

        {/* Frequency bars visualization */}
        <div className="flex gap-1 mt-8">
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 bg-gradient-to-t from-[#FFD27F] to-[#F5E0B7]"
              animate={{
                height: [
                  `${20 + Math.random() * 20}px`,
                  `${40 + Math.random() * 40}px`,
                  `${20 + Math.random() * 20}px`,
                ],
              }}
              transition={{
                duration: 0.8 + Math.random() * 0.4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[#0A0A0A]" />
    </motion.div>
  )
}

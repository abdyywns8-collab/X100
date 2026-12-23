"use client"

import { motion } from "framer-motion"
import { Volume2, VolumeX } from "lucide-react"
import { useSoundSettings } from "./sound-effects"

type SoundToggleProps = {
  className?: string
}

export function SoundToggle({ className = "" }: SoundToggleProps) {
  const { soundEnabled, toggleSound } = useSoundSettings()

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={toggleSound}
      data-sound="none"
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? "Mute camera sound effects" : "Unmute camera sound effects"}
      title={soundEnabled ? "Sound on" : "Sound off"}
      className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      {soundEnabled ? (
        <Volume2 size={18} aria-hidden="true" />
      ) : (
        <VolumeX size={18} className="opacity-70" aria-hidden="true" />
      )}
      <span
        aria-hidden="true"
        className={`absolute right-2 top-2 h-1.5 w-1.5 rounded-full transition-colors ${
          soundEnabled ? "bg-foreground" : "bg-muted-foreground/50"
        }`}
      />
    </motion.button>
  )
}

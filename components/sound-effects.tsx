"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

type SoundKind = "shutter" | "nav" | "soft" | "switch"

type SoundContextValue = {
  soundEnabled: boolean
  toggleSound: () => void
  playSound: (kind?: SoundKind) => void
}

const SHUTTER_URL = "/Fuji Camera Shutter Sound.mp3"
const MASTER_VOLUME = 0.7

const SoundContext = createContext<SoundContextValue | null>(null)

function resolveSoundKind(value: string | undefined): SoundKind {
  if (value === "shutter" || value === "nav" || value === "soft" || value === "switch") return value
  return "soft"
}

export default function SoundEffects({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true)

  const enabledRef = useRef(true)
  const contextRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const noiseRef = useRef<AudioBuffer | null>(null)
  const shutterBufferRef = useRef<AudioBuffer | null>(null)
  const shutterLoadRef = useRef<Promise<AudioBuffer | null> | null>(null)
  const lastPlayedRef = useRef(0)

  const getEngine = useCallback(() => {
    if (typeof window === "undefined") return null

    if (!contextRef.current) {
      const AudioContextClass =
        window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioContextClass) return null

      const context = new AudioContextClass()
      const master = context.createGain()
      master.gain.value = enabledRef.current ? MASTER_VOLUME : 0
      master.connect(context.destination)

      contextRef.current = context
      masterRef.current = master
    }

    return { context: contextRef.current, master: masterRef.current! }
  }, [])

  const loadShutterBuffer = useCallback((context: AudioContext) => {
    if (shutterBufferRef.current) return Promise.resolve(shutterBufferRef.current)
    if (shutterLoadRef.current) return shutterLoadRef.current

    shutterLoadRef.current = fetch(SHUTTER_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Shutter sound unavailable")
        return response.arrayBuffer()
      })
      .then((data) => context.decodeAudioData(data))
      .then((buffer) => {
        shutterBufferRef.current = buffer
        return buffer
      })
      .catch(() => null)

    return shutterLoadRef.current
  }, [])

  const getNoiseBuffer = useCallback((context: AudioContext) => {
    if (noiseRef.current) return noiseRef.current

    const length = Math.floor(context.sampleRate * 0.25)
    const buffer = context.createBuffer(1, length, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let index = 0; index < length; index += 1) {
      data[index] = Math.random() * 2 - 1
    }
    noiseRef.current = buffer
    return buffer
  }, [])

  const warmUp = useCallback(() => {
    const engine = getEngine()
    if (!engine) return
    if (engine.context.state === "suspended") {
      void engine.context.resume().catch(() => {})
    }
    void loadShutterBuffer(engine.context)
  }, [getEngine, loadShutterBuffer])

  const playSynthClick = useCallback(
    (context: AudioContext, master: GainNode, kind: SoundKind) => {
      if (kind === "switch") {
        const start = context.currentTime
        const thump = context.createOscillator()
        const thumpGain = context.createGain()
        thump.type = "triangle"
        thump.frequency.setValueAtTime(260, start)
        thump.frequency.exponentialRampToValueAtTime(90, start + 0.06)
        thumpGain.gain.setValueAtTime(0.0001, start)
        thumpGain.gain.exponentialRampToValueAtTime(0.32, start + 0.004)
        thumpGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.08)
        thump.connect(thumpGain)
        thumpGain.connect(master)
        thump.start(start)
        thump.stop(start + 0.1)

        const tick = context.createBufferSource()
        tick.buffer = getNoiseBuffer(context)
        const tickFilter = context.createBiquadFilter()
        tickFilter.type = "bandpass"
        tickFilter.frequency.value = 3800
        tickFilter.Q.value = 2.5
        const tickGain = context.createGain()
        tickGain.gain.setValueAtTime(0.0001, start)
        tickGain.gain.exponentialRampToValueAtTime(0.18, start + 0.003)
        tickGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.03)
        tick.connect(tickFilter)
        tickFilter.connect(tickGain)
        tickGain.connect(master)
        tick.start(start)
        tick.stop(start + 0.05)
        return
      }

      const noise = context.createBufferSource()
      noise.buffer = getNoiseBuffer(context)

      const filter = context.createBiquadFilter()
      filter.type = "bandpass"
      filter.frequency.value = kind === "shutter" ? 1900 : 2700
      filter.Q.value = kind === "shutter" ? 0.8 : 1.2

      const gain = context.createGain()
      const now = context.currentTime
      const duration = kind === "shutter" ? 0.11 : 0.045
      const peak = kind === "shutter" ? 0.45 : 0.22

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.004)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

      noise.connect(filter)
      filter.connect(gain)
      gain.connect(master)
      noise.start(now)
      noise.stop(now + duration + 0.02)

      if (kind === "shutter") {
        const second = context.createBufferSource()
        second.buffer = noise.buffer
        const secondFilter = context.createBiquadFilter()
        secondFilter.type = "bandpass"
        secondFilter.frequency.value = 1200
        secondFilter.Q.value = 1
        const secondGain = context.createGain()
        secondGain.gain.setValueAtTime(0.0001, now + 0.07)
        secondGain.gain.exponentialRampToValueAtTime(0.3, now + 0.074)
        secondGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16)
        second.connect(secondFilter)
        secondFilter.connect(secondGain)
        secondGain.connect(master)
        second.start(now + 0.07)
        second.stop(now + 0.18)
      }
    },
    [getNoiseBuffer],
  )

  const playSound = useCallback(
    (kind: SoundKind = "shutter") => {
      if (!enabledRef.current || typeof window === "undefined") return

      const nowMs = performance.now()
      if (nowMs - lastPlayedRef.current < 40) return
      lastPlayedRef.current = nowMs

      const engine = getEngine()
      if (!engine) return
      const { context, master } = engine

      const emit = () => {
        if (!enabledRef.current) return

        if (kind === "shutter" && shutterBufferRef.current) {
          const source = context.createBufferSource()
          source.buffer = shutterBufferRef.current
          source.playbackRate.value = 0.98 + Math.random() * 0.04
          const gain = context.createGain()
          gain.gain.value = 0.95
          source.connect(gain)
          gain.connect(master)
          source.start()
          return
        }

        if (kind === "shutter") {
          void loadShutterBuffer(context)
        }

        playSynthClick(context, master, kind)
      }

      if (context.state === "suspended") {
        void context
          .resume()
          .then(emit)
          .catch(() => {})
      } else {
        emit()
      }
    },
    [getEngine, loadShutterBuffer, playSynthClick],
  )

  const toggleSound = useCallback(() => {
    const next = !enabledRef.current
    enabledRef.current = next
    setSoundEnabled(next)

    const engine = getEngine()
    if (!engine) return
    const { context, master } = engine

    if (next) {
      if (context.state === "suspended") {
        void context.resume().catch(() => {})
      }
      master.gain.cancelScheduledValues(context.currentTime)
      master.gain.setTargetAtTime(MASTER_VOLUME, context.currentTime, 0.02)
      void loadShutterBuffer(context)
      window.setTimeout(() => {
        if (enabledRef.current) playSound("soft")
      }, 60)
    } else {
      master.gain.cancelScheduledValues(context.currentTime)
      master.gain.setTargetAtTime(0, context.currentTime, 0.015)
    }
  }, [getEngine, loadShutterBuffer, playSound])

  useEffect(() => {
    const handleFirstGesture = () => warmUp()
    window.addEventListener("pointerdown", handleFirstGesture, { once: true, passive: true })
    return () => window.removeEventListener("pointerdown", handleFirstGesture)
  }, [warmUp])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const tagged = target.closest<HTMLElement>("[data-sound]")
      if (tagged) {
        const kind = tagged.dataset.sound
        if (kind === "none") return
        playSound(resolveSoundKind(kind))
        return
      }

      const anchor = target.closest("a")
      if (anchor && !anchor.hasAttribute("download") && anchor.target !== "_blank") {
        playSound("nav")
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [playSound])

  useEffect(() => {
    return () => {
      const context = contextRef.current
      contextRef.current = null
      masterRef.current = null
      if (context && context.state !== "closed") {
        void context.close().catch(() => {})
      }
    }
  }, [])

  const value = useMemo<SoundContextValue>(
    () => ({ soundEnabled, toggleSound, playSound }),
    [playSound, soundEnabled, toggleSound],
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

export function useSoundSettings() {
  const context = useContext(SoundContext)
  if (!context) {
    throw new Error("useSoundSettings must be used inside SoundEffects")
  }
  return context
}

export function useShutterSound() {
  const context = useContext(SoundContext)

  return useMemo(
    () => ({
      playShutterSound: () => context?.playSound("shutter"),
      playNavSound: () => context?.playSound("nav"),
      playSoftSound: () => context?.playSound("soft"),
    }),
    [context],
  )
}

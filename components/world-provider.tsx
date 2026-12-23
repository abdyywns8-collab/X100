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
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useSoundSettings } from "./sound-effects"

export type World = "production" | "dfir"

type WorldContextValue = {
  world: World
  isSwitching: boolean
  setWorld: (next: World) => void
  toggleWorld: () => void
}

const WorldContext = createContext<WorldContextValue | null>(null)

const TRANSITION_MS = 500
const SWAP_MS = 250

export function WorldProvider({ children }: { children: ReactNode }) {
  const [world, setWorldState] = useState<World>("production")
  const [isSwitching, setIsSwitching] = useState(false)
  const [target, setTarget] = useState<World>("dfir")
  const reduceMotion = useReducedMotion()
  const pathname = usePathname()
  const { playSound } = useSoundSettings()
  const timers = useRef<number[]>([])
  const busyRef = useRef(false)
  const worldRef = useRef<World>("production")
  const pathnameRef = useRef(pathname)

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  useEffect(() => {
    document.documentElement.dataset.world = world
  }, [world])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((id) => window.clearTimeout(id))
  }, [])

  const commit = useCallback((next: World) => {
    worldRef.current = next
    setWorldState(next)
    if (pathnameRef.current === "/") window.scrollTo({ top: 0, behavior: "auto" })
  }, [])

  const setWorld = useCallback(
    (next: World) => {
      if (busyRef.current || next === worldRef.current) return

      playSound("switch")

      if (reduceMotion) {
        commit(next)
        return
      }

      busyRef.current = true
      setTarget(next)
      setIsSwitching(true)

      timers.current.push(window.setTimeout(() => commit(next), SWAP_MS))
      timers.current.push(
        window.setTimeout(() => {
          setIsSwitching(false)
          busyRef.current = false
        }, TRANSITION_MS),
      )
    },
    [commit, playSound, reduceMotion],
  )

  const toggleWorld = useCallback(() => {
    setWorld(worldRef.current === "production" ? "dfir" : "production")
  }, [setWorld])

  const value = useMemo<WorldContextValue>(
    () => ({ world, isSwitching, setWorld, toggleWorld }),
    [isSwitching, setWorld, toggleWorld, world],
  )

  return (
    <WorldContext.Provider value={value}>
      {children}
      <WorldTransition active={isSwitching} target={target} />
    </WorldContext.Provider>
  )
}

function WorldTransition({ active, target }: { active: boolean; target: World }) {
  const toCyber = target === "dfir"

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={target}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[200] overflow-hidden bg-background/70"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{
            opacity: [0, 1, 1, 0],
            backdropFilter: ["blur(0px)", "blur(10px)", "blur(10px)", "blur(0px)"],
          }}
          transition={{ duration: TRANSITION_MS / 1000, times: [0, 0.4, 0.6, 1], ease: "easeInOut" }}
        >
          {toCyber ? (
            <>
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, hsl(var(--world-accent) / 0.16) 0 1px, transparent 1px 4px)",
                }}
              />
              <motion.div
                className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-world/25 to-transparent"
                initial={{ y: "-100%" }}
                animate={{ y: "100vh" }}
                transition={{ duration: TRANSITION_MS / 1000, ease: "linear" }}
              />
            </>
          ) : (
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, transparent 0%, transparent 35%, hsl(var(--foreground) / 0.18) 100%)",
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function useWorld() {
  const context = useContext(WorldContext)
  if (!context) throw new Error("useWorld must be used inside WorldProvider")
  return context
}

export function WorldOnly({ world, children }: { world: World; children: ReactNode }) {
  const current = useWorld().world
  return current === world ? <>{children}</> : null
}

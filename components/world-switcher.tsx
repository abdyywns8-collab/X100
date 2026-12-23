"use client"

import { Aperture, TerminalSquare } from "lucide-react"
import { useWorld } from "./world-provider"

type WorldSwitcherProps = {
  variant?: "header" | "menu"
  className?: string
}

export function WorldSwitcher({ variant = "header", className = "" }: WorldSwitcherProps) {
  const { world, toggleWorld } = useWorld()
  const isDfir = world === "dfir"
  const isMenu = variant === "menu"

  const sizing = isMenu
    ? "w-[280px] max-w-full"
    : "w-[64px] sm:w-[76px] lg:w-[148px] xl:w-[300px]"

  const labelClasses = isMenu ? "inline" : "hidden lg:inline"

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDfir}
      aria-label={`Switch world: currently ${isDfir ? "DFIR Lab" : "MOH Production"}. Activate to switch.`}
      title={isDfir ? "Switch to MOH PRODUCTION" : "Switch to DFIR LAB"}
      onClick={toggleWorld}
      data-sound="none"
      className={`relative flex h-10 flex-shrink-0 items-center rounded-full border p-1 font-mono text-[10px] uppercase leading-none tracking-[0.1em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        isDfir
          ? "border-world/40 bg-world/10 text-foreground"
          : "border-transparent bg-secondary text-secondary-foreground"
      } ${sizing} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full shadow-sm transition-all duration-300 ease-out ${
          isDfir ? "translate-x-full bg-world/20 ring-1 ring-world/50" : "translate-x-0 bg-background"
        }`}
      />

      <span
        className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 transition-colors duration-300 ${
          isDfir ? "text-muted-foreground" : "text-foreground"
        }`}
      >
        <Aperture size={15} aria-hidden="true" className="flex-shrink-0" />
        <span className={`${labelClasses} whitespace-nowrap`}>
          <span className="xl:hidden">{isMenu ? "MOH PRODUCTION" : "MOH"}</span>
          <span className="hidden xl:inline">MOH PRODUCTION</span>
        </span>
      </span>

      <span
        className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 transition-colors duration-300 ${
          isDfir ? "text-world" : "text-muted-foreground"
        }`}
      >
        <TerminalSquare size={15} aria-hidden="true" className="flex-shrink-0" />
        <span className={`${labelClasses} whitespace-nowrap`}>
          <span className="xl:hidden">{isMenu ? "DFIR LAB" : "DFIR"}</span>
          <span className="hidden xl:inline">DFIR LAB</span>
        </span>
      </span>
    </button>
  )
}

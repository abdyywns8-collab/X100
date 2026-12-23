import Image from "next/image"
import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  priority?: boolean
  sizes?: string
}

// Theme switching is CSS-driven via the `.dark` class (next-themes, attribute="class"),
// so the correct logo renders immediately with no hydration flash.
export default function Logo({ className, priority = false, sizes = "(min-width: 1024px) 320px, 240px" }: LogoProps) {
  return (
    <span className={cn("relative inline-flex max-w-full items-center h-8", className)}>
      <Image
        src="/logo/moh-production-logo-black.png"
        alt="MOH PRODUCTION — Khalil Mokran"
        width={2054}
        height={234}
        priority={priority}
        sizes={sizes}
        className="h-full w-auto max-w-full select-none [.dark_&]:hidden"
        draggable={false}
      />
      <Image
        src="/logo/moh-production-logo-white.png"
        alt="MOH PRODUCTION — Khalil Mokran"
        width={2049}
        height={242}
        priority={priority}
        sizes={sizes}
        className="hidden h-full w-auto max-w-full select-none [.dark_&]:block"
        draggable={false}
      />
    </span>
  )
}

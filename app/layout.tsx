import type { Metadata, Viewport } from "next"
import { Fira_Sans, Inter, Noto_Sans_Arabic } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SoundEffects from "@/components/sound-effects"
import SafariThemeColor from "@/components/safari-theme-color"
import { WorldProvider } from "@/components/world-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
})

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fira-sans",
})

export const metadata: Metadata = {
  title: {
    default: "Khalil Mokran — MOH PRODUCTION",
    template: "%s | MOH PRODUCTION",
  },
  description:
    "Khalil Mokran is an independent photojournalist and filmmaker, and an advanced DFIR and malware analyst. Documentary photography, film, and digital forensics by MOH PRODUCTION.",
  keywords: [
    "Khalil Mokran",
    "MOH PRODUCTION",
    "photojournalist",
    "filmmaker",
    "documentary photography",
    "DFIR",
    "malware analyst",
    "digital forensics",
  ],
  authors: [{ name: "Khalil Mokran" }],
  creator: "Khalil Mokran",
  openGraph: {
    title: "Khalil Mokran — MOH PRODUCTION",
    description:
      "Independent photojournalist and filmmaker, and advanced DFIR and malware analyst. Visual stories and digital evidence, told with precision.",
    type: "website",
    siteName: "MOH PRODUCTION",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khalil Mokran — MOH PRODUCTION",
    description:
      "Independent photojournalist and filmmaker, and advanced DFIR and malware analyst.",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${arabic.variable} ${firaSans.variable} bg-background`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SoundEffects>
            <WorldProvider>
              <SafariThemeColor />
              <Header />
              <main>{children}</main>
              <Footer />
            </WorldProvider>
          </SoundEffects>
        </ThemeProvider>
      </body>
    </html>
  )
}

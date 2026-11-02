import type { Metadata } from "next"
import { Geist_Mono, Inter, Space_Grotesk } from "next/font/google"
import { GeistSans } from "geist/font/sans"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Navbar } from "@/components/navbar"
import { CatCursor } from "@/components/cat-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ToastProvider } from "@/components/toast-provider"
import { CommandMenu } from "@/components/command-menu"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://raj-portfolio.vercel.app"),
  title: "Raj Shah - Portfolio",
  description:
    "Software engineer building backend systems and interfaces that scale — async pipelines, event-driven services, and tooling that makes engineering teams faster.",
  keywords: [
    "Raj Shah",
    "Software Engineer",
    "Backend Engineer",
    "Python",
    "Go",
    "Kafka",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Raj Shah" }],
  openGraph: {
    title: "Raj Shah - Portfolio",
    description:
      "Software engineer building backend systems and interfaces that scale.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable}`}
    >
      <body>
        <Providers>
          <ToastProvider>
            <SmoothScroll>
              <Navbar />
              {children}
              <CatCursor />
              <CommandMenu />
            </SmoothScroll>
          </ToastProvider>
        </Providers>
      </body>
    </html>
  )
}

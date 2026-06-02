import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "TravelSphere - Smart Travel & Tour Booking",
    template: "%s | TravelSphere",
  },
  description:
    "Discover your next adventure with TravelSphere. Book flights, hotels, and curated travel experiences to destinations worldwide. Smart itinerary planning and seamless booking.",
  keywords: [
    "travel booking",
    "tour packages",
    "flight booking",
    "hotel reservation",
    "travel planning",
    "vacation packages",
    "smart itinerary",
  ],
  authors: [{ name: "TravelSphere" }],
  creator: "TravelSphere",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://travelsphere.app",
    title: "TravelSphere - Smart Travel & Tour Booking",
    description:
      "Discover your next adventure with TravelSphere. Book flights, hotels, and curated travel experiences.",
    siteName: "TravelSphere",
  },
  twitter: {
    card: "summary_large_image",
    title: "TravelSphere - Smart Travel & Tour Booking",
    description:
      "Discover your next adventure with TravelSphere. Book flights, hotels, and curated travel experiences.",
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#4f46e5" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b4b" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-background">
      <body className={`${geist.className} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="top-right" />
        </ThemeProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}

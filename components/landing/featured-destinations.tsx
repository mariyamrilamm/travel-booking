import Link from "next/link"
import Image from "next/image"
import { MapPin, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Destination } from "@/lib/db/schema"

interface FeaturedDestinationsProps {
  destinations: Destination[]
}

export function FeaturedDestinations({
  destinations,
}: FeaturedDestinationsProps) {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Destinations
            </h2>
            <p className="mt-2 text-muted-foreground">
              Handpicked destinations for your next adventure
            </p>
          </div>
          <Button variant="outline" asChild className="gap-2">
            <Link href="/destinations">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, index) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.id}`}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div
                className={`relative ${
                  index === 0 ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={dest.imageUrl || "/placeholder.jpg"}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <div className="flex items-center gap-2 text-white/80">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                      {dest.city}, {dest.country}
                    </span>
                  </div>
                  <h3
                    className={`mt-1 font-bold text-white ${
                      index === 0 ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {dest.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-white/80">4.8</span>
                    </div>
                    <div className="text-white">
                      <span className="text-sm text-white/60">From </span>
                      <span className="text-lg font-bold">
                        ${Number(dest.priceStartingFrom).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 flex items-center justify-center bg-primary/0 transition-colors group-hover:bg-primary/20">
                  <div className="scale-0 transform rounded-full bg-white p-4 opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100">
                    <ArrowRight className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

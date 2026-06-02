import Image from "next/image"
import { MapPin, Star, Calendar, Users } from "lucide-react"
import type { Destination } from "@/lib/db/schema"

interface DestinationHeroProps {
  destination: Destination
  stats: {
    averageRating: string
    totalReviews: number
    totalBookings: number
  }
}

export function DestinationHero({ destination, stats }: DestinationHeroProps) {
  return (
    <section className="relative h-[50vh] min-h-[400px]">
      <Image
        src={destination.imageUrl || "/placeholder.jpg"}
        alt={destination.name}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 text-white/80">
            <MapPin className="h-4 w-4" />
            <span>
              {destination.city}, {destination.country}
            </span>
          </div>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {destination.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{stats.averageRating}</span>
              <span className="text-white/70">
                ({stats.totalReviews} reviews)
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm">
              <Calendar className="h-4 w-4" />
              <span>{stats.totalBookings} bookings</span>
            </div>
            <div className="rounded-full bg-primary px-4 py-1.5 font-semibold text-primary-foreground">
              From ${Number(destination.priceStartingFrom).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

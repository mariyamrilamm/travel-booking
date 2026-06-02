import Link from "next/link"
import Image from "next/image"
import { MapPin, Star, ArrowRight } from "lucide-react"
import type { Destination } from "@/lib/db/schema"

interface DestinationGridProps {
  destinations: Destination[]
}

export function DestinationGrid({ destinations }: DestinationGridProps) {
  if (destinations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-muted p-4">
          <MapPin className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-semibold">No destinations found</h3>
        <p className="mt-2 text-muted-foreground">
          Try adjusting your search or browse all destinations
        </p>
        <Link
          href="/destinations"
          className="mt-4 text-primary hover:underline"
        >
          View all destinations
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((dest) => (
        <Link
          key={dest.id}
          href={`/destinations/${dest.id}`}
          className="group overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-lg"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={dest.imageUrl || "/placeholder.jpg"}
              alt={dest.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {dest.featured && (
              <div className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                Featured
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-3 right-3 scale-0 transform rounded-full bg-white p-2 opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100">
              <ArrowRight className="h-4 w-4 text-primary" />
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {dest.city}, {dest.country}
              </span>
            </div>
            <h3 className="mt-1 font-semibold group-hover:text-primary">
              {dest.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {dest.description}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">4.8</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">From </span>
                <span className="font-bold text-primary">
                  ${Number(dest.priceStartingFrom).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

import { Check } from "lucide-react"
import type { Destination } from "@/lib/db/schema"

interface DestinationDetailsProps {
  destination: Destination
}

const highlights = [
  "Stunning natural beauty",
  "Rich cultural heritage",
  "World-class dining",
  "Unique local experiences",
  "Comfortable accommodations",
  "Expert local guides",
]

export function DestinationDetails({ destination }: DestinationDetailsProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold">About This Destination</h2>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        {destination.description}
      </p>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        Experience the magic of {destination.name} in {destination.city},{" "}
        {destination.country}. This stunning destination offers travelers an
        unforgettable journey filled with breathtaking landscapes, rich cultural
        experiences, and warm hospitality. Whether you are seeking adventure,
        relaxation, or cultural immersion, this destination has something for
        everyone.
      </p>

      <div className="mt-8">
        <h3 className="text-lg font-semibold">Trip Highlights</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {highlights.map((highlight) => (
            <div key={highlight} className="flex items-center gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                <Check className="h-3.5 w-3.5 text-primary" />
              </div>
              <span className="text-sm">{highlight}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

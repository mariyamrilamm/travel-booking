import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DestinationHero } from "@/components/destinations/destination-hero"
import { DestinationDetails } from "@/components/destinations/destination-details"
import { BookingCard } from "@/components/destinations/booking-card"
import { ItinerarySection } from "@/components/destinations/itinerary-section"
import { ReviewsSection } from "@/components/destinations/reviews-section"
import {
  getDestinationById,
  getHotelsByDestination,
  getFlightsByDestination,
  getItinerariesByDestination,
  getReviewsByDestination,
  getDestinationStats,
} from "@/app/actions"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const destination = await getDestinationById(parseInt(id))

  if (!destination) {
    return { title: "Destination Not Found" }
  }

  return {
    title: destination.name,
    description: destination.description,
  }
}

interface DestinationPageProps {
  params: Promise<{ id: string }>
}

export default async function DestinationPage({
  params,
}: DestinationPageProps) {
  const { id } = await params
  const destinationId = parseInt(id)

  const [destination, hotels, flights, itineraries, reviews, stats] =
    await Promise.all([
      getDestinationById(destinationId),
      getHotelsByDestination(destinationId),
      getFlightsByDestination(destinationId),
      getItinerariesByDestination(destinationId),
      getReviewsByDestination(destinationId),
      getDestinationStats(destinationId),
    ])

  if (!destination) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <DestinationHero destination={destination} stats={stats} />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="space-y-12 lg:col-span-2">
              <DestinationDetails destination={destination} />
              <ItinerarySection
                destinationId={destinationId}
                itineraries={itineraries}
              />
              <ReviewsSection
                destinationId={destinationId}
                reviews={reviews}
                stats={stats}
              />
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <BookingCard
                  destination={destination}
                  hotels={hotels}
                  flights={flights}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

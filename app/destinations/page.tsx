import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DestinationGrid } from "@/components/destinations/destination-grid"
import { DestinationSearch } from "@/components/destinations/destination-search"
import { getDestinations } from "@/app/actions"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata = {
  title: "Destinations",
  description: "Explore our curated collection of travel destinations worldwide",
}

interface DestinationsPageProps {
  searchParams: Promise<{ search?: string }>
}

async function DestinationsList({ searchQuery }: { searchQuery?: string }) {
  const destinations = await getDestinations(searchQuery)

  return <DestinationGrid destinations={destinations} />
}

function DestinationsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border">
          <Skeleton className="aspect-[4/3]" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default async function DestinationsPage({
  searchParams,
}: DestinationsPageProps) {
  const { search } = await searchParams

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="hero-gradient py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Explore Destinations
              </h1>
              <p className="mt-4 text-muted-foreground">
                Discover breathtaking locations around the world. From tropical
                beaches to mountain peaks, find your perfect getaway.
              </p>
            </div>
            <div className="mt-8">
              <DestinationSearch initialSearch={search} />
            </div>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Suspense fallback={<DestinationsSkeleton />}>
              <DestinationsList searchQuery={search} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

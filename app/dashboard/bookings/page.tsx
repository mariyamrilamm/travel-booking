import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { db } from "@/lib/db"
import { booking, destination } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Calendar, MapPin, Users, Plane, ArrowRight } from "lucide-react"

async function getUserBookings(userId: string) {
  const bookings = await db
    .select()
    .from(booking)
    .where(eq(booking.userId, userId))
    .orderBy(desc(booking.createdAt))

  const bookingsWithDestinations = await Promise.all(
    bookings.map(async (b) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, b.destinationId))
        .limit(1)
      return { ...b, destination: dest[0] }
    })
  )

  return bookingsWithDestinations
}

export default async function BookingsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null

  const bookings = await getUserBookings(session.user.id)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "cancelled":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "completed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Bookings</h1>
          <p className="text-muted-foreground">
            View and manage all your travel reservations
          </p>
        </div>
        <Button asChild>
          <Link href="/destinations">
            <Plane className="mr-2 h-4 w-4" />
            Book New Trip
          </Link>
        </Button>
      </div>

      {bookings.length > 0 ? (
        <div className="grid gap-4">
          {bookings.map((b) => (
            <Card
              key={b.id}
              className="overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div
                  className="h-48 w-full bg-cover bg-center sm:h-auto sm:w-48"
                  style={{
                    backgroundImage: `url(${b.destination?.imageUrl || "/placeholder.jpg"})`,
                  }}
                />

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-semibold">
                          {b.destination?.name}
                        </h3>
                        <Badge className={getStatusColor(b.bookingStatus)}>
                          {b.bookingStatus}
                        </Badge>
                      </div>
                      <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {b.destination?.city}, {b.destination?.country}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {new Date(b.travelDate).toLocaleDateString("en-US", {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {b.travelersCount} traveler
                            {b.travelersCount > 1 ? "s" : ""}
                          </span>
                        </div>
                      </div>

                      <p className="mt-2 text-sm text-muted-foreground">
                        Reference: {b.referenceNumber}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        ${parseFloat(b.totalPrice).toLocaleString()}
                      </p>
                      <p className="text-sm text-muted-foreground">Total paid</p>
                      <Button className="mt-4" variant="outline" asChild>
                        <Link href={`/dashboard/bookings/${b.id}`}>
                          View Details
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Plane className="h-16 w-16 text-muted-foreground/50" />
            <h3 className="mt-4 text-xl font-semibold">No bookings yet</h3>
            <p className="mt-2 text-center text-muted-foreground">
              You haven&apos;t made any bookings yet. Start exploring amazing
              destinations!
            </p>
            <Button className="mt-6" asChild>
              <Link href="/destinations">Explore Destinations</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

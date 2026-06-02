import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { db } from "@/lib/db"
import { booking, review, destination } from "@/lib/db/schema"
import { eq, desc, and, gte, sql } from "drizzle-orm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Calendar,
  MapPin,
  Star,
  TrendingUp,
  Plane,
  Clock,
  ArrowRight,
} from "lucide-react"

async function getDashboardData(userId: string) {
  const userBookings = await db
    .select()
    .from(booking)
    .where(eq(booking.userId, userId))
    .orderBy(desc(booking.createdAt))
    .limit(5)

  const userReviews = await db
    .select()
    .from(review)
    .where(eq(review.userId, userId))
    .orderBy(desc(review.createdAt))
    .limit(3)

  const totalBookings = await db
    .select({ count: sql<number>`count(*)` })
    .from(booking)
    .where(eq(booking.userId, userId))

  const upcomingTrips = await db
    .select()
    .from(booking)
    .where(
      and(
        eq(booking.userId, userId),
        gte(booking.travelDate, new Date().toISOString().split("T")[0]),
        eq(booking.bookingStatus, "confirmed")
      )
    )
    .orderBy(booking.travelDate)
    .limit(3)

  // Get destination details for bookings
  const bookingsWithDestinations = await Promise.all(
    userBookings.map(async (b) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, b.destinationId))
        .limit(1)
      return { ...b, destination: dest[0] }
    })
  )

  const upcomingWithDestinations = await Promise.all(
    upcomingTrips.map(async (b) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, b.destinationId))
        .limit(1)
      return { ...b, destination: dest[0] }
    })
  )

  return {
    recentBookings: bookingsWithDestinations,
    recentReviews: userReviews,
    totalBookings: Number(totalBookings[0]?.count || 0),
    upcomingTrips: upcomingWithDestinations,
  }
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null

  const data = await getDashboardData(session.user.id)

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
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {session.user.name?.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s an overview of your travel activity
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalBookings}</div>
            <p className="text-xs text-muted-foreground">
              All time reservations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Trips</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.upcomingTrips.length}</div>
            <p className="text-xs text-muted-foreground">
              Adventures waiting
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Reviews Written</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.recentReviews.length}</div>
            <p className="text-xs text-muted-foreground">
              Shared experiences
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Next Trip</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data.upcomingTrips[0]
                ? new Date(data.upcomingTrips[0].travelDate).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric" }
                  )
                : "N/A"}
            </div>
            <p className="text-xs text-muted-foreground">
              {data.upcomingTrips[0]?.destination?.name || "No upcoming trips"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Trips */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Trips</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/bookings">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {data.upcomingTrips.length > 0 ? (
              <div className="space-y-4">
                {data.upcomingTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="flex items-center gap-4 rounded-lg border p-4"
                  >
                    <div
                      className="h-16 w-16 rounded-lg bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${trip.destination?.imageUrl || "/placeholder.jpg"})`,
                      }}
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">
                        {trip.destination?.name}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {trip.destination?.city}, {trip.destination?.country}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(trip.travelDate).toLocaleDateString()}
                      </div>
                    </div>
                    <Badge className={getStatusColor(trip.bookingStatus)}>
                      {trip.bookingStatus}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Plane className="h-12 w-12 text-muted-foreground/50" />
                <h4 className="mt-4 font-medium">No upcoming trips</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Start planning your next adventure!
                </p>
                <Button className="mt-4" asChild>
                  <Link href="/destinations">Explore Destinations</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Bookings</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/bookings">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {data.recentBookings.length > 0 ? (
              <div className="space-y-3">
                {data.recentBookings.map((b) => (
                  <Link
                    key={b.id}
                    href={`/dashboard/bookings/${b.id}`}
                    className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-accent"
                  >
                    <div>
                      <p className="font-medium">{b.destination?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {b.referenceNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(b.bookingStatus)}>
                        {b.bookingStatus}
                      </Badge>
                      <p className="mt-1 text-sm font-medium">
                        ${parseFloat(b.totalPrice).toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground/50" />
                <h4 className="mt-4 font-medium">No bookings yet</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Your booking history will appear here
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/destinations">
                <MapPin className="mr-2 h-4 w-4" />
                Browse Destinations
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/bookings">
                <Calendar className="mr-2 h-4 w-4" />
                View All Bookings
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/reviews">
                <Star className="mr-2 h-4 w-4" />
                Write a Review
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/profile">
                <TrendingUp className="mr-2 h-4 w-4" />
                Update Profile
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

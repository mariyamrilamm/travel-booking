import { getAnalytics } from "@/app/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Calendar,
  DollarSign,
  MapPin,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react"
import { db } from "@/lib/db"
import { destination, booking, user } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"

export default async function AdminDashboardPage() {
  const analytics = await getAnalytics()

  // Get recent bookings with user info
  const recentBookings = await db
    .select()
    .from(booking)
    .orderBy(desc(booking.createdAt))
    .limit(5)

  const bookingsWithDetails = await Promise.all(
    recentBookings.map(async (b) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, b.destinationId))
        .limit(1)
      const u = await db.select().from(user).where(eq(user.id, b.userId)).limit(1)
      return { ...b, destination: dest[0], user: u[0] }
    })
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-500"
      case "pending":
        return "bg-yellow-500/10 text-yellow-500"
      case "cancelled":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your travel booking platform
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              Registered customers
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalBookings}</div>
            <p className="text-xs text-muted-foreground">
              All time reservations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${analytics.totalRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              From confirmed bookings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Destinations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.totalDestinations}
            </div>
            <p className="text-xs text-muted-foreground">
              Available destinations
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookingsWithDetails.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{b.destination?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {b.user?.name} - {b.referenceNumber}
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
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Destinations */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Destinations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.popularDestinations.length > 0 ? (
                await Promise.all(
                  analytics.popularDestinations.map(async (pd) => {
                    const dest = await db
                      .select()
                      .from(destination)
                      .where(eq(destination.id, pd.destinationId))
                      .limit(1)
                    return (
                      <div
                        key={pd.destinationId}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="h-10 w-10 rounded-lg bg-cover bg-center"
                            style={{
                              backgroundImage: `url(${dest[0]?.imageUrl || "/placeholder.jpg"})`,
                            }}
                          />
                          <div>
                            <p className="font-medium">{dest[0]?.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {dest[0]?.city}, {dest[0]?.country}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          {Number(pd.count)} bookings
                        </div>
                      </div>
                    )
                  })
                )
              ) : (
                <p className="text-center text-muted-foreground">
                  No booking data yet
                </p>
              )}
            </div>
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
            <a
              href="/admin/destinations"
              className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <MapPin className="mr-2 h-4 w-4" />
              Manage Destinations
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="/admin/hotels"
              className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <MapPin className="mr-2 h-4 w-4" />
              Manage Hotels
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="/admin/bookings"
              className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <Calendar className="mr-2 h-4 w-4" />
              View All Bookings
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="/admin/analytics"
              className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              View Analytics
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

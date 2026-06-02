import { getAnalytics } from "@/app/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Calendar,
  DollarSign,
  MapPin,
  TrendingUp,
  BarChart3,
} from "lucide-react"
import { db } from "@/lib/db"
import { destination, booking } from "@/lib/db/schema"
import { eq, sql, desc } from "drizzle-orm"

export default async function AdminAnalyticsPage() {
  const analytics = await getAnalytics()

  // Get top destinations
  const topDestinations = await Promise.all(
    analytics.popularDestinations.map(async (pd) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, pd.destinationId))
        .limit(1)
      return { ...dest[0], bookings: pd.count }
    })
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Platform performance and insights
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalBookings}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalUsers}</div>
            <p className="text-xs text-muted-foreground">Registered users</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Booking Value
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              $
              {analytics.totalBookings > 0
                ? (analytics.totalRevenue / analytics.totalBookings).toFixed(0)
                : 0}
            </div>
            <p className="text-xs text-muted-foreground">Per booking</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Destinations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Top Destinations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDestinations.length > 0 ? (
                topDestinations.map((dest, index) => (
                  <div
                    key={dest?.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {index + 1}
                      </div>
                      <div
                        className="h-10 w-10 rounded-lg bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${dest?.imageUrl || "/placeholder.jpg"})`,
                        }}
                      />
                      <div>
                        <p className="font-medium">{dest?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {dest?.city}, {dest?.country}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{Number(dest?.bookings)}</p>
                      <p className="text-sm text-muted-foreground">bookings</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No booking data available
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Revenue */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Monthly Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.monthlyRevenue.length > 0 ? (
                analytics.monthlyRevenue.map((mr) => {
                  const maxRevenue = Math.max(
                    ...analytics.monthlyRevenue.map((m) => Number(m.revenue))
                  )
                  const percentage =
                    maxRevenue > 0
                      ? (Number(mr.revenue) / maxRevenue) * 100
                      : 0
                  return (
                    <div key={mr.month} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{mr.month}</span>
                        <span>${Number(mr.revenue).toLocaleString()}</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div
                          className="h-2 rounded-full bg-primary transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No revenue data available
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4 text-center">
              <p className="text-3xl font-bold text-primary">
                {analytics.totalDestinations}
              </p>
              <p className="text-sm text-muted-foreground">
                Available Destinations
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-3xl font-bold text-primary">
                {analytics.totalBookings > 0
                  ? (
                      (analytics.totalRevenue / analytics.totalBookings) *
                      0.15
                    ).toFixed(0)
                  : 0}
              </p>
              <p className="text-sm text-muted-foreground">
                Avg. Commission ($)
              </p>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <p className="text-3xl font-bold text-primary">
                {analytics.totalUsers > 0
                  ? ((analytics.totalBookings / analytics.totalUsers) * 100).toFixed(1)
                  : 0}
                %
              </p>
              <p className="text-sm text-muted-foreground">Conversion Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

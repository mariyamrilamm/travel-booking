import { getAllBookings } from "@/app/actions"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Calendar, MapPin, Users } from "lucide-react"
import { db } from "@/lib/db"
import { destination, user } from "@/lib/db/schema"
import { eq } from "drizzle-orm"

export default async function AdminBookingsPage() {
  const bookings = await getAllBookings()
  
  const bookingsWithDetails = await Promise.all(
    bookings.map(async (b) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, b.destinationId))
        .limit(1)
      const u = await db
        .select()
        .from(user)
        .where(eq(user.id, b.userId))
        .limit(1)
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
      case "completed":
        return "bg-blue-500/10 text-blue-500"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
        <p className="text-muted-foreground">
          View and manage all customer bookings
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Travel Date</TableHead>
                <TableHead>Travelers</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookingsWithDetails.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>
                    <span className="font-mono text-sm">{b.referenceNumber}</span>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{b.user?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {b.user?.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {b.destination?.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="h-3 w-3" />
                      {new Date(b.travelDate).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Users className="h-3 w-3" />
                      {b.travelersCount}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">
                      ${parseFloat(b.totalPrice).toLocaleString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(b.bookingStatus)}>
                      {b.bookingStatus}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

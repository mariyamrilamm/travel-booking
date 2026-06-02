import { getAllFlights } from "@/app/actions"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Edit, Trash2, Plane, MapPin, Clock } from "lucide-react"
import Link from "next/link"
import { db } from "@/lib/db"
import { destination } from "@/lib/db/schema"
import { eq } from "drizzle-orm"

export default async function AdminFlightsPage() {
  const flights = await getAllFlights()
  
  const flightsWithDestinations = await Promise.all(
    flights.map(async (f) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, f.destinationId))
        .limit(1)
      return { ...f, destination: dest[0] }
    })
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Flights</h1>
          <p className="text-muted-foreground">
            Manage flight options
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/flights/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Flight
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Airline</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flightsWithDestinations.map((flight) => (
                <TableRow key={flight.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Plane className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{flight.airline}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {flight.departureLocation} → {flight.arrivalLocation}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3" />
                      {flight.destination?.name || "Unknown"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Clock className="h-3 w-3" />
                      {flight.duration || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell>
                    ${parseFloat(flight.flightPrice).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/flights/${flight.id}/edit`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" className="text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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

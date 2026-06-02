import { getAllHotels, getDestinations } from "@/app/actions"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Edit, Trash2, Star, MapPin } from "lucide-react"
import Link from "next/link"
import { db } from "@/lib/db"
import { destination } from "@/lib/db/schema"
import { eq } from "drizzle-orm"

export default async function AdminHotelsPage() {
  const hotels = await getAllHotels()
  
  const hotelsWithDestinations = await Promise.all(
    hotels.map(async (h) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, h.destinationId))
        .limit(1)
      return { ...h, destination: dest[0] }
    })
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hotels</h1>
          <p className="text-muted-foreground">
            Manage hotel accommodations
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/hotels/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Hotel
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hotel</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Price/Night</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hotelsWithDestinations.map((hotel) => (
                <TableRow key={hotel.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div
                        className="h-12 w-12 rounded-lg bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${hotel.imageUrl || "/placeholder.jpg"})`,
                        }}
                      />
                      <div>
                        <p className="font-medium">{hotel.hotelName}</p>
                        <p className="text-sm text-muted-foreground">
                          {hotel.amenities}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3" />
                      {hotel.destination?.name || "Unknown"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {parseFloat(hotel.rating || "0").toFixed(1)}
                    </div>
                  </TableCell>
                  <TableCell>
                    ${parseFloat(hotel.pricePerNight).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/hotels/${hotel.id}/edit`}>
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

import { getDestinations } from "@/app/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Plus, Edit, Trash2, MapPin, Star } from "lucide-react"
import Link from "next/link"
import { DestinationDeleteButton } from "@/components/admin/destination-delete-button"

export default async function AdminDestinationsPage() {
  const destinations = await getDestinations()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Destinations</h1>
          <p className="text-muted-foreground">
            Manage travel destinations on the platform
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/destinations/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Destination
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Destination</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Price From</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {destinations.map((dest) => (
                <TableRow key={dest.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div
                        className="h-12 w-12 rounded-lg bg-cover bg-center"
                        style={{
                          backgroundImage: `url(${dest.imageUrl || "/placeholder.jpg"})`,
                        }}
                      />
                      <div>
                        <p className="font-medium">{dest.name}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1 max-w-xs">
                          {dest.description}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3" />
                      {dest.city}, {dest.country}
                    </div>
                  </TableCell>
                  <TableCell>
                    ${parseFloat(dest.priceStartingFrom).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {dest.featured ? (
                      <Badge className="bg-green-500/10 text-green-500">
                        <Star className="mr-1 h-3 w-3" />
                        Featured
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Standard</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/destinations/${dest.id}/edit`}>
                          <Edit className="h-4 w-4" />
                        </Link>
                      </Button>
                      <DestinationDeleteButton id={dest.id} />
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

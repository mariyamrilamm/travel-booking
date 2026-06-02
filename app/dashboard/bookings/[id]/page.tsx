import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"
import { db } from "@/lib/db"
import { booking, destination, hotel, flight, payment } from "@/lib/db/schema"
import { eq, and } from "drizzle-orm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import {
  Calendar,
  MapPin,
  Users,
  Plane,
  Building,
  CreditCard,
  ArrowLeft,
  Download,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react"
import { CancelBookingButton } from "@/components/dashboard/cancel-booking-button"
import { ItineraryViewer } from "@/components/dashboard/itinerary-viewer"

async function getBookingDetails(bookingId: number, userId: string) {
  const bookings = await db
    .select()
    .from(booking)
    .where(and(eq(booking.id, bookingId), eq(booking.userId, userId)))
    .limit(1)

  if (!bookings[0]) return null

  const b = bookings[0]

  const dest = await db
    .select()
    .from(destination)
    .where(eq(destination.id, b.destinationId))
    .limit(1)

  let hotelData = null
  if (b.hotelId) {
    const hotels = await db
      .select()
      .from(hotel)
      .where(eq(hotel.id, b.hotelId))
      .limit(1)
    hotelData = hotels[0]
  }

  let flightData = null
  if (b.flightId) {
    const flights = await db
      .select()
      .from(flight)
      .where(eq(flight.id, b.flightId))
      .limit(1)
    flightData = flights[0]
  }

  const payments = await db
    .select()
    .from(payment)
    .where(eq(payment.bookingId, b.id))

  return {
    ...b,
    destination: dest[0],
    hotel: hotelData,
    flight: flightData,
    payments,
  }
}

export default async function BookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/sign-in")

  const bookingData = await getBookingDetails(parseInt(id), session.user.id)
  if (!bookingData) notFound()

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />
      case "cancelled":
        return <XCircle className="h-5 w-5 text-red-500" />
      case "completed":
        return <CheckCircle className="h-5 w-5 text-blue-500" />
      default:
        return null
    }
  }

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

  // Calculate number of days
  const travelDate = new Date(bookingData.travelDate)
  const returnDate = bookingData.returnDate
    ? new Date(bookingData.returnDate)
    : new Date(travelDate.getTime() + 7 * 24 * 60 * 60 * 1000) // Default 7 days
  const numberOfDays = Math.ceil(
    (returnDate.getTime() - travelDate.getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/bookings">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Booking Details
            </h1>
            <p className="text-muted-foreground">
              Reference: {bookingData.referenceNumber}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {getStatusIcon(bookingData.bookingStatus)}
          <Badge className={getStatusColor(bookingData.bookingStatus)}>
            {bookingData.bookingStatus}
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Destination Card */}
          <Card>
            <div className="relative h-64 w-full overflow-hidden rounded-t-lg">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${bookingData.destination?.imageUrl || "/placeholder.jpg"})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h2 className="text-2xl font-bold">
                  {bookingData.destination?.name}
                </h2>
                <div className="flex items-center gap-1 text-white/80">
                  <MapPin className="h-4 w-4" />
                  {bookingData.destination?.city},{" "}
                  {bookingData.destination?.country}
                </div>
              </div>
            </div>
            <CardContent className="pt-4">
              <p className="text-muted-foreground">
                {bookingData.destination?.description}
              </p>
            </CardContent>
          </Card>

          {/* Trip Details */}
          <Card>
            <CardHeader>
              <CardTitle>Trip Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Travel Date</p>
                    <p className="font-medium">
                      {new Date(bookingData.travelDate).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Travelers</p>
                    <p className="font-medium">
                      {bookingData.travelersCount} person
                      {bookingData.travelersCount > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
              </div>

              {bookingData.hotel && (
                <>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Building className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        Accommodation
                      </p>
                      <p className="font-medium">{bookingData.hotel.hotelName}</p>
                      <p className="text-sm text-muted-foreground">
                        ${parseFloat(bookingData.hotel.pricePerNight).toFixed(2)}{" "}
                        per night
                      </p>
                    </div>
                  </div>
                </>
              )}

              {bookingData.flight && (
                <>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Plane className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">Flight</p>
                      <p className="font-medium">{bookingData.flight.airline}</p>
                      <p className="text-sm text-muted-foreground">
                        {bookingData.flight.departureLocation} →{" "}
                        {bookingData.flight.arrivalLocation}
                      </p>
                      {bookingData.flight.duration && (
                        <p className="text-sm text-muted-foreground">
                          Duration: {bookingData.flight.duration}
                        </p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Itinerary Section */}
          <ItineraryViewer
            destinationId={bookingData.destinationId}
            numberOfDays={numberOfDays}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Base Price</span>
                  <span>
                    $
                    {parseFloat(
                      bookingData.destination?.priceStartingFrom || "0"
                    ).toFixed(2)}
                  </span>
                </div>
                {bookingData.hotel && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Hotel ({numberOfDays} nights)
                    </span>
                    <span>
                      $
                      {(
                        parseFloat(bookingData.hotel.pricePerNight) * numberOfDays
                      ).toFixed(2)}
                    </span>
                  </div>
                )}
                {bookingData.flight && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Flight</span>
                    <span>
                      ${parseFloat(bookingData.flight.flightPrice).toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Travelers (x{bookingData.travelersCount})
                  </span>
                  <span>Multiplied</span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total Paid</span>
                <span className="text-xl">
                  ${parseFloat(bookingData.totalPrice).toLocaleString()}
                </span>
              </div>

              {bookingData.payments.length > 0 && (
                <div className="rounded-lg bg-green-500/10 p-3">
                  <div className="flex items-center gap-2 text-green-600">
                    <CreditCard className="h-4 w-4" />
                    <span className="text-sm font-medium">Payment Received</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {bookingData.payments[0].paymentMethod} on{" "}
                    {new Date(
                      bookingData.payments[0].paymentDate!
                    ).toLocaleDateString()}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Itinerary
              </Button>
              <Button className="w-full" variant="outline" asChild>
                <Link href={`/destinations/${bookingData.destinationId}`}>
                  <MapPin className="mr-2 h-4 w-4" />
                  View Destination
                </Link>
              </Button>
              {bookingData.bookingStatus !== "cancelled" &&
                bookingData.bookingStatus !== "completed" && (
                  <CancelBookingButton bookingId={bookingData.id} />
                )}
            </CardContent>
          </Card>

          {/* Need Help */}
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                Need help with your booking? Contact our support team at{" "}
                <a
                  href="mailto:support@travelsphere.com"
                  className="text-primary hover:underline"
                >
                  support@travelsphere.com
                </a>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

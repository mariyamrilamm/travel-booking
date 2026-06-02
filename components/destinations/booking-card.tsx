"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import {
  CalendarIcon,
  Users,
  Hotel,
  Plane,
  Tag,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import { format } from "date-fns"
import { toast } from "sonner"
import { createBooking, validateCoupon, createPayment } from "@/app/actions"
import type { Destination, Hotel as HotelType, Flight } from "@/lib/db/schema"
import { cn } from "@/lib/utils"

interface BookingCardProps {
  destination: Destination
  hotels: HotelType[]
  flights: Flight[]
}

export function BookingCard({ destination, hotels, flights }: BookingCardProps) {
  const router = useRouter()
  const { data: session } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  const [travelDate, setTravelDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()
  const [travelers, setTravelers] = useState("1")
  const [selectedHotel, setSelectedHotel] = useState<string>("")
  const [selectedFlight, setSelectedFlight] = useState<string>("")
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState<{
    id: number
    discountPercentage: number
  } | null>(null)
  const [couponError, setCouponError] = useState("")

  const hotel = hotels.find((h) => h.id.toString() === selectedHotel)
  const flight = flights.find((f) => f.id.toString() === selectedFlight)

  const nights =
    travelDate && returnDate
      ? Math.ceil(
          (returnDate.getTime() - travelDate.getTime()) / (1000 * 60 * 60 * 24)
        )
      : 1

  const basePrice = Number(destination.priceStartingFrom) * parseInt(travelers)
  const hotelPrice = hotel ? Number(hotel.pricePerNight) * nights : 0
  const flightPrice = flight ? Number(flight.flightPrice) * parseInt(travelers) : 0
  const subtotal = basePrice + hotelPrice + flightPrice
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.discountPercentage) / 100
    : 0
  const total = subtotal - discount

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return

    const coupon = await validateCoupon(couponCode)
    if (coupon) {
      setAppliedCoupon({
        id: coupon.id,
        discountPercentage: coupon.discountPercentage,
      })
      setCouponError("")
      toast.success(`Coupon applied! ${coupon.discountPercentage}% off`)
    } else {
      setAppliedCoupon(null)
      setCouponError("Invalid or expired coupon")
    }
  }

  const handleBooking = async () => {
    if (!session?.user) {
      router.push("/sign-in")
      return
    }

    if (!travelDate) {
      toast.error("Please select a travel date")
      return
    }

    setIsLoading(true)

    try {
      const booking = await createBooking({
        destinationId: destination.id,
        hotelId: hotel?.id,
        flightId: flight?.id,
        travelDate: format(travelDate, "yyyy-MM-dd"),
        returnDate: returnDate ? format(returnDate, "yyyy-MM-dd") : undefined,
        travelersCount: parseInt(travelers),
        totalPrice: total,
        couponId: appliedCoupon?.id,
      })

      // Simulate payment
      await createPayment({
        bookingId: booking.id,
        paymentMethod: "card",
        amount: total,
      })

      toast.success("Booking confirmed!")
      router.push(`/dashboard/bookings/${booking.id}`)
    } catch (error) {
      toast.error("Failed to create booking. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-lg">
      <div className="mb-6">
        <span className="text-sm text-muted-foreground">Starting from</span>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold">
            ${Number(destination.priceStartingFrom).toLocaleString()}
          </span>
          <span className="text-muted-foreground">/ person</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Travel Date */}
        <div>
          <Label>Travel Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "mt-1.5 w-full justify-start text-left font-normal",
                  !travelDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {travelDate ? format(travelDate, "PPP") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={travelDate}
                onSelect={setTravelDate}
                initialFocus
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Return Date */}
        <div>
          <Label>Return Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "mt-1.5 w-full justify-start text-left font-normal",
                  !returnDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {returnDate ? format(returnDate, "PPP") : "Select date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={returnDate}
                onSelect={setReturnDate}
                initialFocus
                disabled={(date) =>
                  date < (travelDate || new Date())
                }
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Travelers */}
        <div>
          <Label>Travelers</Label>
          <Select value={travelers} onValueChange={setTravelers}>
            <SelectTrigger className="mt-1.5">
              <Users className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? "Traveler" : "Travelers"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Hotel Selection */}
        {hotels.length > 0 && (
          <div>
            <Label>Select Hotel (Optional)</Label>
            <Select value={selectedHotel} onValueChange={setSelectedHotel}>
              <SelectTrigger className="mt-1.5">
                <Hotel className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Choose a hotel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No hotel needed</SelectItem>
                {hotels.map((h) => (
                  <SelectItem key={h.id} value={h.id.toString()}>
                    {h.hotelName} - ${Number(h.pricePerNight)}/night
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Flight Selection */}
        {flights.length > 0 && (
          <div>
            <Label>Select Flight (Optional)</Label>
            <Select value={selectedFlight} onValueChange={setSelectedFlight}>
              <SelectTrigger className="mt-1.5">
                <Plane className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Choose a flight" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No flight needed</SelectItem>
                {flights.map((f) => (
                  <SelectItem key={f.id} value={f.id.toString()}>
                    {f.airline} - ${Number(f.flightPrice)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Coupon Code */}
        <div>
          <Label>Coupon Code</Label>
          <div className="mt-1.5 flex gap-2">
            <div className="relative flex-1">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Enter code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                className="pl-9"
              />
            </div>
            <Button variant="outline" onClick={handleApplyCoupon}>
              Apply
            </Button>
          </div>
          {couponError && (
            <p className="mt-1 flex items-center gap-1 text-xs text-destructive">
              <AlertCircle className="h-3 w-3" />
              {couponError}
            </p>
          )}
          {appliedCoupon && (
            <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
              <CheckCircle className="h-3 w-3" />
              {appliedCoupon.discountPercentage}% discount applied!
            </p>
          )}
        </div>

        <Separator className="my-4" />

        {/* Price Breakdown */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Base price x {travelers} {parseInt(travelers) === 1 ? "traveler" : "travelers"}
            </span>
            <span>${basePrice.toLocaleString()}</span>
          </div>
          {hotel && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Hotel ({nights} {nights === 1 ? "night" : "nights"})
              </span>
              <span>${hotelPrice.toLocaleString()}</span>
            </div>
          )}
          {flight && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Flights</span>
              <span>${flightPrice.toLocaleString()}</span>
            </div>
          )}
          {appliedCoupon && (
            <div className="flex justify-between text-green-600">
              <span>Discount ({appliedCoupon.discountPercentage}%)</span>
              <span>-${discount.toLocaleString()}</span>
            </div>
          )}
          <Separator />
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>${total.toLocaleString()}</span>
          </div>
        </div>

        <Button
          className="mt-4 w-full"
          size="lg"
          onClick={handleBooking}
          disabled={isLoading || !travelDate}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : session?.user ? (
            "Book Now"
          ) : (
            "Sign in to Book"
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Free cancellation up to 24 hours before
        </p>
      </div>
    </div>
  )
}

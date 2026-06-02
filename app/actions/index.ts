"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  destination,
  hotel,
  flight,
  booking,
  payment,
  review,
  coupon,
  itinerary,
  user,
} from "@/lib/db/schema"
import { eq, desc, and, sql, gte, lte, ilike, or } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

// Helper to get authenticated user
async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

async function getSession() {
  return await auth.api.getSession({ headers: await headers() })
}

// Get current user with role
export async function getCurrentUser() {
  const session = await getSession()
  if (!session?.user) return null

  const users = await db
    .select()
    .from(user)
    .where(eq(user.id, session.user.id))
    .limit(1)

  return users[0] || null
}

// Destinations
export async function getDestinations(searchQuery?: string) {
  if (searchQuery) {
    return db
      .select()
      .from(destination)
      .where(
        or(
          ilike(destination.name, `%${searchQuery}%`),
          ilike(destination.country, `%${searchQuery}%`),
          ilike(destination.city, `%${searchQuery}%`)
        )
      )
      .orderBy(desc(destination.createdAt))
  }
  return db.select().from(destination).orderBy(desc(destination.createdAt))
}

export async function getFeaturedDestinations() {
  return db
    .select()
    .from(destination)
    .where(eq(destination.featured, true))
    .orderBy(desc(destination.createdAt))
    .limit(6)
}

export async function getDestinationById(id: number) {
  const destinations = await db
    .select()
    .from(destination)
    .where(eq(destination.id, id))
    .limit(1)
  return destinations[0] || null
}

export async function createDestination(data: {
  name: string
  country: string
  city: string
  description?: string
  imageUrl?: string
  priceStartingFrom: number
  featured?: boolean
}) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.insert(destination).values({
    ...data,
    priceStartingFrom: data.priceStartingFrom.toString(),
  })
  revalidatePath("/admin/destinations")
  revalidatePath("/destinations")
}

export async function updateDestination(
  id: number,
  data: {
    name?: string
    country?: string
    city?: string
    description?: string
    imageUrl?: string
    priceStartingFrom?: number
    featured?: boolean
  }
) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db
    .update(destination)
    .set({
      ...data,
      priceStartingFrom: data.priceStartingFrom?.toString(),
    })
    .where(eq(destination.id, id))
  revalidatePath("/admin/destinations")
  revalidatePath("/destinations")
  revalidatePath(`/destinations/${id}`)
}

export async function deleteDestination(id: number) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.delete(destination).where(eq(destination.id, id))
  revalidatePath("/admin/destinations")
  revalidatePath("/destinations")
}

// Hotels
export async function getHotelsByDestination(destinationId: number) {
  return db
    .select()
    .from(hotel)
    .where(eq(hotel.destinationId, destinationId))
    .orderBy(desc(hotel.rating))
}

export async function getAllHotels() {
  return db.select().from(hotel).orderBy(desc(hotel.createdAt))
}

export async function createHotel(data: {
  destinationId: number
  hotelName: string
  rating?: number
  pricePerNight: number
  imageUrl?: string
  amenities?: string
}) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.insert(hotel).values({
    ...data,
    rating: data.rating?.toString(),
    pricePerNight: data.pricePerNight.toString(),
  })
  revalidatePath("/admin/hotels")
}

export async function updateHotel(
  id: number,
  data: {
    destinationId?: number
    hotelName?: string
    rating?: number
    pricePerNight?: number
    imageUrl?: string
    amenities?: string
  }
) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db
    .update(hotel)
    .set({
      ...data,
      rating: data.rating?.toString(),
      pricePerNight: data.pricePerNight?.toString(),
    })
    .where(eq(hotel.id, id))
  revalidatePath("/admin/hotels")
}

export async function deleteHotel(id: number) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.delete(hotel).where(eq(hotel.id, id))
  revalidatePath("/admin/hotels")
}

// Flights
export async function getFlightsByDestination(destinationId: number) {
  return db
    .select()
    .from(flight)
    .where(eq(flight.destinationId, destinationId))
    .orderBy(flight.flightPrice)
}

export async function getAllFlights() {
  return db.select().from(flight).orderBy(desc(flight.createdAt))
}

export async function createFlight(data: {
  destinationId: number
  airline: string
  departureLocation: string
  arrivalLocation: string
  flightPrice: number
  duration?: string
}) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.insert(flight).values({
    ...data,
    flightPrice: data.flightPrice.toString(),
  })
  revalidatePath("/admin/flights")
}

export async function updateFlight(
  id: number,
  data: {
    destinationId?: number
    airline?: string
    departureLocation?: string
    arrivalLocation?: string
    flightPrice?: number
    duration?: string
  }
) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db
    .update(flight)
    .set({
      ...data,
      flightPrice: data.flightPrice?.toString(),
    })
    .where(eq(flight.id, id))
  revalidatePath("/admin/flights")
}

export async function deleteFlight(id: number) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.delete(flight).where(eq(flight.id, id))
  revalidatePath("/admin/flights")
}

// Bookings
export async function getUserBookings() {
  const userId = await getUserId()
  return db
    .select()
    .from(booking)
    .where(eq(booking.userId, userId))
    .orderBy(desc(booking.createdAt))
}

export async function getAllBookings() {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  return db.select().from(booking).orderBy(desc(booking.createdAt))
}

export async function getBookingById(id: number) {
  const userId = await getUserId()
  const bookings = await db
    .select()
    .from(booking)
    .where(and(eq(booking.id, id), eq(booking.userId, userId)))
    .limit(1)
  return bookings[0] || null
}

export async function getBookingByIdAdmin(id: number) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  const bookings = await db
    .select()
    .from(booking)
    .where(eq(booking.id, id))
    .limit(1)
  return bookings[0] || null
}

function generateReferenceNumber() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = "TS-"
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export async function createBooking(data: {
  destinationId: number
  hotelId?: number
  flightId?: number
  travelDate: string
  returnDate?: string
  travelersCount: number
  totalPrice: number
  couponId?: number
}) {
  const userId = await getUserId()
  const referenceNumber = generateReferenceNumber()

  const result = await db
    .insert(booking)
    .values({
      userId,
      ...data,
      totalPrice: data.totalPrice.toString(),
      referenceNumber,
      bookingStatus: "pending",
    })
    .returning()

  revalidatePath("/dashboard/bookings")
  return result[0]
}

export async function updateBookingStatus(
  id: number,
  status: "pending" | "confirmed" | "cancelled" | "completed"
) {
  const userId = await getUserId()

  await db
    .update(booking)
    .set({ bookingStatus: status })
    .where(and(eq(booking.id, id), eq(booking.userId, userId)))

  revalidatePath("/dashboard/bookings")
  revalidatePath(`/dashboard/bookings/${id}`)
}

export async function cancelBooking(id: number) {
  const userId = await getUserId()

  await db
    .update(booking)
    .set({ bookingStatus: "cancelled" })
    .where(and(eq(booking.id, id), eq(booking.userId, userId)))

  revalidatePath("/dashboard/bookings")
  revalidatePath(`/dashboard/bookings/${id}`)
}

// Payments
export async function createPayment(data: {
  bookingId: number
  paymentMethod: string
  amount: number
}) {
  await getUserId()

  const result = await db
    .insert(payment)
    .values({
      ...data,
      amount: data.amount.toString(),
      paymentStatus: "completed",
    })
    .returning()

  // Update booking status to confirmed
  await db
    .update(booking)
    .set({ bookingStatus: "confirmed" })
    .where(eq(booking.id, data.bookingId))

  revalidatePath("/dashboard/bookings")
  return result[0]
}

export async function getPaymentsByBooking(bookingId: number) {
  return db.select().from(payment).where(eq(payment.bookingId, bookingId))
}

// Reviews
export async function getReviewsByDestination(destinationId: number) {
  const reviews = await db
    .select({
      id: review.id,
      userId: review.userId,
      destinationId: review.destinationId,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
      userName: user.name,
      userImage: user.image,
    })
    .from(review)
    .leftJoin(user, eq(review.userId, user.id))
    .where(eq(review.destinationId, destinationId))
    .orderBy(desc(review.createdAt))

  return reviews
}

export async function getUserReviews() {
  const userId = await getUserId()
  return db
    .select()
    .from(review)
    .where(eq(review.userId, userId))
    .orderBy(desc(review.createdAt))
}

export async function createReview(data: {
  destinationId: number
  rating: number
  comment?: string
}) {
  const userId = await getUserId()

  await db.insert(review).values({
    userId,
    ...data,
  })

  revalidatePath(`/destinations/${data.destinationId}`)
  revalidatePath("/dashboard/reviews")
}

export async function updateReview(
  id: number,
  data: { rating?: number; comment?: string }
) {
  const userId = await getUserId()

  const existingReview = await db
    .select()
    .from(review)
    .where(and(eq(review.id, id), eq(review.userId, userId)))
    .limit(1)

  if (!existingReview[0]) {
    throw new Error("Review not found")
  }

  await db
    .update(review)
    .set(data)
    .where(and(eq(review.id, id), eq(review.userId, userId)))

  revalidatePath(`/destinations/${existingReview[0].destinationId}`)
  revalidatePath("/dashboard/reviews")
}

export async function deleteReview(id: number) {
  const userId = await getUserId()

  await db
    .delete(review)
    .where(and(eq(review.id, id), eq(review.userId, userId)))

  revalidatePath("/dashboard/reviews")
}

// Coupons
export async function validateCoupon(code: string) {
  const coupons = await db
    .select()
    .from(coupon)
    .where(
      and(
        eq(coupon.couponCode, code.toUpperCase()),
        eq(coupon.isActive, true),
        gte(coupon.expiryDate, new Date().toISOString().split("T")[0])
      )
    )
    .limit(1)

  return coupons[0] || null
}

export async function getAllCoupons() {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  return db.select().from(coupon).orderBy(desc(coupon.createdAt))
}

export async function createCoupon(data: {
  couponCode: string
  discountPercentage: number
  expiryDate: string
  isActive?: boolean
}) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.insert(coupon).values({
    ...data,
    couponCode: data.couponCode.toUpperCase(),
  })
  revalidatePath("/admin/coupons")
}

export async function updateCoupon(
  id: number,
  data: {
    couponCode?: string
    discountPercentage?: number
    expiryDate?: string
    isActive?: boolean
  }
) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db
    .update(coupon)
    .set({
      ...data,
      couponCode: data.couponCode?.toUpperCase(),
    })
    .where(eq(coupon.id, id))
  revalidatePath("/admin/coupons")
}

export async function deleteCoupon(id: number) {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.delete(coupon).where(eq(coupon.id, id))
  revalidatePath("/admin/coupons")
}

// Itineraries - Smart Itinerary Generator
export async function getItinerariesByDestination(destinationId: number) {
  return db
    .select()
    .from(itinerary)
    .where(eq(itinerary.destinationId, destinationId))
    .orderBy(itinerary.dayNumber)
}

export async function generateItinerary(
  destinationId: number,
  numberOfDays: number
) {
  const allItineraries = await db
    .select()
    .from(itinerary)
    .where(eq(itinerary.destinationId, destinationId))
    .orderBy(itinerary.dayNumber)

  // If we have pre-defined itineraries, use them
  if (allItineraries.length > 0) {
    return allItineraries.slice(0, numberOfDays)
  }

  // Generate generic itinerary if none exists
  const genericActivities = [
    {
      title: "Arrival & Check-in",
      description:
        "Arrive at your destination and check into your hotel. Take time to freshen up and explore the immediate surroundings.",
      time: "14:00",
    },
    {
      title: "City Exploration",
      description:
        "Explore the main attractions and landmarks. Visit local markets and try authentic cuisine.",
      time: "09:00",
    },
    {
      title: "Cultural Experience",
      description:
        "Immerse yourself in local culture. Visit museums, historical sites, or attend cultural performances.",
      time: "10:00",
    },
    {
      title: "Nature & Adventure",
      description:
        "Discover natural wonders and outdoor activities. Hiking, water sports, or scenic tours.",
      time: "08:00",
    },
    {
      title: "Relaxation Day",
      description:
        "Take a break and enjoy leisure activities. Spa treatments, beach time, or shopping.",
      time: "11:00",
    },
    {
      title: "Local Experience",
      description:
        "Connect with locals and experience everyday life. Food tours, workshops, or community visits.",
      time: "09:00",
    },
    {
      title: "Departure Day",
      description:
        "Final sightseeing and souvenir shopping before heading to the airport for your journey home.",
      time: "10:00",
    },
  ]

  const result = []
  for (let i = 0; i < numberOfDays; i++) {
    const activity = genericActivities[i % genericActivities.length]
    result.push({
      id: i + 1,
      destinationId,
      dayNumber: i + 1,
      activityTitle: activity.title,
      activityDescription: activity.description,
      activityTime: activity.time,
    })
  }

  return result
}

// Analytics (Admin)
export async function getAnalytics() {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  const totalUsers = await db
    .select({ count: sql<number>`count(*)` })
    .from(user)
  const totalBookings = await db
    .select({ count: sql<number>`count(*)` })
    .from(booking)
  const totalRevenue = await db
    .select({ sum: sql<number>`COALESCE(sum(CAST("totalPrice" AS DECIMAL)), 0)` })
    .from(booking)
    .where(eq(booking.bookingStatus, "confirmed"))
  const totalDestinations = await db
    .select({ count: sql<number>`count(*)` })
    .from(destination)

  // Most booked destinations
  const popularDestinations = await db
    .select({
      destinationId: booking.destinationId,
      count: sql<number>`count(*)`,
    })
    .from(booking)
    .groupBy(booking.destinationId)
    .orderBy(sql`count(*) DESC`)
    .limit(5)

  // Recent bookings
  const recentBookings = await db
    .select()
    .from(booking)
    .orderBy(desc(booking.createdAt))
    .limit(10)

  // Monthly revenue (last 6 months)
  const monthlyRevenue = await db
    .select({
      month: sql<string>`TO_CHAR("createdAt", 'YYYY-MM')`,
      revenue: sql<number>`COALESCE(sum(CAST("totalPrice" AS DECIMAL)), 0)`,
    })
    .from(booking)
    .where(eq(booking.bookingStatus, "confirmed"))
    .groupBy(sql`TO_CHAR("createdAt", 'YYYY-MM')`)
    .orderBy(sql`TO_CHAR("createdAt", 'YYYY-MM')`)
    .limit(6)

  return {
    totalUsers: Number(totalUsers[0]?.count || 0),
    totalBookings: Number(totalBookings[0]?.count || 0),
    totalRevenue: Number(totalRevenue[0]?.sum || 0),
    totalDestinations: Number(totalDestinations[0]?.count || 0),
    popularDestinations,
    recentBookings,
    monthlyRevenue,
  }
}

// Get all users (Admin)
export async function getAllUsers() {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  return db.select().from(user).orderBy(desc(user.createdAt))
}

// Update user role (Admin)
export async function updateUserRole(userId: string, role: "customer" | "admin") {
  const currentUser = await getCurrentUser()
  if (!currentUser || currentUser.role !== "admin") {
    throw new Error("Unauthorized")
  }

  await db.update(user).set({ role }).where(eq(user.id, userId))
  revalidatePath("/admin/users")
}

// Get destination stats
export async function getDestinationStats(destinationId: number) {
  const reviews = await db
    .select({
      avgRating: sql<number>`COALESCE(AVG(rating), 0)`,
      totalReviews: sql<number>`count(*)`,
    })
    .from(review)
    .where(eq(review.destinationId, destinationId))

  const bookings = await db
    .select({ count: sql<number>`count(*)` })
    .from(booking)
    .where(eq(booking.destinationId, destinationId))

  return {
    averageRating: Number(reviews[0]?.avgRating || 0).toFixed(1),
    totalReviews: Number(reviews[0]?.totalReviews || 0),
    totalBookings: Number(bookings[0]?.count || 0),
  }
}

// Update user profile
export async function updateUserProfile(data: {
  name?: string
  phone?: string
  image?: string
}) {
  const userId = await getUserId()

  await db.update(user).set(data).where(eq(user.id, userId))
  revalidatePath("/dashboard/profile")
}

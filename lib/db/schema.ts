import {
  pgTable,
  text,
  timestamp,
  boolean,
  serial,
  integer,
  decimal,
  date,
  check,
} from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// Better Auth tables
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  phone: text("phone"),
  role: text("role").notNull().default("customer"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expiresAt").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
  ipAddress: text("ipAddress"),
  userAgent: text("userAgent"),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
})

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("accountId").notNull(),
  providerId: text("providerId").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("accessToken"),
  refreshToken: text("refreshToken"),
  idToken: text("idToken"),
  accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
  refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
})

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
})

// TravelSphere tables
export const destination = pgTable("destination", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  city: text("city").notNull(),
  description: text("description"),
  imageUrl: text("imageUrl"),
  priceStartingFrom: decimal("priceStartingFrom", { precision: 10, scale: 2 }).notNull().default("0"),
  featured: boolean("featured").default(false),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const hotel = pgTable("hotel", {
  id: serial("id").primaryKey(),
  destinationId: integer("destinationId").notNull(),
  hotelName: text("hotelName").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
  pricePerNight: decimal("pricePerNight", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("imageUrl"),
  amenities: text("amenities"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const flight = pgTable("flight", {
  id: serial("id").primaryKey(),
  destinationId: integer("destinationId").notNull(),
  airline: text("airline").notNull(),
  departureLocation: text("departureLocation").notNull(),
  arrivalLocation: text("arrivalLocation").notNull(),
  flightPrice: decimal("flightPrice", { precision: 10, scale: 2 }).notNull(),
  duration: text("duration"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const booking = pgTable("booking", {
  id: serial("id").primaryKey(),
  userId: text("userId").notNull(),
  destinationId: integer("destinationId").notNull(),
  hotelId: integer("hotelId"),
  flightId: integer("flightId"),
  travelDate: date("travelDate").notNull(),
  returnDate: date("returnDate"),
  travelersCount: integer("travelersCount").notNull().default(1),
  bookingStatus: text("bookingStatus").notNull().default("pending"),
  totalPrice: decimal("totalPrice", { precision: 10, scale: 2 }).notNull(),
  referenceNumber: text("referenceNumber").unique(),
  couponId: integer("couponId"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
})

export const payment = pgTable("payment", {
  id: serial("id").primaryKey(),
  bookingId: integer("bookingId").notNull(),
  paymentMethod: text("paymentMethod").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentStatus: text("paymentStatus").notNull().default("pending"),
  paymentDate: timestamp("paymentDate").defaultNow(),
})

export const review = pgTable(
  "review",
  {
    id: serial("id").primaryKey(),
    userId: text("userId").notNull(),
    destinationId: integer("destinationId").notNull(),
    rating: integer("rating").notNull(),
    comment: text("comment"),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
  },
  (table) => [
    check("rating_check", sql`${table.rating} >= 1 AND ${table.rating} <= 5`),
  ]
)

export const coupon = pgTable(
  "coupon",
  {
    id: serial("id").primaryKey(),
    couponCode: text("couponCode").notNull().unique(),
    discountPercentage: integer("discountPercentage").notNull(),
    expiryDate: date("expiryDate").notNull(),
    isActive: boolean("isActive").default(true),
    createdAt: timestamp("createdAt").notNull().defaultNow(),
  },
  (table) => [
    check(
      "discount_check",
      sql`${table.discountPercentage} > 0 AND ${table.discountPercentage} <= 100`
    ),
  ]
)

export const itinerary = pgTable("itinerary", {
  id: serial("id").primaryKey(),
  destinationId: integer("destinationId").notNull(),
  dayNumber: integer("dayNumber").notNull(),
  activityTitle: text("activityTitle").notNull(),
  activityDescription: text("activityDescription").notNull(),
  activityTime: text("activityTime"),
})

export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  destinationId: integer("destinationId").notNull(),
  mediaUrl: text("mediaUrl").notNull(),
  mediaType: text("mediaType").default("image"),
})

// Type exports
export type User = typeof user.$inferSelect
export type Destination = typeof destination.$inferSelect
export type Hotel = typeof hotel.$inferSelect
export type Flight = typeof flight.$inferSelect
export type Booking = typeof booking.$inferSelect
export type Payment = typeof payment.$inferSelect
export type Review = typeof review.$inferSelect
export type Coupon = typeof coupon.$inferSelect
export type Itinerary = typeof itinerary.$inferSelect
export type Media = typeof media.$inferSelect

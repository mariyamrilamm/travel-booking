import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { db } from "@/lib/db"
import { review, destination } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Calendar, Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import { DeleteReviewButton } from "@/components/dashboard/delete-review-button"

async function getUserReviews(userId: string) {
  const reviews = await db
    .select()
    .from(review)
    .where(eq(review.userId, userId))
    .orderBy(desc(review.createdAt))

  const reviewsWithDestinations = await Promise.all(
    reviews.map(async (r) => {
      const dest = await db
        .select()
        .from(destination)
        .where(eq(destination.id, r.destinationId))
        .limit(1)
      return { ...r, destination: dest[0] }
    })
  )

  return reviewsWithDestinations
}

export default async function ReviewsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null

  const reviews = await getUserReviews(session.user.id)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Reviews</h1>
        <p className="text-muted-foreground">
          Manage your destination reviews and ratings
        </p>
      </div>

      {reviews.length > 0 ? (
        <div className="grid gap-4">
          {reviews.map((r) => (
            <Card key={r.id}>
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row">
                  {/* Destination Image */}
                  <div
                    className="h-32 w-full rounded-lg bg-cover bg-center sm:w-48"
                    style={{
                      backgroundImage: `url(${r.destination?.imageUrl || "/placeholder.jpg"})`,
                    }}
                  />

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {r.destination?.name}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {r.destination?.city}, {r.destination?.country}
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-5 w-5 ${
                              star <= r.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {r.comment && (
                      <p className="mt-3 text-muted-foreground">{r.comment}</p>
                    )}

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(r.createdAt).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/destinations/${r.destinationId}`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </Link>
                        </Button>
                        <DeleteReviewButton reviewId={r.id} />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Star className="h-16 w-16 text-muted-foreground/50" />
            <h3 className="mt-4 text-xl font-semibold">No reviews yet</h3>
            <p className="mt-2 text-center text-muted-foreground">
              Share your travel experiences by writing reviews for destinations
              you&apos;ve visited!
            </p>
            <Button className="mt-6" asChild>
              <Link href="/destinations">Browse Destinations</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

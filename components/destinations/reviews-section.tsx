"use client"

import { useState } from "react"
import Image from "next/image"
import { useSession } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Star, MessageSquare, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { toast } from "sonner"
import { createReview } from "@/app/actions"
import { cn } from "@/lib/utils"

interface Review {
  id: number
  userId: string
  destinationId: number
  rating: number
  comment: string | null
  createdAt: Date
  userName: string | null
  userImage: string | null
}

interface ReviewsSectionProps {
  destinationId: number
  reviews: Review[]
  stats: {
    averageRating: string
    totalReviews: number
  }
}

export function ReviewsSection({
  destinationId,
  reviews,
  stats,
}: ReviewsSectionProps) {
  const { data: session } = useSession()
  const [showForm, setShowForm] = useState(false)
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!session?.user) {
      toast.error("Please sign in to leave a review")
      return
    }

    if (rating === 0) {
      toast.error("Please select a rating")
      return
    }

    setIsSubmitting(true)
    try {
      await createReview({
        destinationId,
        rating,
        comment: comment || undefined,
      })
      toast.success("Review submitted successfully!")
      setShowForm(false)
      setRating(0)
      setComment("")
    } catch (error) {
      toast.error("Failed to submit review")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Reviews</h2>
          <div className="mt-1 flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    "h-4 w-4",
                    star <= Math.round(parseFloat(stats.averageRating))
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-muted text-muted"
                  )}
                />
              ))}
            </div>
            <span className="font-medium">{stats.averageRating}</span>
            <span className="text-muted-foreground">
              ({stats.totalReviews} reviews)
            </span>
          </div>
        </div>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          <MessageSquare className="mr-2 h-4 w-4" />
          Write Review
        </Button>
      </div>

      {/* Review Form */}
      {showForm && (
        <div className="mt-6 rounded-xl border bg-muted/30 p-6">
          <div>
            <Label>Your Rating</Label>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1"
                >
                  <Star
                    className={cn(
                      "h-8 w-8 transition-colors",
                      star <= (hoverRating || rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-muted text-muted hover:fill-yellow-200 hover:text-yellow-200"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="comment">Your Review (Optional)</Label>
            <Textarea
              id="comment"
              placeholder="Share your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mt-1.5"
              rows={4}
            />
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Review"
              )}
            </Button>
            <Button variant="ghost" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="mt-8 space-y-6">
        {reviews.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-muted/20 p-8 text-center">
            <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-semibold">No reviews yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Be the first to share your experience!
            </p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="flex gap-4">
              <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-muted">
                {review.userImage ? (
                  <Image
                    src={review.userImage}
                    alt={review.userName || "User"}
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary/10 font-medium text-primary">
                    {review.userName?.charAt(0) || "U"}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{review.userName || "Anonymous"}</h4>
                  <span className="text-sm text-muted-foreground">
                    {format(new Date(review.createdAt), "MMM d, yyyy")}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        "h-3.5 w-3.5",
                        star <= review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted text-muted"
                      )}
                    />
                  ))}
                </div>
                {review.comment && (
                  <p className="mt-2 text-muted-foreground">{review.comment}</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

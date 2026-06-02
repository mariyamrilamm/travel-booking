"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Adventure Traveler",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    content:
      "TravelSphere made planning my dream trip to Japan incredibly easy. The smart itinerary feature saved me hours of research and created the perfect balance of culture, food, and adventure.",
    rating: 5,
    destination: "Tokyo, Japan",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Business Traveler",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    content:
      "As someone who travels frequently for work, I appreciate how seamless the booking process is. The 24/7 support has been invaluable during my international trips.",
    rating: 5,
    destination: "Dubai, UAE",
  },
  {
    id: 3,
    name: "Emma Williams",
    role: "Family Vacationer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    content:
      "We booked our family vacation to Bali through TravelSphere and it exceeded all expectations. The hotel recommendations were perfect for traveling with kids.",
    rating: 5,
    destination: "Bali, Indonesia",
  },
  {
    id: 4,
    name: "David Miller",
    role: "Honeymoon Couple",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    content:
      "Our honeymoon in the Maldives was absolutely magical. TravelSphere handled everything perfectly, from the overwater villa to the romantic sunset cruises.",
    rating: 5,
    destination: "Maldives",
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }

  return (
    <section className="hero-gradient py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Testimonials
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            What Our Travelers Say
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real stories from real travelers who have experienced the
            TravelSphere difference
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative mt-16">
          <div className="overflow-hidden rounded-3xl border bg-card p-8 sm:p-12">
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
              {/* Image */}
              <div className="flex-shrink-0">
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-primary/20 sm:h-40 sm:w-40">
                  <Image
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <Quote className="mx-auto h-10 w-10 text-primary/20 lg:mx-0" />
                <p className="mt-4 text-lg sm:text-xl">
                  {testimonials[activeIndex].content}
                </p>
                <div className="mt-6 flex items-center justify-center gap-1 lg:justify-start">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <div className="mt-4">
                  <p className="font-semibold">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonials[activeIndex].role} •{" "}
                    {testimonials[activeIndex].destination}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={prevTestimonial}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-6 bg-primary"
                      : "bg-primary/20 hover:bg-primary/40"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={nextTestimonial}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

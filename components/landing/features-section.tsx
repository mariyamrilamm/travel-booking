import {
  Sparkles,
  Shield,
  Clock,
  CreditCard,
  HeartHandshake,
  Globe2,
} from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Smart Itinerary",
    description:
      "AI-powered trip planning generates personalized day-by-day itineraries based on your preferences and travel style.",
  },
  {
    icon: Shield,
    title: "Secure Booking",
    description:
      "Book with confidence using our secure payment system. Your personal and payment information is always protected.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description:
      "Our dedicated support team is available around the clock to assist you before, during, and after your trip.",
  },
  {
    icon: CreditCard,
    title: "Best Price Guarantee",
    description:
      "Find a lower price? We will match it. Get the best deals on flights, hotels, and complete travel packages.",
  },
  {
    icon: HeartHandshake,
    title: "Flexible Cancellation",
    description:
      "Plans change. Most of our bookings offer free cancellation up to 24 hours before your trip starts.",
  },
  {
    icon: Globe2,
    title: "Global Coverage",
    description:
      "Access to over 500+ destinations worldwide with carefully curated hotels, flights, and experiences.",
  },
]

export function FeaturesSection() {
  return (
    <section className="hero-gradient py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Why Choose Us
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need for the Perfect Trip
          </h2>
          <p className="mt-4 text-muted-foreground">
            From planning to booking to traveling, we have got you covered with
            features designed for modern travelers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card-hover group rounded-2xl border bg-card p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary">
                <feature.icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

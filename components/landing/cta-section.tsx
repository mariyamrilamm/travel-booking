import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-primary/80 p-8 sm:p-12 lg:p-16">
          {/* Background Elements */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white">
              <Sparkles className="h-4 w-4" />
              Start Your Journey Today
            </div>

            <h2 className="mt-6 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Explore the World?
            </h2>

            <p className="mt-4 max-w-xl text-lg text-white/80">
              Join thousands of travelers who have discovered their perfect
              destinations with TravelSphere. Your next adventure awaits!
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="gap-2 bg-white text-primary hover:bg-white/90"
              >
                <Link href="/destinations">
                  Browse Destinations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/sign-up">Create Free Account</Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-white/60">
              No credit card required • Free cancellation on most bookings
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

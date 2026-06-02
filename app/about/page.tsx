import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Plane,
  Users,
  Globe,
  Shield,
  Heart,
  Award,
  MapPin,
  Star,
} from "lucide-react"

const stats = [
  { label: "Happy Travelers", value: "50K+", icon: Users },
  { label: "Destinations", value: "200+", icon: MapPin },
  { label: "Countries", value: "75+", icon: Globe },
  { label: "5-Star Reviews", value: "10K+", icon: Star },
]

const values = [
  {
    icon: Heart,
    title: "Passion for Travel",
    description:
      "We believe travel transforms lives. Our team is dedicated to creating unforgettable experiences that inspire and connect people around the world.",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description:
      "Your safety is our priority. We partner only with verified hotels, airlines, and tour operators to ensure worry-free travel experiences.",
  },
  {
    icon: Award,
    title: "Excellence in Service",
    description:
      "From planning to return, we provide exceptional service at every step. Our 24/7 support team is always ready to assist you.",
  },
]

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    name: "Michael Chen",
    role: "Head of Operations",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
  {
    name: "Emily Rodriguez",
    role: "Travel Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
  },
  {
    name: "David Kim",
    role: "Technology Lead",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
          </div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Plane className="h-4 w-4" />
                About TravelSphere
              </div>
              <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Making Travel Dreams
                <span className="text-primary"> Come True</span>
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground md:text-xl">
                Since 2015, TravelSphere has been connecting adventurers with
                incredible destinations worldwide. Our mission is to make travel
                accessible, enjoyable, and transformative for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Our Story
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    TravelSphere was born from a simple idea: travel should be
                    effortless and inspiring. Our founders, passionate travelers
                    themselves, experienced the frustrations of complicated
                    booking processes and unreliable services.
                  </p>
                  <p>
                    They envisioned a platform that combines cutting-edge
                    technology with personalized service to create seamless
                    travel experiences. Today, TravelSphere serves millions of
                    travelers, helping them discover new destinations and create
                    lasting memories.
                  </p>
                  <p>
                    From our smart itinerary generator to our curated hotel
                    selections, every feature is designed with one goal in mind:
                    to make your travel dreams a reality.
                  </p>
                </div>
                <Button className="mt-8" asChild>
                  <Link href="/destinations">Start Exploring</Link>
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800"
                    alt="Travel adventure"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 rounded-xl bg-card p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                      <Award className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-bold">Award Winning</div>
                      <div className="text-sm text-muted-foreground">
                        Best Travel Platform 2024
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-muted/30 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Our Values
              </h2>
              <p className="mt-4 text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <Card key={value.title} className="text-center">
                    <CardContent className="pt-6">
                      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">{value.title}</h3>
                      <p className="mt-2 text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Meet Our Team
              </h2>
              <p className="mt-4 text-muted-foreground">
                The passionate people behind TravelSphere
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="mx-auto aspect-square w-40 overflow-hidden rounded-full">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-20 text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ready to Start Your Adventure?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Join millions of travelers who have discovered their dream
              destinations with TravelSphere.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                variant="secondary"
                className="text-primary"
                asChild
              >
                <Link href="/destinations">Explore Destinations</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/sign-up">Create Account</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

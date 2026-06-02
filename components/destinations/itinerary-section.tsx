"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Clock, MapPin, ChevronDown, ChevronUp } from "lucide-react"
import { generateItinerary } from "@/app/actions"
import type { Itinerary } from "@/lib/db/schema"
import { cn } from "@/lib/utils"

interface ItinerarySectionProps {
  destinationId: number
  itineraries: Itinerary[]
}

export function ItinerarySection({
  destinationId,
  itineraries: initialItineraries,
}: ItinerarySectionProps) {
  const [days, setDays] = useState("5")
  const [itineraries, setItineraries] = useState(initialItineraries)
  const [isGenerating, setIsGenerating] = useState(false)
  const [expandedDay, setExpandedDay] = useState<number | null>(1)

  const handleGenerate = async () => {
    setIsGenerating(true)
    const generated = await generateItinerary(destinationId, parseInt(days))
    setItineraries(generated as Itinerary[])
    setExpandedDay(1)
    setIsGenerating(false)
  }

  return (
    <section>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Smart Itinerary Generator</h2>
          <p className="text-sm text-muted-foreground">
            AI-powered day-by-day travel plan
          </p>
        </div>
      </div>

      {/* Generator */}
      <div className="mt-6 rounded-xl border bg-muted/30 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Label htmlFor="days">Number of Days</Label>
            <Input
              id="days"
              type="number"
              min="1"
              max="14"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <Button onClick={handleGenerate} disabled={isGenerating} className="gap-2">
            <Sparkles className="h-4 w-4" />
            {isGenerating ? "Generating..." : "Generate Itinerary"}
          </Button>
        </div>
      </div>

      {/* Itinerary Timeline */}
      {itineraries.length > 0 && (
        <div className="mt-8 space-y-4">
          {itineraries.map((item, index) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl border bg-card transition-all"
            >
              <button
                onClick={() =>
                  setExpandedDay(expandedDay === item.dayNumber ? null : item.dayNumber)
                }
                className="flex w-full items-center justify-between p-4 text-left hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                    {item.dayNumber}
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.activityTitle}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {item.activityTime && (
                        <>
                          <Clock className="h-3.5 w-3.5" />
                          <span>{item.activityTime}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {expandedDay === item.dayNumber ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </button>

              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  expandedDay === item.dayNumber
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                )}
              >
                <div className="border-t px-4 py-4">
                  <p className="text-muted-foreground">
                    {item.activityDescription}
                  </p>
                </div>
              </div>

              {/* Timeline connector */}
              {index < itineraries.length - 1 && (
                <div className="absolute -bottom-4 left-[1.85rem] h-4 w-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      )}

      {itineraries.length === 0 && (
        <div className="mt-8 rounded-xl border border-dashed bg-muted/20 p-8 text-center">
          <Sparkles className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 font-semibold">No itinerary yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Click the button above to generate a personalized day-by-day travel plan
          </p>
        </div>
      )}
    </section>
  )
}

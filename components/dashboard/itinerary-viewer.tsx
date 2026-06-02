import { generateItinerary } from "@/app/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, CalendarDays } from "lucide-react"

interface ItineraryViewerProps {
  destinationId: number
  numberOfDays: number
}

export async function ItineraryViewer({
  destinationId,
  numberOfDays,
}: ItineraryViewerProps) {
  const itinerary = await generateItinerary(destinationId, numberOfDays)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            Your Itinerary
          </CardTitle>
          <Badge variant="secondary">{numberOfDays} Days</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[23px] top-0 h-full w-0.5 bg-border" />

          <div className="space-y-6">
            {itinerary.map((day, index) => (
              <div key={day.id || index} className="relative flex gap-4">
                {/* Day number circle */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shadow-lg">
                  {day.dayNumber}
                </div>

                {/* Content */}
                <div className="flex-1 rounded-lg border bg-card p-4 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-semibold">{day.activityTitle}</h4>
                      {day.activityTime && (
                        <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {day.activityTime}
                        </div>
                      )}
                    </div>
                    <Badge variant="outline">Day {day.dayNumber}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {day.activityDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

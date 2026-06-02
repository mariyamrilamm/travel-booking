import { DestinationForm } from "@/components/admin/destination-form"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NewDestinationPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/admin/destinations">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Add Destination</h1>
          <p className="text-muted-foreground">
            Create a new travel destination
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Destination Details</CardTitle>
          <CardDescription>
            Fill in the information for the new destination
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DestinationForm />
        </CardContent>
      </Card>
    </div>
  )
}

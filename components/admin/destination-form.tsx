"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Loader2, Save } from "lucide-react"
import { createDestination, updateDestination } from "@/app/actions"
import { toast } from "sonner"

interface DestinationFormProps {
  destination?: {
    id: number
    name: string
    country: string
    city: string
    description: string | null
    imageUrl: string | null
    priceStartingFrom: string
    featured: boolean | null
  }
}

export function DestinationForm({ destination }: DestinationFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: destination?.name || "",
    country: destination?.country || "",
    city: destination?.city || "",
    description: destination?.description || "",
    imageUrl: destination?.imageUrl || "",
    priceStartingFrom: destination?.priceStartingFrom || "",
    featured: destination?.featured || false,
  })
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (destination) {
        await updateDestination(destination.id, {
          ...formData,
          priceStartingFrom: parseFloat(formData.priceStartingFrom),
        })
        toast.success("Destination updated successfully")
      } else {
        await createDestination({
          ...formData,
          priceStartingFrom: parseFloat(formData.priceStartingFrom),
        })
        toast.success("Destination created successfully")
      }
      router.push("/admin/destinations")
      router.refresh()
    } catch (error) {
      toast.error(
        destination
          ? "Failed to update destination"
          : "Failed to create destination"
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Destination Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="e.g., Maldives Paradise"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Input
            id="country"
            value={formData.country}
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
            placeholder="e.g., Maldives"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) =>
              setFormData({ ...formData, city: e.target.value })
            }
            placeholder="e.g., Male"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="priceStartingFrom">Starting Price ($)</Label>
          <Input
            id="priceStartingFrom"
            type="number"
            min="0"
            step="0.01"
            value={formData.priceStartingFrom}
            onChange={(e) =>
              setFormData({ ...formData, priceStartingFrom: e.target.value })
            }
            placeholder="e.g., 2500"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="imageUrl">Image URL</Label>
        <Input
          id="imageUrl"
          type="url"
          value={formData.imageUrl}
          onChange={(e) =>
            setFormData({ ...formData, imageUrl: e.target.value })
          }
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Describe the destination..."
          rows={4}
        />
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="featured"
          checked={formData.featured}
          onCheckedChange={(checked) =>
            setFormData({ ...formData, featured: checked })
          }
        />
        <Label htmlFor="featured">Featured Destination</Label>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {destination ? "Updating..." : "Creating..."}
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              {destination ? "Update Destination" : "Create Destination"}
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/destinations")}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}

"use client"

import { useState, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, X, Loader2 } from "lucide-react"

interface DestinationSearchProps {
  initialSearch?: string
}

export function DestinationSearch({ initialSearch }: DestinationSearchProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState(initialSearch || "")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(() => {
      if (searchQuery.trim()) {
        router.push(`/destinations?search=${encodeURIComponent(searchQuery)}`)
      } else {
        router.push("/destinations")
      }
    })
  }

  const clearSearch = () => {
    setSearchQuery("")
    startTransition(() => {
      router.push("/destinations")
    })
  }

  return (
    <form onSubmit={handleSearch} className="mx-auto max-w-xl">
      <div className="glass flex items-center gap-2 rounded-full p-2 shadow-lg">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by destination, country, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 border-0 bg-transparent pl-12 pr-10 text-base shadow-none focus-visible:ring-0"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button type="submit" className="h-12 rounded-full px-6" disabled={isPending}>
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Search"
          )}
        </Button>
      </div>
    </form>
  )
}

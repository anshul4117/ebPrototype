"use client"

import { useState } from "react"
import { ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockBuses, mockRoutes, type Bus } from "@/lib/mock-data"

interface DestinationSearchProps {
  onBusSelect?: (busNo: string) => void
}

export function DestinationSearch({ onBusSelect }: DestinationSearchProps) {
  const [fromDestination, setFromDestination] = useState("")
  const [toDestination, setToDestination] = useState("")
  const [searchResults, setSearchResults] = useState<Bus[]>([])
  const [showResults, setShowResults] = useState(false)

  const getAllDestinations = () => {
    const destinations = new Set<string>()
    mockRoutes.forEach((route) => {
      const [from, to] = route.name.split(" to ")
      destinations.add(from)
      destinations.add(to)
    })
    return Array.from(destinations).sort()
  }

  const searchByDestination = (from: string, to: string) => {
    return mockBuses.filter((bus) => {
      const route = bus.route.toLowerCase()
      const fromLower = from.toLowerCase()
      const toLower = to.toLowerCase()

      // Check if route contains both destinations in correct order
      return route.includes(fromLower) && route.includes(toLower) && route.indexOf(fromLower) < route.indexOf(toLower)
    })
  }

  const destinations = getAllDestinations()

  const handleSearch = () => {
    if (fromDestination && toDestination) {
      const results = searchByDestination(fromDestination, toDestination)
      setSearchResults(results)
      setShowResults(true)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On the way":
        return "bg-green-500"
      case "Ready to Go":
        return "bg-yellow-500"
      case "Not Active":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "On the way":
        return "default"
      case "Ready to Go":
        return "secondary"
      case "Not Active":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">Search by Destination</h3>
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">From</label>
              <Select value={fromDestination} onValueChange={setFromDestination}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select pickup location" />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((dest) => (
                    <SelectItem key={dest} value={dest}>
                      {dest}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">To</label>
              <Select value={toDestination} onValueChange={setToDestination}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select drop location" />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((dest) => (
                    <SelectItem key={dest} value={dest}>
                      {dest}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleSearch} className="h-12 px-6">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {showResults && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">
            Routes from {fromDestination} to {toDestination}
          </h3>

          {searchResults.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">No buses found for this route. Try different destinations.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {searchResults.map((bus) => (
                <Card key={bus.busNo} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-semibold">{bus.busNo}</h4>
                          <Badge variant={getStatusVariant(bus.status)}>
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(bus.status)} mr-2`} />
                            {bus.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{bus.route}</p>
                        <p className="text-sm text-muted-foreground">Current: {bus.location}</p>
                      </div>

                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{bus.eta}</p>
                        <p className="text-xs text-muted-foreground">ETA</p>
                      </div>

                      {onBusSelect && (
                        <Button onClick={() => onBusSelect(bus.busNo)} className="ml-4">
                          Select
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

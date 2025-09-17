"use client"

import { useState, useEffect } from "react"
import { useParams, useSearchParams } from "next/navigation"
import { ArrowLeft, MapPin, Users, Navigation, RefreshCw, Gauge, Phone } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapComponent } from "@/components/map-component"
import { mockBuses, mockRoutes, type Bus } from "@/lib/mock-data"

export default function RouteDetailsPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const routeId = params.id as string
  const highlightedBus = searchParams.get("bus")

  const route = mockRoutes.find((r) => r.id.toString() === routeId)
  const routeBuses = mockBuses.filter(
    (bus) => route && bus.route.includes(route.name.split(" ").pop() || "")
  )

  const [selectedBus, setSelectedBus] = useState<Bus | null>(null)
  const [liveBuses, setLiveBuses] = useState<Bus[]>(routeBuses)
  const [mapCenter, setMapCenter] = useState<[number, number]>([30.7333, 76.7794])
  const [refreshing, setRefreshing] = useState(false)

  // Initialize selected bus
  useEffect(() => {
    if (highlightedBus) {
      const bus = liveBuses.find((b) => b.busNo === highlightedBus)
      if (bus) {
        setSelectedBus(bus)
        setMapCenter(bus.coordinates)
        return
      }
    }

    const activeBuses = liveBuses.filter((bus) => bus.status === "On the way")
    if (activeBuses.length > 0 && !selectedBus) {
      setSelectedBus(activeBuses[0])
      setMapCenter(activeBuses[0].coordinates)
    }
  }, [highlightedBus, liveBuses, selectedBus])

  // Live bus simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveBuses((prev) =>
        prev.map((bus) => {
          if (bus.status !== "On the way" && bus.status !== "Ready to Go") return bus

          const updatedCoordinates: [number, number] = [
            bus.coordinates[0] + (Math.random() - 0.5) * 0.0015,
            bus.coordinates[1] + (Math.random() - 0.5) * 0.0015,
          ]

            const updatedSpeed = Math.max(0, Math.floor(bus.speed + (Math.random() - 0.5) * 10))
          const updatedPassengers = Math.max(
            0,
            Math.min(bus.capacity, bus.currentPassengers + Math.floor((Math.random() - 0.5) * 3))
          )

          // Determine next stop randomly if reached
          const currentStopIndex = bus.route.indexOf(bus.nextStop)
          const reachedNextStop = Math.random() < 0.05
          const nextStop =
            reachedNextStop && currentStopIndex + 1 < bus.route.length
              ? bus.route[currentStopIndex + 1]
              : bus.nextStop

          return {
            ...bus,
            coordinates: updatedCoordinates,
            speed: updatedSpeed,
            currentPassengers: updatedPassengers,
            location: bus.nextStop,
            nextStop: nextStop,
            eta: Math.max(1, Number.parseInt(bus.eta) - Math.floor(Math.random() * 2)).toString(),
          }
        })
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Refresh handler
  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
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

  if (!route) {
    return (
      <div className="max-w-7xl mx-auto px-3 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Route Not Found</h1>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    )
  }

  if (!selectedBus) {
    return (
      <div className="max-w-7xl mx-auto px-3 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">No Bus Selected</h1>
        <p className="text-muted-foreground mb-4">
          Please select a bus to track.
        </p>
        <Link href="/">
          <Button>Back to Search</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-3 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">
              {selectedBus.busNo} - {route.name}
            </h1>
            <p className="text-sm text-muted-foreground">Live tracking</p>
          </div>
        </div>
        <Button onClick={handleRefresh} variant="outline" size="sm" disabled={refreshing}>
          <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Live Bus Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96 rounded-lg overflow-hidden">
                <MapComponent buses={liveBuses} center={mapCenter} height="100%" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Vehicle Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gauge className="h-4 w-4" />
                Vehicle Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-xl font-bold">{selectedBus.eta}</p>
                  <p className="text-xs text-muted-foreground">ETA (mins)</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-xl font-bold">
                    {Math.round((selectedBus.currentPassengers / selectedBus.capacity) * 100)}%
                  </p>
                  <p className="text-xs text-muted-foreground">Capacity</p>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Speed:</span>
                  <span>{selectedBus.speed} km/h</span>
                </div>
                <div className="flex justify-between">
                  <span>Next Stop:</span>
                  <span>{selectedBus.nextStop}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Status:</span>
                  <Badge variant={getStatusVariant(selectedBus.status)} className="text-xs">
                    <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(selectedBus.status)} mr-1`} />
                    {selectedBus.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Passenger Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Passenger Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Occupancy</span>
                <span>{selectedBus.currentPassengers}/{selectedBus.capacity}</span>
              </div>
              <Progress value={(selectedBus.currentPassengers / selectedBus.capacity) * 100} className="h-2" />
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-2 bg-green-50 rounded-lg">
                  <p className="text-lg font-bold text-green-600">
                    {selectedBus.capacity - selectedBus.currentPassengers}
                  </p>
                  <p className="text-xs text-green-600">Available</p>
                </div>
                <div className="p-2 bg-blue-50 rounded-lg">
                  <p className="text-lg font-bold text-blue-600">{selectedBus.currentPassengers}</p>
                  <p className="text-xs text-blue-600">Occupied</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                Live Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse" />
                <div>
                  <p className="text-sm font-medium">Currently at</p>
                  <p className="text-xs text-muted-foreground">{selectedBus.location}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                <div>
                  <p className="text-sm font-medium">Next Stop</p>
                  <p className="text-xs text-muted-foreground">{selectedBus.nextStop}</p>
                </div>
              </div>
              <div className="pt-2 border-t border-border text-xs text-muted-foreground">
                Coordinates: {selectedBus.coordinates[0].toFixed(4)}, {selectedBus.coordinates[1].toFixed(4)} <br />
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </CardContent>
          </Card>

          {/* Route Stops */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Route Stops
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {route.stops.map((stop, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        stop === selectedBus.location
                          ? "bg-green-500 animate-pulse"
                          : stop === selectedBus.nextStop
                          ? "bg-blue-500"
                          : "bg-gray-300"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        stop === selectedBus.location
                          ? "text-green-600 font-medium"
                          : stop === selectedBus.nextStop
                          ? "text-blue-600 font-medium"
                          : "text-foreground"
                      }`}
                    >
                      {stop}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Search, Clock, MapPin, Users, Info, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DestinationSearch } from "@/components/destination-search"
import { mockBuses, mockRoutes } from "@/lib/mock-data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function PassengerHome() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredBuses = mockBuses.filter(
    (bus) =>
      bus.busNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.route.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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

  const handleBusSelect = (busNo: string) => {
    const bus = mockBuses.find((b) => b.busNo === busNo)
    if (bus) {
      const matchingRoute = mockRoutes.find((route) => route.name === bus.route)
      if (matchingRoute) {
        window.location.href = `/route/${matchingRoute.id}?bus=${encodeURIComponent(busNo)}`
      }
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2 text-balance">
          Track Your Bus in Real-Time
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground text-pretty">
          Find buses, check ETAs, and plan your journey efficiently
        </p>
      </div>

      {/* Search Tabs */}
      <div className="max-w-4xl mx-auto mb-6 sm:mb-8">
        <Tabs defaultValue="quick" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="quick">Quick Search</TabsTrigger>
            <TabsTrigger value="destination">Destination Search</TabsTrigger>
          </TabsList>

          <TabsContent value="quick" className="mt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search by bus number or route..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
          </TabsContent>

          <TabsContent value="destination" className="mt-6">
            <DestinationSearch onBusSelect={handleBusSelect} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <Card>
          <CardContent className="flex items-center p-4 sm:p-6">
            <div className="flex items-center space-x-3 sm:space-x-4 w-full">
              <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xl sm:text-2xl font-bold text-foreground">
                  {mockBuses.filter((bus) => bus.status === "On the way").length}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">Buses Running</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-4 sm:p-6">
            <div className="flex items-center space-x-3 sm:space-x-4 w-full">
              <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xl sm:text-2xl font-bold text-foreground">
                  {Math.round(
                    mockBuses
                      .filter((bus) => bus.status === "On the way")
                      .reduce((acc, bus) => acc + Number.parseInt(bus.eta), 0) /
                      mockBuses.filter((bus) => bus.status === "On the way").length,
                  )}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">Avg ETA (mins)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2 lg:col-span-1">
          <CardContent className="flex items-center p-4 sm:p-6">
            <div className="flex items-center space-x-3 sm:space-x-4 w-full">
              <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                <Users className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xl sm:text-2xl font-bold text-foreground">{mockRoutes.length}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Active Routes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Buses List - Only show when using quick search */}
      {searchQuery && (
        <div className="space-y-4 mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4">Search Results</h2>

          {filteredBuses.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">No buses found matching your search.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3 sm:gap-4">
              {filteredBuses.map((bus) => (
                <Card key={bus.busNo} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg sm:text-xl font-semibold text-foreground">{bus.busNo}</h3>
                            <Badge variant={getStatusVariant(bus.status)} className="flex-shrink-0">
                              <div className={`w-2 h-2 rounded-full ${getStatusColor(bus.status)} mr-2`} />
                              <span className="text-xs sm:text-sm">{bus.status}</span>
                            </Badge>
                          </div>
                          <p className="text-sm sm:text-base text-muted-foreground mb-2 text-pretty">{bus.route}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                              <span className="truncate">{bus.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                              <span>
                                {bus.currentPassengers}/{bus.capacity}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <div className="text-center">
                          <p className="text-2xl sm:text-3xl font-bold text-primary">{bus.eta}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">ETA (mins)</p>
                        </div>
                        <Link
                          href={`/route/${mockRoutes.find((r) => r.name === bus.route)?.id || 1}?bus=${encodeURIComponent(bus.busNo)}`}
                        >
                          <Button className="flex items-center space-x-2 h-12 px-6">
                            <MapPin className="h-4 w-4" />
                            <span>Track</span>
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Information Section */}
      <div className="max-w-5xl mx-auto space-y-8 mt-12">
        <div className="text-center">
          <Info className="h-10 w-10 mx-auto text-primary mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">About This Application</h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            This prototype demonstrates how passengers and transport authorities can track public buses in real-time,
            check live locations, and plan journeys more efficiently.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 space-y-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h3 className="font-semibold text-lg">How It Works</h3>
              <p className="text-sm text-muted-foreground">
                Each bus shares its location and status. Passengers can search buses by route or destination, view live
                ETAs, and track movement on a map.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <CheckCircle className="h-6 w-6 text-blue-600" />
              <h3 className="font-semibold text-lg">Why Use It</h3>
              <p className="text-sm text-muted-foreground">
                Save time and reduce uncertainty by knowing exactly when your bus will arrive. Authorities can also
                monitor fleet efficiency and passenger load.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <CheckCircle className="h-6 w-6 text-purple-600" />
              <h3 className="font-semibold text-lg">Future Scope</h3>
              <p className="text-sm text-muted-foreground">
                Planned features include offline support for low-bandwidth areas, push notifications for arrivals, and
                AI-powered route optimization.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      {/* FAQ Section */}
      <div className="mt-12 max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6 text-center">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="space-y-2">
          <AccordionItem value="item-1">
            <AccordionTrigger>How does the bus tracking system work?</AccordionTrigger>
            <AccordionContent>
              Each bus is equipped with a GPS device that updates its live location to our system. The app fetches this data to show you real-time positions and ETAs.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>Do I need internet to use this app?</AccordionTrigger>
            <AccordionContent>
              A stable internet connection is required for live tracking. However, we also provide low-bandwidth support so it works smoothly even with limited connectivity.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>How accurate are the ETAs?</AccordionTrigger>
            <AccordionContent>
              ETAs are calculated using live traffic conditions, bus speed, and route data. While generally accurate, delays can happen due to unpredictable traffic or weather.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger>Can I track multiple routes at once?</AccordionTrigger>
            <AccordionContent>
              Yes, you can search for different routes or bus numbers and view them simultaneously in the results and on the map.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger>What if a bus goes off route?</AccordionTrigger>
            <AccordionContent>
              The system will notify the control authority. For passengers, the app will update the live bus location and ETAs accordingly.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6">
            <AccordionTrigger>Is this service available in all cities?</AccordionTrigger>
            <AccordionContent>
              Currently, the system is being piloted in select cities. We plan to expand to more regions gradually based on adoption and feedback.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger>Do I need to create an account?</AccordionTrigger>
            <AccordionContent>
              No, you can search and track buses without logging in. Account creation is only needed for advanced features like route alerts or favorites.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Filter, RefreshCw, MapPin, BusIcon, Users, Clock, Eye, EyeOff, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapComponent } from "@/components/map-component"
import { mockBuses, mockRoutes } from "@/lib/mock-data"

export default function AuthorityMapView() {
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [routeFilter, setRouteFilter] = useState<string>("all")
  const [refreshing, setRefreshing] = useState(false)
  const [selectedBus, setSelectedBus] = useState<string | null>(null)
  const [showSidebar, setShowSidebar] = useState(false) // Default to false on mobile

  const searchParams = useSearchParams()
  const highlightedBus = searchParams.get("bus")

  useEffect(() => {
    if (highlightedBus) {
      setSelectedBus(highlightedBus)
    }
  }, [highlightedBus])

  const filteredBuses = mockBuses.filter((bus) => {
    const matchesStatus = statusFilter === "all" || bus.status === statusFilter
    const matchesRoute = routeFilter === "all" || bus.route.includes(routeFilter)
    return matchesStatus && matchesRoute
  })

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1500)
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

  const statusCounts = {
    running: filteredBuses.filter((bus) => bus.status === "On the way").length,
    ready: filteredBuses.filter((bus) => bus.status === "Ready to Go").length,
    notActive: filteredBuses.filter((bus) => bus.status === "Not Active").length,
    total: filteredBuses.length,
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Fleet Map View</h1>
          <p className="text-sm sm:text-base text-muted-foreground text-pretty">
            Real-time bus locations and status monitoring
          </p>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          <Button onClick={() => setShowSidebar(!showSidebar)} variant="outline" size="sm" className="lg:hidden">
            {showSidebar ? <X className="h-4 w-4 mr-2" /> : <Menu className="h-4 w-4 mr-2" />}
            {showSidebar ? "Close" : "Filters"}
          </Button>
          <Button onClick={() => setShowSidebar(!showSidebar)} variant="outline" size="sm" className="hidden lg:flex">
            {showSidebar ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showSidebar ? "Hide" : "Show"} Panel
          </Button>
          <Button onClick={handleRefresh} variant="outline" size="sm" disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        </div>
      </div>

      {showSidebar && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setShowSidebar(false)} />
      )}

      <div className="flex flex-col lg:flex-row gap-4 relative">
        {/* Map Section */}
        <Card className={`flex-1 transition-all duration-300 `}>
          <CardHeader className="pb-4">
            <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-base sm:text-lg">Live Fleet Tracking</span>
              </CardTitle>

              {/* Quick Stats - Mobile optimized */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full" />
                  <span>{statusCounts.running} Running</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full" />
                  <span>{statusCounts.ready} Ready</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full" />
                  <span>{statusCounts.notActive} Inactive</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <MapComponent
              buses={filteredBuses}
              center={[30.7333, 76.7794]}
              height="400px" // Reduced height for mobile
            />
          </CardContent>
        </Card>

        <div
          className={`
          fixed lg:absolute top-0 right-0 h-full w-80 max-w-[90vw] bg-background border-l border-border z-50 
          transform transition-transform duration-300 ease-in-out overflow-y-auto
          ${showSidebar ? "translate-x-0" : "translate-x-full"}
          lg:relative lg:w-72 lg:transform-none lg:border-l-0
          ${showSidebar ? "lg:block" : "lg:hidden"}
        `}
        >
          <div className="p-4 space-y-4 sm:space-y-6">
            {/* Mobile close button */}
            <div className="flex items-center justify-between lg:hidden">
              <h2 className="text-lg font-semibold">Filters & Controls</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowSidebar(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Filters */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <Filter className="h-4 w-4" />
                  <span>Filters</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Status</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="On the way">Running</SelectItem>
                      <SelectItem value="Ready to Go">Ready</SelectItem>
                      <SelectItem value="Not Active">Not Active</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Route</label>
                  <Select value={routeFilter} onValueChange={setRouteFilter}>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Filter by route" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Routes</SelectItem>
                      {mockRoutes.map((route) => (
                        <SelectItem key={route.id} value={route.name.split(" ").pop() || ""}>
                          {route.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={() => {
                    setStatusFilter("all")
                    setRouteFilter("all")
                  }}
                  variant="outline"
                  className="w-full h-10"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>

            {/* Fleet Summary */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Fleet Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <BusIcon className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">Running</span>
                    </div>
                    <span className="text-lg font-bold text-green-600">{statusCounts.running}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm font-medium">Ready</span>
                    </div>
                    <span className="text-lg font-bold text-yellow-600">{statusCounts.ready}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-red-600" />
                      <span className="text-sm font-medium">Inactive</span>
                    </div>
                    <span className="text-lg font-bold text-red-600">{statusCounts.notActive}</span>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Total Filtered</span>
                      <span className="text-lg font-bold text-foreground">{statusCounts.total}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Active Buses List */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Active Buses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {filteredBuses.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">No buses match current filters</p>
                  ) : (
                    filteredBuses.map((bus) => (
                      <div
                        key={bus.busNo}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedBus === bus.busNo || highlightedBus === bus.busNo
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setSelectedBus(selectedBus === bus.busNo ? null : bus.busNo)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-foreground text-sm">{bus.busNo}</h4>
                          <Badge variant={getStatusVariant(bus.status)} className="text-xs">
                            <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(bus.status)} mr-1`} />
                            {bus.status}
                          </Badge>
                        </div>

                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{bus.location}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1">
                              <Users className="h-3 w-3" />
                              <span>
                                {bus.currentPassengers}/{bus.capacity}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span className="font-medium text-primary">{bus.eta}</span>
                            </div>
                          </div>
                        </div>

                        {selectedBus === bus.busNo && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <div className="text-xs space-y-1">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Route:</span>
                                <span className="text-foreground font-medium truncate ml-2">{bus.route}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Capacity:</span>
                                <span className="text-foreground font-medium">
                                  {Math.round((bus.currentPassengers / bus.capacity) * 100)}%
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Coordinates:</span>
                                <span className="text-foreground font-medium text-xs">
                                  {bus.coordinates[0].toFixed(4)}, {bus.coordinates[1].toFixed(4)}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

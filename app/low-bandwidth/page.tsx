"use client"

import { useState } from "react"
import { Search, Clock, RefreshCw, Wifi, Signal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockBuses, mockRoutes } from "@/lib/mock-data"

export default function LowBandwidthMode() {
  const [searchQuery, setSearchQuery] = useState("")
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const filteredBuses = mockBuses.filter(
    (bus) =>
      bus.busNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.location.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const activeBuses = filteredBuses.filter((bus) => bus.status === "On the way")

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      setLastUpdated(new Date())
    }, 2000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "On the way":
        return "🟢"
      case "Ready to Go":
        return "🟡"
      case "Not Active":
        return "🔴"
      default:
        return "⚪"
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header with Connection Info */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-1">eBusSuvidha Lite</h1>
            <p className="text-sm text-muted-foreground">Optimized for slow connections</p>
          </div>

          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Signal className="h-4 w-4" />
            <span>Low Bandwidth</span>
          </div>
        </div>

        {/* Connection Status Bar */}
        <div className="bg-muted p-3 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Wifi className="h-4 w-4 text-yellow-600" />
                <span>Slow Connection</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Updated: {formatTime(lastUpdated)}</span>
              </div>
            </div>

            <Button onClick={handleRefresh} variant="outline" size="sm" disabled={refreshing}>
              <RefreshCw className={`h-3 w-3 mr-1 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "Updating..." : "Refresh"}
            </Button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="Search buses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Quick Stats - Text Only */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-green-600">
            {mockBuses.filter((bus) => bus.status === "On the way").length}
          </div>
          <div className="text-xs text-muted-foreground">Running</div>
        </div>

        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-yellow-600">
            {mockBuses.filter((bus) => bus.status === "Ready to Go").length}
          </div>
          <div className="text-xs text-muted-foreground">Ready</div>
        </div>

        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-foreground">{mockRoutes.length}</div>
          <div className="text-xs text-muted-foreground">Routes</div>
        </div>
      </div>

      {/* Bus List - Simplified */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground mb-3">Bus Information ({filteredBuses.length} found)</h2>

        {filteredBuses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No buses found matching your search.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredBuses.map((bus) => (
              <div key={bus.busNo} className="bg-card border rounded-lg p-4">
                {/* Bus Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-foreground">{bus.busNo}</span>
                    <span className="text-sm">{getStatusIcon(bus.status)}</span>
                    <span className="text-sm text-muted-foreground">{bus.status}</span>
                  </div>

                  {bus.status === "On the way" && (
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{bus.eta}</div>
                      <div className="text-xs text-muted-foreground">ETA</div>
                    </div>
                  )}
                </div>

                {/* Bus Details */}
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Route:</span>
                    <span className="text-foreground font-medium">{bus.route}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="text-foreground">{bus.location}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Passengers:</span>
                    <span className="text-foreground">
                      {bus.currentPassengers}/{bus.capacity}
                      <span className="ml-1 text-xs">
                        ({Math.round((bus.currentPassengers / bus.capacity) * 100)}%)
                      </span>
                    </span>
                  </div>

                  {/* Capacity Bar - Simple Text */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-muted-foreground text-xs">Capacity:</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs">
                        {Array.from({ length: 10 }, (_, i) =>
                          i < (bus.currentPassengers / bus.capacity) * 10 ? "█" : "░",
                        ).join("")}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {bus.currentPassengers > bus.capacity * 0.8
                          ? "Full"
                          : bus.currentPassengers > bus.capacity * 0.5
                            ? "Busy"
                            : "Available"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Route Information - Text Only */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-foreground mb-3">Available Routes</h2>
        <div className="space-y-2">
          {mockRoutes.map((route) => {
            const routeBuses = mockBuses.filter((bus) => bus.route.includes(route.name.split(" ").pop() || ""))
            const activeBusCount = routeBuses.filter((bus) => bus.status === "On the way").length

            return (
              <div key={route.id} className="bg-card border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">{route.name}</h3>
                  <span className="text-sm text-muted-foreground">{activeBusCount} active</span>
                </div>

                <div className="text-sm text-muted-foreground">
                  <span>Stops: </span>
                  <span>{route.stops.join(" → ")}</span>
                </div>

                {activeBusCount > 0 && (
                  <div className="mt-2 text-xs">
                    <span className="text-muted-foreground">Next bus: </span>
                    <span className="text-primary font-medium">
                      {routeBuses.find((bus) => bus.status === "On the way")?.eta || "N/A"}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-8 p-4 bg-muted rounded-lg text-center">
        <div className="text-sm text-muted-foreground">
          <p className="mb-1">Low Bandwidth Mode Active</p>
          <p className="text-xs">
            This version uses minimal data and works on slow connections.
            <br />
            Switch to full version when you have better connectivity.
          </p>
        </div>
      </div>
    </div>
  )
}

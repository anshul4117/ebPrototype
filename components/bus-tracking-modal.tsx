"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { MapPin, Users, Gauge, Navigation, AlertTriangle, Map } from "lucide-react"
import { MapComponent } from "@/components/map-component"
import type { Bus } from "@/lib/mock-data"

interface BusTrackingModalProps {
  buses?: Bus[] // make it optional
  isOpen: boolean
  onClose: () => void
}

export function BusTrackingModal({ buses = [], isOpen, onClose }: BusTrackingModalProps) {
  const [liveData, setLiveData] = useState(
    buses.map((bus) => ({
      ...bus,
      coordinates: bus.coordinates || ([30.7333, 76.7794] as [number, number]),
      speed: bus.speed || 0,
      currentPassengers: bus.currentPassengers || 0,
      location: bus.location || "",
      eta: bus.eta || "",
    }))
  )

  // Update liveData when buses prop changes
  useEffect(() => {
    setLiveData(
      buses.map((bus) => ({
        ...bus,
        coordinates: bus.coordinates || ([30.7333, 76.7794] as [number, number]),
        speed: bus.speed || 0,
        currentPassengers: bus.currentPassengers || 0,
        location: bus.location || "",
        eta: bus.eta || "",
      }))
    )
  }, [buses])

  useEffect(() => {
    if (!isOpen || buses.length === 0) return

    const interval = setInterval(() => {
      setLiveData((prev) =>
        prev.map((bus) => {
          if (bus.status !== "On the way" && bus.status !== "Ready to Go") return bus

          const updatedCoordinates: [number, number] = [
            bus.coordinates[0] + (Math.random() - 0.5) * 0.001,
            bus.coordinates[1] + (Math.random() - 0.5) * 0.001,
          ]

          const updatedSpeed = Math.max(0, bus.speed + (Math.random() - 0.5) * 10)
          const updatedPassengers = Math.max(
            0,
            Math.min(bus.capacity, bus.currentPassengers + Math.floor((Math.random() - 0.5) * 3))
          )

          return {
            ...bus,
            coordinates: updatedCoordinates,
            speed: updatedSpeed,
            currentPassengers: updatedPassengers,
          }
        })
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [buses, isOpen])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On the way":
        return "bg-green-500"
      case "Ready to Go":
        return "bg-blue-500"
      case "Not Active":
        return "bg-gray-500"
      case "Under Maintenance":
        return "bg-yellow-500"
      case "Engine Problem":
      case "Brake Issue":
      case "Tire Problem":
        return "bg-red-500"
      case "AC Problem":
        return "bg-orange-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="lg:min-w-6xl max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Live Bus Tracking
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-4 w-4" />
                  Route Tracking - Live Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 rounded-lg overflow-hidden">
                  <MapComponent
                    buses={liveData}
                    center={liveData[0]?.coordinates || [30.7333, 76.7794]}
                    height="100%"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-4">
            {liveData.map((bus) => {
              const isActive = bus.status === "On the way" || bus.status === "Ready to Go"
              return (
                <div key={bus.busNo} className="space-y-4">
                  {/* Live Status Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Navigation className="h-4 w-4" />
                        {bus.busNo} Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Status</span>
                        <Badge className={`${getStatusColor(bus.status)} text-white`}>{bus.status}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Current Location</span>
                        <span className="text-sm text-right max-w-[120px] truncate">{bus.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">ETA to Next Stop</span>
                        <span className="text-sm font-semibold text-blue-600">{bus.eta}</span>
                      </div>
                      {bus.problemDescription && (
                        <div className="bg-red-50 p-2 rounded-md">
                          <div className="flex items-start gap-1">
                            <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                            <p className="text-sm text-red-700">{bus.problemDescription}</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Vehicle Metrics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gauge className="h-4 w-4" />
                        Vehicle Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Speed</span>
                          <span className="text-sm font-semibold">{isActive ? `${Math.round(bus.speed)} km/h` : "0 km/h"}</span>
                        </div>
                        <Progress value={isActive ? (Math.min(bus.speed, 80) / 80) * 100 : 0} className="h-2" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Capacity</span>
                        <span className="text-sm">{bus.capacity}</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Passenger Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        Passenger Info
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isActive ? (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Current Passengers</span>
                            <span className="text-sm font-semibold">{bus.currentPassengers}</span>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Occupancy</span>
                              <span className="text-sm font-semibold">
                                {Math.round((bus.currentPassengers / bus.capacity) * 100)}%
                              </span>
                            </div>
                            <Progress value={(bus.currentPassengers / bus.capacity) * 100} className="h-2" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Available Seats</span>
                            <span className="text-sm font-semibold text-green-600">{bus.capacity - bus.currentPassengers}</span>
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-4 text-muted-foreground">
                          <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">No passenger data available</p>
                          <p className="text-xs">Bus is not currently active</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-4">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Live updates every 3 seconds
        </div>
      </DialogContent>
    </Dialog>
  )
}
  
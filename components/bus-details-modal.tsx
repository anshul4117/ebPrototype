"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { BusIcon, User, Users, MapPin, Clock, Fuel, Wrench, Calendar, Navigation, AlertTriangle } from "lucide-react"
import type { Bus } from "@/lib/mock-data"

interface BusDetailsModalProps {
  bus: Bus | null
  isOpen: boolean
  onClose: () => void
}

export function BusDetailsModal({ bus, isOpen, onClose }: BusDetailsModalProps) {
  if (!bus) return null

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

  const getOccupancyColor = (percentage: number) => {
    if (percentage > 80) return "bg-red-500"
    if (percentage > 60) return "bg-yellow-500"
    return "bg-green-500"
  }

  const isActive = bus.status === "On the way" || bus.status === "Ready to Go"
  const occupancyPercentage = isActive ? (bus.currentPassengers / bus.capacity) * 100 : 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="lg:min-w-4xl max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BusIcon className="h-5 w-5 text-blue-600" />
            Bus Details - {bus.busNo}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BusIcon className="h-4 w-4" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Bus Number</span>
                <span className="text-sm font-semibold">{bus.busNo}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Route</span>
                <span className="text-sm text-right max-w-[150px] truncate">{bus.route}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status</span>
                <Badge className={`${getStatusColor(bus.status)} text-white`}>{bus.status}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Current Location</span>
                <span className="text-sm text-right max-w-[150px] truncate">{bus.location}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Main Station</span>
                <span className="text-sm text-right max-w-[150px] truncate">{bus.mainStation}</span>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Registration Date</span>
                <span className="text-sm">{bus.registrationDate}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Insurance Expiry</span>
                <span className="text-sm">{bus.insuranceExpiry}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Fitness Expiry</span>
                <span className="text-sm">{bus.fitnessExpiry}</span>
              </div>
            </CardContent>
          </Card>

          {/* Staff Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Staff Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Driver Name</span>
                <span className="text-sm font-semibold">{bus.driverName}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Conductor Name</span>
                <span className="text-sm font-semibold">{bus.conductorName}</span>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Departure Time</span>
                <span className="text-sm">{bus.departureTime}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Expected Arrival</span>
                <span className="text-sm">{bus.arrivalTime}</span>
              </div>

              {bus.problemDescription && (
                <>
                  <Separator />
                  <div className="bg-red-50 p-3 rounded-md">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-red-800">Issue Reported</p>
                        <p className="text-sm text-red-700 mt-1">{bus.problemDescription}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Passenger Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Passenger Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isActive ? (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Current Passengers</span>
                    <span className="text-sm font-semibold">{bus.currentPassengers}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Capacity</span>
                    <span className="text-sm">{bus.capacity}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Occupancy Rate</span>
                      <span className="text-sm font-semibold">{Math.round(occupancyPercentage)}%</span>
                    </div>
                    <Progress value={occupancyPercentage} className={`h-3 ${getOccupancyColor(occupancyPercentage)}`} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Available Seats</span>
                    <span className="text-sm font-semibold text-green-600">{bus.capacity - bus.currentPassengers}</span>
                  </div>
                </>
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm font-medium">No Passenger Data Available</p>
                  <p className="text-xs mt-1">Bus is not currently in active service</p>
                  <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                    <p>
                      <strong>Capacity:</strong> {bus.capacity} seats
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Vehicle Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-4 w-4" />
                Vehicle Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium flex items-center gap-1">
                    <Fuel className="h-3 w-3" />
                    Fuel Level
                  </span>
                  <span className="text-sm font-semibold">{bus.fuelLevel}%</span>
                </div>
                <Progress value={bus.fuelLevel} className="h-2" />
                {bus.fuelLevel < 25 && (
                  <div className="flex items-center gap-1 text-red-600 text-xs">
                    <AlertTriangle className="h-3 w-3" />
                    Low fuel warning
                  </div>
                )}
              </div> */}

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Last Maintenance
                </span>
                <span className="text-sm">{bus.lastMaintenance}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Current Speed</span>
                <span className="text-sm">{isActive ? `${bus.speed} km/h` : "0 km/h"}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center gap-1">
                  <Navigation className="h-3 w-3" />
                  Next Stop
                </span>
                <span className="text-sm">{bus.nextStop}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Route Stops Information */}
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Route Stops
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {bus.routeStops.map((stop, index) => (
                <Badge key={stop} variant="outline" className="text-xs">
                  {index + 1}. {stop}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Current Status Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <Clock className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm font-medium">ETA to Next Stop</p>
                <p className="text-lg font-bold text-blue-600">{bus.eta}</p>
              </div>

              <div className="text-center p-4 bg-muted rounded-lg">
                <MapPin className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <p className="text-sm font-medium">Current Location</p>
                <p className="text-sm font-semibold text-green-600">{bus.location}</p>
              </div>

              <div className="text-center p-4 bg-muted rounded-lg">
                <BusIcon className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                <p className="text-sm font-medium">Service Status</p>
                <Badge className={`${getStatusColor(bus.status)} text-white mt-1`}>{bus.status}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  )
}

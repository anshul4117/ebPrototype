"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bus, MapPin, User, Users, Calendar, AlertTriangle } from "lucide-react"
import { mockBuses, type Bus as BusType } from "@/lib/mock-data"
import { BusStatusManager } from "./bus-status-manager"

interface TotalBusesOverviewProps {
  totalBuses: number
  onRefresh: () => void
}

export function TotalBusesOverview({ totalBuses, onRefresh }: TotalBusesOverviewProps) {
  const [open, setOpen] = useState(false)

  const getStatusColor = (status: BusType["status"]) => {
    switch (status) {
      case "On the way":
        return "bg-green-100 text-green-800"
      case "Ready to Go":
        return "bg-blue-100 text-blue-800"
      case "Not Active":
        return "bg-gray-100 text-gray-800"
      case "Under Maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "Engine Problem":
      case "Brake Issue":
      case "Tire Problem":
        return "bg-red-100 text-red-800"
      case "AC Problem":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="h-auto p-0">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{totalBuses}</div>
            <div className="text-sm text-gray-600">Total Buses</div>
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bus className="w-5 h-5" />
            All Buses Overview ({totalBuses} buses)
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockBuses.map((bus) => (
            <Card key={bus.id} className="relative">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{bus.busNo}</CardTitle>
                  <Badge className={getStatusColor(bus.status)}>{bus.status}</Badge>
                </div>
                <p className="text-sm text-gray-600">{bus.route}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="truncate">{bus.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span>
                      {bus.currentPassengers}/{bus.capacity}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4 text-gray-500" />
                    <span>Driver: {bus.driverName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4 text-gray-500" />
                    <span>Conductor: {bus.conductorName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span>Station: {bus.mainStation}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span>Last Maintenance: {bus.lastMaintenance}</span>
                  </div>
                </div>

                {bus.problemDescription && (
                  <div className="bg-red-50 p-2 rounded-md">
                    <div className="flex items-start gap-1">
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                      <p className="text-sm text-red-700">{bus.problemDescription}</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-2">
                  <div className="text-xs text-gray-500">Fuel: {bus.fuelLevel}%</div>
                  <BusStatusManager bus={bus} onStatusUpdated={onRefresh} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

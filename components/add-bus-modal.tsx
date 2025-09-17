"use client"

import type React from "react"
import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { mockRoutes, addBus, type Bus } from "@/lib/mock-data"

interface AddBusModalProps {
  onBusAdded: () => void
}

export function AddBusModal({ onBusAdded }: AddBusModalProps) {
  const [open, setOpen] = useState(false)
  const [timeError, setTimeError] = useState("")
  const [formData, setFormData] = useState({
    busNo: "",
    route: "",
    mainStation: "",
    driverName: "",
    conductorName: "",
    capacity: "",
    routeStops: "",
    departureTime: "",
    arrivalTime: "",
  })

  // -----------------------------
  // Utils
  // -----------------------------
  const validateTimes = (departure: string, arrival: string): string => {
    if (!departure || !arrival) return ""
    const [depHour, depMin] = departure.split(":").map(Number)
    const [arrHour, arrMin] = arrival.split(":").map(Number)
    const depMinutes = depHour * 60 + depMin
    const arrMinutes = arrHour * 60 + arrMin
    let timeDiff = arrMinutes - depMinutes
    if (timeDiff < 0) timeDiff += 24 * 60
    if (timeDiff < 10) return "Minimum travel time is 10 minutes"
    if (timeDiff > 5 * 60) return "Maximum travel time is 5 hours"
    return ""
  }

  const getVehicleNumber = (route: string, busNo: string): string => {
    if (busNo) return busNo
    const routeLower = route.toLowerCase()
    let prefix = "DL1P"
    if (routeLower.includes("meerut")) prefix = "UP14"
    else if (routeLower.includes("chandigarh")) prefix = "CH01"
    else if (routeLower.includes("ludhiana") || routeLower.includes("amritsar") || routeLower.includes("jalandhar"))
      prefix = "PB03"
    else if (routeLower.includes("gurgaon") || routeLower.includes("haryana")) prefix = "HR26"
    else if (routeLower.includes("noida")) prefix = "UP16"

    const randomNum = Math.floor(Math.random() * 9000) + 1000
    const randomLetters =
      String.fromCharCode(65 + Math.floor(Math.random() * 26)) +
      String.fromCharCode(65 + Math.floor(Math.random() * 26))

    return `${prefix} ${randomLetters} ${randomNum}`
  }

  // -----------------------------
  // Handlers
  // -----------------------------
  const handleTimeChange = (field: "departureTime" | "arrivalTime", value: string) => {
    const newFormData = { ...formData, [field]: value }
    setFormData(newFormData)

    if (newFormData.departureTime && newFormData.arrivalTime) {
      const error = validateTimes(newFormData.departureTime, newFormData.arrivalTime)
      setTimeError(error)
    } else {
      setTimeError("")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.departureTime && formData.arrivalTime) {
      const error = validateTimes(formData.departureTime, formData.arrivalTime)
      if (error) {
        setTimeError(error)
        return
      }
    }

    const selectedRoute = mockRoutes.find((r) => r.name === formData.route)
    const stops = formData.routeStops.split(",").map((s) => s.trim()).filter((s) => s.length > 0)

    const newBus: Omit<Bus, "id"> = {
      busNo: getVehicleNumber(formData.route, formData.busNo),
      route: formData.route,
      status: "Ready to Go",
      location: formData.mainStation,
      eta: "0 mins",
      coordinates: [30.7333, 76.7794],
      capacity: Number.parseInt(formData.capacity),
      currentPassengers: 0,
      driverName: formData.driverName,
      conductorName: formData.conductorName,
      mainStation: formData.mainStation,
      departureTime: formData.departureTime || "N/A",
      arrivalTime: formData.arrivalTime || "N/A",
      lastMaintenance: new Date().toISOString().split("T")[0],
      speed: 0,
      nextStop: "N/A",
      routeStops: stops.length > 0 ? stops : selectedRoute?.stops || [],
      registrationDate: new Date().toISOString().split("T")[0],
      insuranceExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      fitnessExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    }

    addBus(newBus)
    onBusAdded()
    setOpen(false)
    setFormData({
      busNo: "",
      route: "",
      mainStation: "",
      driverName: "",
      conductorName: "",
      capacity: "",
      routeStops: "",
      departureTime: "",
      arrivalTime: "",
    })
    setTimeError("")
  }

  // -----------------------------
  // JSX
  // -----------------------------
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add New Bus
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Bus</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Bus Number + Route */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="busNo" className="mb-1">Bus Number (Optional)</Label>
              <Input
                id="busNo"
                value={formData.busNo}
                onChange={(e) => setFormData({ ...formData, busNo: e.target.value })}
                placeholder="Auto-generated based on route"
              />
              <p className="text-sm text-gray-500 mt-1">Leave empty for auto-generation</p>
            </div>
            <div>
              <Label htmlFor="route" className="mb-1">Route</Label>
              <Select
                value={formData.route}
                onValueChange={(value) => setFormData({ ...formData, route: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select route" />
                </SelectTrigger>
                <SelectContent>
                  {mockRoutes.map((route) => (
                    <SelectItem key={route.id} value={route.name}>
                      {route.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Driver + Conductor */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="driverName" className="mb-1">Driver Name</Label>
              <Input
                id="driverName"
                value={formData.driverName}
                onChange={(e) => setFormData({ ...formData, driverName: e.target.value })}
                placeholder="Enter driver name"
                required
              />
            </div>
            <div>
              <Label htmlFor="conductorName" className="mb-1">Conductor Name</Label>
              <Input
                id="conductorName"
                value={formData.conductorName}
                onChange={(e) => setFormData({ ...formData, conductorName: e.target.value })}
                placeholder="Enter conductor name"
                required
              />
            </div>
          </div>

          {/* Main Station + Capacity */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="mainStation" className="mb-1">Main Station</Label>
              <Input
                id="mainStation"
                value={formData.mainStation}
                onChange={(e) => setFormData({ ...formData, mainStation: e.target.value })}
                placeholder="e.g., Delhi ISBT"
                required
              />
            </div>
            <div>
              <Label htmlFor="capacity" className="mb-1">Total Seats</Label>
              <Input
                id="capacity"
                type="number"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                placeholder="e.g., 40"
                min="1"
                required
              />
            </div>
          </div>

          {/* Departure + Arrival */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="departureTime" className="mb-1">Departure Time</Label>
              <Input
                id="departureTime"
                type="time"
                value={formData.departureTime}
                onChange={(e) => handleTimeChange("departureTime", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="arrivalTime" className="mb-1">Expected Arrival Time</Label>
              <Input
                id="arrivalTime"
                type="time"
                value={formData.arrivalTime}
                onChange={(e) => handleTimeChange("arrivalTime", e.target.value)}
                required
              />
            </div>
          </div>

          {timeError && (
            <div className="text-red-500 text-sm bg-red-50 p-2 rounded">{timeError}</div>
          )}

          {/* Route Stops */}
          <div>
            <Label htmlFor="routeStops" className="mb-1">Route Stops (comma separated)</Label>
            <Textarea
              id="routeStops"
              value={formData.routeStops}
              onChange={(e) => setFormData({ ...formData, routeStops: e.target.value })}
              placeholder="e.g., Delhi ISBT, Ghaziabad, Meerut, Haridwar"
              rows={3}
            />
            <p className="text-sm text-gray-500 mt-1">Leave empty to use default route stops</p>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={!!timeError}>
              Add Bus
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

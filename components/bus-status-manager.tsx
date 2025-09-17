"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Settings } from "lucide-react"
import { updateBusStatus, type Bus } from "@/lib/mock-data"

interface BusStatusManagerProps {
  bus: Bus
  onStatusUpdated: () => void
}

const statusOptions = [
  { value: "On the way", label: "On the way", color: "text-green-600" },
  { value: "Ready to Go", label: "Ready to Go", color: "text-blue-600" },
  { value: "Not Active", label: "Not Active", color: "text-gray-600" },
  { value: "Under Maintenance", label: "Under Maintenance", color: "text-yellow-600" },
  { value: "Engine Problem", label: "Engine Problem", color: "text-red-600" },
  { value: "Brake Issue", label: "Brake Issue", color: "text-red-600" },
  { value: "AC Problem", label: "AC Problem", color: "text-orange-600" },
  { value: "Tire Problem", label: "Tire Problem", color: "text-red-600" },
]

export function BusStatusManager({ bus, onStatusUpdated }: BusStatusManagerProps) {
  const [open, setOpen] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState<Bus["status"]>(bus.status)
  const [problemDescription, setProblemDescription] = useState(bus.problemDescription || "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateBusStatus(bus.id, selectedStatus, problemDescription)
    onStatusUpdated()
    setOpen(false)
  }

  const needsProblemDescription = [
    "Engine Problem",
    "Brake Issue",
    "AC Problem",
    "Tire Problem",
    "Under Maintenance",
  ].includes(selectedStatus)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-1" />
          Status
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Bus Status - {bus.busNo}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="status" className="mb-2">Bus Status</Label>
            <Select value={selectedStatus} onValueChange={(value: Bus["status"]) => setSelectedStatus(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <span className={option.color}>{option.label}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {needsProblemDescription && (
            <div>
              <Label htmlFor="problem" className="mb-2">Problem Description</Label>
              <Textarea
                id="problem"
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
                placeholder="Describe the issue or maintenance work needed..."
                rows={3}
                required={needsProblemDescription}
              />
            </div>
          )}

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Update Status
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

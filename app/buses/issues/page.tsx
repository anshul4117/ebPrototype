"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Download, RefreshCw, XCircle, ArrowLeft, Eye, MapPin, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockBuses } from "@/lib/mock-data"
import { BusDetailsModal } from "@/components/bus-details-modal"
import { BusTrackingModal } from "@/components/bus-tracking-modal"
import { BusStatusManager } from "@/components/bus-status-manager"

export default function IssuesBusesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [refreshing, setRefreshing] = useState(false)
  const [selectedBusForDetails, setSelectedBusForDetails] = useState<(typeof mockBuses)[0] | null>(null)
  const [selectedBusForTracking, setSelectedBusForTracking] = useState<(typeof mockBuses)[0] | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showTrackingModal, setShowTrackingModal] = useState(false)
  const router = useRouter()

  const issuesBuses = mockBuses.filter(
    (bus) =>
      bus.status === "Not Active" ||
      bus.status === "Under Maintenance" ||
      bus.status === "Engine Problem" ||
      bus.status === "Brake Issue" ||
      bus.status === "AC Problem" ||
      bus.status === "Tire Problem",
  )

  const filteredBuses = issuesBuses.filter((bus) => {
    const matchesSearch =
      bus.busNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.location.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesSearch
  })

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1500)
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Under Maintenance":
        return "outline"
      case "Engine Problem":
      case "Brake Issue":
      case "AC Problem":
      case "Tire Problem":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Under Maintenance":
        return <XCircle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const handleViewBus = (busNo: string) => {
    const bus = mockBuses.find((b) => b.busNo === busNo)
    if (bus) {
      setSelectedBusForDetails(bus)
      setShowDetailsModal(true)
    }
  }

  const handleTrackBus = (busNo: string) => {
    const bus = mockBuses.find((b) => b.busNo === busNo)
    if (bus) {
      setSelectedBusForTracking(bus)
      setShowTrackingModal(true)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-red-600 mb-2">Issues & Maintenance</h1>
            <p className="text-sm sm:text-base text-muted-foreground text-pretty">
              Buses requiring attention - {issuesBuses.length} buses need service
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          <Button
            onClick={handleRefresh}
            variant="outline"
            size="sm"
            disabled={refreshing}
            className="flex-1 sm:flex-none bg-transparent"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            <span className="sm:inline">Refresh</span>
          </Button>
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            <span className="sm:inline">Export</span>
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            Fleet Issues Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search by bus number, route, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </div>
            </div>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[100px]">Bus No.</TableHead>
                  <TableHead className="min-w-[150px]">Route</TableHead>
                  <TableHead className="min-w-[120px]">Status</TableHead>
                  <TableHead className="min-w-[150px]">Location</TableHead>
                  <TableHead className="min-w-[200px]">Issue Description</TableHead>
                  <TableHead className="min-w-[100px]">Last Maintenance</TableHead>
                  <TableHead className="min-w-[100px]">Driver</TableHead>
                  <TableHead className="text-right min-w-[180px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBuses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No buses with issues found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBuses.map((bus) => (
                    <TableRow key={bus.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">{bus.busNo}</TableCell>
                      <TableCell className="max-w-[200px] truncate">{bus.route}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(bus.status)} className="flex items-center w-fit">
                          {getStatusIcon(bus.status)}
                          <span className="ml-1 text-xs">{bus.status}</span>
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-[150px] truncate">{bus.location}</TableCell>
                      <TableCell className="max-w-[200px]">
                        {bus.problemDescription ? (
                          <div className="text-sm text-red-700 bg-red-50 p-2 rounded">{bus.problemDescription}</div>
                        ) : (
                          <span className="text-muted-foreground text-sm">No description</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{bus.lastMaintenance}</span>
                      </TableCell>
                      <TableCell className="max-w-[120px] truncate">{bus.driverName}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end space-x-1 sm:space-x-2">
                          <BusStatusManager bus={bus} onStatusUpdated={handleRefresh} />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewBus(bus.busNo)}
                            className="h-8 px-2 sm:px-3"
                          >
                            <Eye className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1" />
                            <span className="hidden sm:inline">View</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTrackBus(bus.busNo)}
                            className="h-8 px-2 sm:px-3"
                          >
                            <MapPin className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1" />
                            <span className="hidden sm:inline">Track</span>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Results Summary */}
          {filteredBuses.length > 0 && (
            <div className="mt-4 text-xs sm:text-sm text-muted-foreground">
              Showing {filteredBuses.length} of {issuesBuses.length} buses with issues
            </div>
          )}
        </CardContent>
      </Card>

      <BusDetailsModal
        bus={selectedBusForDetails}
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false)
          setSelectedBusForDetails(null)
        }}
      />

      <BusTrackingModal
        bus={selectedBusForTracking}
        isOpen={showTrackingModal}
        onClose={() => {
          setShowTrackingModal(false)
          setSelectedBusForTracking(null)
        }}
      />
    </div>
  )
}

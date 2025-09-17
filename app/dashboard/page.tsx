"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Filter, Download, RefreshCw, BusIcon, Clock, CheckCircle, XCircle, Eye, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mockBuses } from "@/lib/mock-data"
import { BusDetailsModal } from "@/components/bus-details-modal"
import { BusTrackingModal } from "@/components/bus-tracking-modal"
import { AddBusModal } from "@/components/add-bus-modal"
import { BusStatusManager } from "@/components/bus-status-manager"
import { TotalBusesOverview } from "@/components/total-buses-overview"

export default function AuthorityDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [refreshing, setRefreshing] = useState(false)
  const [selectedBusForDetails, setSelectedBusForDetails] = useState<(typeof mockBuses)[0] | null>(null)
  const [selectedBusForTracking, setSelectedBusForTracking] = useState<(typeof mockBuses)[0] | null>(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showTrackingModal, setShowTrackingModal] = useState(false)
  const router = useRouter()

  const dynamicStats = {
    totalBuses: mockBuses.length,
    onTheWay: mockBuses.filter((bus) => bus.status === "On the way").length,
    readyToGo: mockBuses.filter((bus) => bus.status === "Ready to Go").length,
    notOperational: mockBuses.filter(
      (bus) =>
        bus.status === "Not Active" ||
        bus.status === "Under Maintenance" ||
        bus.status === "Engine Problem" ||
        bus.status === "Brake Issue" ||
        bus.status === "AC Problem" ||
        bus.status === "Tire Problem",
    ).length,
  }

  const filteredBuses = mockBuses.filter((bus) => {
    const matchesSearch =
      bus.busNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || bus.status === statusFilter

    return matchesSearch && matchesStatus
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

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "On the way":
        return "default"
      case "Ready to Go":
        return "secondary"
      case "Not Active":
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
      case "On the way":
        return <BusIcon className="h-4 w-4" />
      case "Ready to Go":
        return <CheckCircle className="h-4 w-4" />
      case "Not Active":
      case "Under Maintenance":
      case "Engine Problem":
      case "Brake Issue":
      case "AC Problem":
      case "Tire Problem":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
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
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Authority Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground text-pretty">
            Monitor and manage bus operations in real-time
          </p>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          <AddBusModal onBusAdded={handleRefresh} />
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

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => router.push("/buses")}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Total Buses</p>
                <p className="text-xl sm:text-3xl font-bold text-green-600">
                  {dynamicStats.totalBuses}
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-green-100 rounded-lg flex-shrink-0">
                <BusIcon className="h-4 w-4 sm:h-6 sm:w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-2 sm:mt-4">
              <div className="flex items-center text-xs sm:text-sm text-green-600">
                <span>Fleet capacity</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRefresh();
                  }}
                  className="ml-2 text-xs text-muted-foreground hover:text-green-600"
                >
                  Refresh
                </button>
              </div>
            </div>
          </CardContent>
        </Card>


        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => router.push("/buses/on-the-way")}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">On the Way</p>
                <p className="text-xl sm:text-3xl font-bold text-green-600">{dynamicStats.onTheWay}</p>
              </div>
              <div className="p-2 sm:p-3 bg-green-100 rounded-lg flex-shrink-0">
                <BusIcon className="h-4 w-4 sm:h-6 sm:w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-2 sm:mt-4">
              <div className="flex items-center text-xs sm:text-sm text-green-600">
                <span>{Math.round((dynamicStats.onTheWay / dynamicStats.totalBuses) * 100)}% of fleet</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => router.push("/buses/ready-to-go")}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Ready to Go</p>
                <p className="text-xl sm:text-3xl font-bold text-blue-600">{dynamicStats.readyToGo}</p>
              </div>
              <div className="p-2 sm:p-3 bg-blue-100 rounded-lg flex-shrink-0">
                <CheckCircle className="h-4 w-4 sm:h-6 sm:w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-2 sm:mt-4">
              <div className="flex items-center text-xs sm:text-sm text-blue-600">
                <span>Available for dispatch</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => router.push("/buses/issues")}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Issues/Maintenance</p>
                <p className="text-xl sm:text-3xl font-bold text-red-600">{dynamicStats.notOperational}</p>
              </div>
              <div className="p-2 sm:p-3 bg-red-100 rounded-lg flex-shrink-0">
                <XCircle className="h-4 w-4 sm:h-6 sm:w-6 text-red-600" />
              </div>
            </div>
            <div className="mt-2 sm:mt-4">
              <div className="flex items-center text-xs sm:text-sm text-red-600">
                <span>Requires attention</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl">Fleet Management</CardTitle>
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

            <div className="flex items-center">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48 h-12">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="On the way">On the Way</SelectItem>
                  <SelectItem value="Ready to Go">Ready to Go</SelectItem>
                  <SelectItem value="Not Active">Not Active</SelectItem>
                  <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                  <SelectItem value="Engine Problem">Engine Problem</SelectItem>
                  <SelectItem value="Brake Issue">Brake Issue</SelectItem>
                  <SelectItem value="AC Problem">AC Problem</SelectItem>
                  <SelectItem value="Tire Problem">Tire Problem</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[100px]">Bus No.</TableHead>
                  <TableHead className="min-w-[150px]">Route</TableHead>
                  <TableHead className="min-w-[120px]">Status</TableHead>
                  <TableHead className="min-w-[150px]">Current Location</TableHead>
                  <TableHead className="min-w-[80px]">ETA</TableHead>
                  <TableHead className="min-w-[100px]">Passengers</TableHead>
                  <TableHead className="min-w-[100px]">Driver</TableHead>
                  <TableHead className="text-right min-w-[180px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBuses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No buses found matching your criteria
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
                      <TableCell>
                        <span
                          className={`font-medium ${bus.status === "On the way" ? "text-primary" : "text-muted-foreground"
                            }`}
                        >
                          {bus.eta}
                        </span>
                      </TableCell>
                      <TableCell>
                        {bus.status === "On the way" || bus.status === "Ready to Go" ? (
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">
                              {bus.currentPassengers}/{bus.capacity}
                            </span>
                            <div className="w-12 sm:w-16 bg-muted rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${(bus.currentPassengers / bus.capacity) > 0.8
                                  ? "bg-red-500"
                                  : bus.currentPassengers / bus.capacity > 0.6
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                                  }`}
                                style={{
                                  width: `${Math.min((bus.currentPassengers / bus.capacity) * 100, 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-sm">N/A</span>
                        )}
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
              Showing {filteredBuses.length} of {dynamicStats.totalBuses} buses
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
        buses={selectedBusForTracking ? [selectedBusForTracking] : []}
        isOpen={showTrackingModal}
        onClose={() => {
          setShowTrackingModal(false)
          setSelectedBusForTracking(null)
        }}
      />
    </div>
  )
}

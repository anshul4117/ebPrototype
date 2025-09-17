"use client"

import { useEffect, useRef } from "react"
import type { Bus } from "@/lib/mock-data"

// Leaflet imports with dynamic loading to avoid SSR issues
let L: any

interface MapComponentProps {
  buses: Bus[]
  center?: [number, number]
  zoom?: number
  height?: string
}

export function MapComponent({ buses, center = [30.7333, 76.7794], zoom = 12, height = "400px" }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])

  useEffect(() => {
    // Dynamically import Leaflet to avoid SSR issues
    const initMap = async () => {
      if (typeof window === "undefined") return

      if (!L) {
        L = (await import("leaflet")).default

        // Import CSS
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        document.head.appendChild(link)
      }

      if (mapRef.current && !mapInstanceRef.current) {
        // Initialize map
        mapInstanceRef.current = L.map(mapRef.current).setView(center, zoom)

        // Add tile layer
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
        }).addTo(mapInstanceRef.current)
      }

      // Clear existing markers
      markersRef.current.forEach((marker) => {
        mapInstanceRef.current.removeLayer(marker)
      })
      markersRef.current = []

      buses.forEach((bus) => {
        let iconColor = "#6b7280" // gray for default
        const statusText = bus.status

        if (bus.status === "On the way") {
          iconColor = "#22c55e" // green-500 to match other components
        } else if (bus.status === "Ready to Go") {
          iconColor = "#eab308" // yellow
        } else if (bus.status === "Not Active") {
          iconColor = "#dc2626" // red
        }

        // Custom bus icon with dynamic color
        const busIcon = L.divIcon({
          html: `<div style="background: ${iconColor}; color: white; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">🚌</div>`,
          className: "custom-bus-icon",
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        })

        const marker = L.marker(bus.coordinates, { icon: busIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup(`
            <div style="font-family: system-ui; min-width: 220px;">
              <h3 style="margin: 0 0 8px 0; color: ${iconColor}; font-size: 16px; font-weight: bold;">${bus.busNo}</h3>
              <p style="margin: 4px 0; color: #4b5563;"><strong>Route:</strong> ${bus.route}</p>
              <p style="margin: 4px 0; color: #4b5563;"><strong>Location:</strong> ${bus.location}</p>
              <p style="margin: 4px 0; color: #4b5563;"><strong>ETA:</strong> ${bus.eta}</p>
              <p style="margin: 4px 0; color: #4b5563;"><strong>Passengers:</strong> ${bus.currentPassengers}/${bus.capacity}</p>
              <div style="margin-top: 8px; padding: 4px 8px; background: ${bus.status === "On the way" ? "#dcfdf7" : bus.status === "Ready to Go" ? "#fef3c7" : "#fee2e2"}; color: ${bus.status === "On the way" ? "#065f46" : bus.status === "Ready to Go" ? "#92400e" : "#991b1b"}; border-radius: 4px; font-size: 12px; text-align: center;">
                ${statusText}
              </div>
            </div>
          `)

        markersRef.current.push(marker)
      })
    }

    initMap()

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        markersRef.current.forEach((marker) => {
          mapInstanceRef.current.removeLayer(marker)
        })
        markersRef.current = []
      }
    }
  }, [buses, center, zoom])

  return (
    <div ref={mapRef} style={{ height, width: "100%" }} className="rounded-lg border border-border overflow-hidden" />
  )
}

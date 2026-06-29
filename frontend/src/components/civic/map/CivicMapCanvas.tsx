'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import type { CivicIssue, MapCoordinates } from '@/lib/civic/types'
import { createIssueMarkerHtml } from './marker-icon'

const SATELLITE_TILES =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
const STREET_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

export type MapTileStyle = 'satellite' | 'street'

interface CivicMapCanvasProps {
  issues: CivicIssue[]
  center: MapCoordinates
  tileStyle: MapTileStyle
  onMarkerClick: (issue: CivicIssue) => void
  onMapClick: (coords: MapCoordinates) => void
}

export function CivicMapCanvas({
  issues,
  center,
  tileStyle,
  onMarkerClick,
  onMapClick,
}: CivicMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const tileLayerRef = useRef<L.TileLayer | null>(null)
  const markersLayerRef = useRef<L.LayerGroup | null>(null)
  const onMarkerClickRef = useRef(onMarkerClick)
  const onMapClickRef = useRef(onMapClick)

  useEffect(() => {
    onMarkerClickRef.current = onMarkerClick
    onMapClickRef.current = onMapClick
  }, [onMarkerClick, onMapClick])

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return
    }

    const map = L.map(containerRef.current, { zoomControl: true }).setView(
      [center.lat, center.lng],
      14
    )

    const tileLayer = L.tileLayer(
      tileStyle === 'satellite' ? SATELLITE_TILES : STREET_TILES,
      {
        attribution:
          tileStyle === 'satellite'
            ? 'Tiles &copy; Esri'
            : '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }
    ).addTo(map)

    map.on('click', (event) => {
      onMapClickRef.current({ lat: event.latlng.lat, lng: event.latlng.lng })
    })

    mapRef.current = map
    tileLayerRef.current = tileLayer
    markersLayerRef.current = L.layerGroup().addTo(map)

    return () => {
      map.remove()
      mapRef.current = null
      tileLayerRef.current = null
      markersLayerRef.current = null
    }
    // Map instance is created once; center and tiles update in separate effects.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!mapRef.current) {
      return
    }
    mapRef.current.setView([center.lat, center.lng], mapRef.current.getZoom())
  }, [center.lat, center.lng])

  useEffect(() => {
    if (!tileLayerRef.current || !mapRef.current) {
      return
    }

    mapRef.current.removeLayer(tileLayerRef.current)

    const tileLayer = L.tileLayer(
      tileStyle === 'satellite' ? SATELLITE_TILES : STREET_TILES,
      {
        attribution:
          tileStyle === 'satellite'
            ? 'Tiles &copy; Esri'
            : '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }
    ).addTo(mapRef.current)

    tileLayerRef.current = tileLayer
  }, [tileStyle])

  useEffect(() => {
    if (!markersLayerRef.current) {
      return
    }

    markersLayerRef.current.clearLayers()

    issues.forEach((issue) => {
      const icon = L.divIcon({
        html: createIssueMarkerHtml(issue),
        className: '',
        iconSize: [28, 28],
        iconAnchor: [14, 28],
      })

      const marker = L.marker([issue.lat, issue.lng], { icon })
      marker.on('click', (event) => {
        L.DomEvent.stopPropagation(event)
        onMarkerClickRef.current(issue)
      })
      markersLayerRef.current?.addLayer(marker)
    })
  }, [issues])

  return <div ref={containerRef} className="h-full w-full" />
}

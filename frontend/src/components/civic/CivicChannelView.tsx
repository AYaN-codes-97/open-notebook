'use client'

import { useMemo, useState } from 'react'
import { MapPin, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { CivicMap } from '@/components/civic/map/CivicMap'
import type { MapTileStyle } from '@/components/civic/map/CivicMapCanvas'
import { IssueDetailsPanel } from '@/components/civic/IssueDetailsPanel'
import { NewIssueDialog } from '@/components/civic/NewIssueDialog'
import { DEFAULT_MAP_CENTER } from '@/lib/civic/constants'
import { useCivicIssues } from '@/lib/hooks/use-civic-issues'
import { useGeolocation } from '@/lib/hooks/use-geolocation'
import type { CivicIssue, MapCoordinates } from '@/lib/civic/types'

interface CivicChannelViewProps {
  embedded?: boolean
}

export function CivicChannelView({ embedded = false }: CivicChannelViewProps) {
  const { issues, isLoaded, addIssue } = useCivicIssues()
  const { location, error: locationError, isLoading: isLocating } = useGeolocation()
  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null)
  const [isReportOpen, setIsReportOpen] = useState(false)
  const [reportPosition, setReportPosition] = useState<MapCoordinates | null>(null)
  const [tileStyle, setTileStyle] = useState<MapTileStyle>('satellite')

  const mapCenter = useMemo<MapCoordinates>(() => {
    if (location) {
      return { lat: location.latitude, lng: location.longitude }
    }
    return DEFAULT_MAP_CENTER
  }, [location])

  const openReportDialog = (position: MapCoordinates) => {
    setSelectedIssue(null)
    setReportPosition(position)
    setIsReportOpen(true)
  }

  const handleMapClick = (coords: MapCoordinates) => {
    if (selectedIssue) {
      setSelectedIssue(null)
      return
    }
    openReportDialog(coords)
  }

  const handleSubmitIssue = (
    input: Parameters<typeof addIssue>[0],
    mediaUrls: string[]
  ) => {
    if (!reportPosition) {
      return
    }
    const created = addIssue(input, reportPosition, mediaUrls)
    setSelectedIssue(created)
    setReportPosition(null)
  }

  if (!isLoaded) {
    return (
      <div className="flex h-full items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="relative flex h-full min-h-0 flex-1 flex-col">
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between gap-3 border-b bg-background/90 p-3 backdrop-blur-sm">
        {!embedded ? (
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-amber-600">
              Channel
            </p>
            <h1 className="text-lg font-semibold">Civic Lens</h1>
            <p className="text-xs text-muted-foreground">
              Report local issues on the map. POC — saved in this browser only.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Click the map to report an issue</p>
        )}
        <div className={`flex items-center gap-2 ${embedded ? 'ml-auto' : ''}`}>
          <Select
            value={tileStyle}
            onValueChange={(value) => setTileStyle(value as MapTileStyle)}
          >
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="satellite">Satellite</SelectItem>
              <SelectItem value="street">Street</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" onClick={() => openReportDialog(mapCenter)}>
            <Plus className="mr-1 h-4 w-4" />
            Report
          </Button>
        </div>
      </div>

      <div className={embedded ? 'relative min-h-0 flex-1 pt-14' : 'relative min-h-0 flex-1 pt-[88px]'}>
        {isLocating && !location ? (
          <div className="flex h-full items-center justify-center bg-muted">
            <div className="text-center space-y-2">
              <LoadingSpinner />
              <p className="text-sm text-muted-foreground">Getting your location…</p>
            </div>
          </div>
        ) : (
          <CivicMap
            issues={issues}
            center={mapCenter}
            tileStyle={tileStyle}
            onMarkerClick={setSelectedIssue}
            onMapClick={handleMapClick}
          />
        )}

        {(locationError || !location) && !isLocating && (
          <div className="pointer-events-none absolute left-3 top-3 z-10 max-w-xs rounded-md border bg-background/95 p-2 text-xs text-muted-foreground shadow-sm">
            <MapPin className="mb-1 inline h-3 w-3" />{' '}
            {locationError ?? 'Using default map center until location is available.'}
          </div>
        )}

        <div className="pointer-events-none absolute left-3 bottom-3 z-10 rounded-md border bg-background/95 px-3 py-2 text-xs shadow-sm">
          {issues.length} issue{issues.length === 1 ? '' : 's'} on map · click map to
          report
        </div>

        {selectedIssue && (
          <IssueDetailsPanel
            issue={selectedIssue}
            onClose={() => setSelectedIssue(null)}
          />
        )}
      </div>

      <NewIssueDialog
        open={isReportOpen}
        position={reportPosition}
        onClose={() => {
          setIsReportOpen(false)
          setReportPosition(null)
        }}
        onSubmit={handleSubmitIssue}
      />
    </div>
  )
}

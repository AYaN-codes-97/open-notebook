'use client'

import dynamic from 'next/dynamic'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import type { CivicIssue, MapCoordinates } from '@/lib/civic/types'
import type { MapTileStyle } from './CivicMapCanvas'

const CivicMapCanvas = dynamic(
  () => import('./CivicMapCanvas').then((mod) => mod.CivicMapCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <LoadingSpinner />
      </div>
    ),
  }
)

interface CivicMapProps {
  issues: CivicIssue[]
  center: MapCoordinates
  tileStyle: MapTileStyle
  onMarkerClick: (issue: CivicIssue) => void
  onMapClick: (coords: MapCoordinates) => void
}

export function CivicMap(props: CivicMapProps) {
  return <CivicMapCanvas {...props} />
}

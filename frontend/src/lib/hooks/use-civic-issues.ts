'use client'

import { useCallback, useEffect, useState } from 'react'
import { loadCivicIssues, saveCivicIssues } from '@/lib/civic/storage'
import type { CivicIssue, CivicIssueInput, MapCoordinates } from '@/lib/civic/types'

export function useCivicIssues() {
  const [issues, setIssues] = useState<CivicIssue[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIssues(loadCivicIssues())
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      saveCivicIssues(issues)
    }
  }, [issues, isLoaded])

  const addIssue = useCallback(
    (input: CivicIssueInput, position: MapCoordinates, mediaUrls: string[]) => {
      const newIssue: CivicIssue = {
        id: `issue-${Date.now()}`,
        ...input,
        lat: position.lat,
        lng: position.lng,
        mediaUrls,
        createdAt: Date.now(),
      }
      setIssues((prev) => [...prev, newIssue])
      return newIssue
    },
    []
  )

  return { issues, isLoaded, addIssue }
}

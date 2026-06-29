'use client'

import { useEffect, useState } from 'react'
import type { GeolocationCoordinates } from '@/lib/civic/types'

interface GeolocationState {
  location: GeolocationCoordinates | null
  error: string | null
  isLoading: boolean
}

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    error: null,
    isLoading: true,
  })

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        location: null,
        error: 'Geolocation is not supported by your browser.',
        isLoading: false,
      })
      return
    }

    const handleSuccess = (position: GeolocationPosition) => {
      setState({
        location: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        },
        error: null,
        isLoading: false,
      })
    }

    const handleError = (error: GeolocationPositionError) => {
      setState({
        location: null,
        error: error.message,
        isLoading: false,
      })
    }

    const watchId = navigator.geolocation.watchPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000,
    })

    return () => navigator.geolocation.clearWatch(watchId)
  }, [])

  return state
}

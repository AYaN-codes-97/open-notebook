export interface CivicIssue {
  id: string
  title: string
  description: string
  category: string
  lat: number
  lng: number
  mediaUrls: string[]
  createdAt: number
}

export interface CivicIssueInput {
  title: string
  description: string
  category: string
}

export interface MapCoordinates {
  lat: number
  lng: number
}

export interface GeolocationCoordinates {
  latitude: number
  longitude: number
  accuracy: number
}

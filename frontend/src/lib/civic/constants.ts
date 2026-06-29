import type { CivicIssue, MapCoordinates } from './types'

export const CIVIC_CATEGORIES = [
  'Pothole',
  'Graffiti',
  'Broken Streetlight',
  'Trash',
  'Park Maintenance',
  'Other',
] as const

export const DEFAULT_MAP_CENTER: MapCoordinates = {
  lat: 34.0522,
  lng: -118.2437,
}

export const MOCK_ISSUES: CivicIssue[] = [
  {
    id: 'issue-1',
    title: 'Large Pothole on Main St',
    description:
      'A very large and dangerous pothole in the middle of the road near the intersection.',
    category: 'Pothole',
    lat: 34.0522,
    lng: -118.2437,
    mediaUrls: ['https://images.unsplash.com/photo-1517524008697-84bbe3c3fd2a?w=400&h=300&fit=crop'],
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'issue-2',
    title: 'Graffiti on Park Wall',
    description:
      'Someone spray-painted graffiti on the main wall of the central park playground.',
    category: 'Graffiti',
    lat: 34.055,
    lng: -118.245,
    mediaUrls: ['https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400&h=300&fit=crop'],
    createdAt: Date.now() - 172800000,
  },
  {
    id: 'issue-3',
    title: 'Flickering Streetlight',
    description:
      'The streetlight at the corner of Oak & 4th has been flickering for a week.',
    category: 'Broken Streetlight',
    lat: 34.05,
    lng: -118.24,
    mediaUrls: ['https://images.unsplash.com/photo-1519501025264-65baa15e35ca?w=400&h=300&fit=crop'],
    createdAt: Date.now() - 604800000,
  },
]

export const CATEGORY_COLORS: Record<string, string> = {
  Pothole: '#f59e0b',
  Graffiti: '#a855f7',
  'Broken Streetlight': '#3b82f6',
  Trash: '#22c55e',
  'Park Maintenance': '#14b8a6',
  Other: '#6b7280',
}

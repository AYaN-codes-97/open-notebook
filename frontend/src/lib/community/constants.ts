import type { Channel, Publication } from './types'

export const CHANNELS: Channel[] = [
  {
    slug: 'civic',
    name: 'Civic Lens',
    description: 'Report potholes, graffiti, and street issues with map pins.',
    longDescription:
      'Join neighbors to report local issues, pin them on a map, and track what matters in your area.',
    href: '/channels/civic',
    colorClass: 'text-amber-600',
    accentBg: 'bg-amber-500/10',
    memberCount: 1240,
    postCount: 340,
    available: true,
    features: ['Map reports', 'Photo upload', 'Community feed'],
  },
  {
    slug: 'geopolitics',
    name: 'Geopolitics',
    description: 'Research conflicts and policy with map-backed notebooks.',
    longDescription:
      'Publish analysis on global issues with citable sources, maps, and searchable depth.',
    href: '/channels/geopolitics',
    colorClass: 'text-rose-600',
    accentBg: 'bg-rose-500/10',
    memberCount: 890,
    postCount: 120,
    available: true,
    features: ['Event maps', 'Citations', 'Source bundles'],
  },
  {
    slug: 'trek',
    name: 'Trek & Routes',
    description: 'Plan routes and mark itinerary stops on the map.',
    longDescription:
      'Share trek research, day-by-day itineraries, and trail notes with the hiking community.',
    href: '/channels/trek',
    colorClass: 'text-emerald-600',
    accentBg: 'bg-emerald-500/10',
    memberCount: 412,
    postCount: 58,
    available: false,
    features: ['Route maps', 'Itinerary', 'Trail notes'],
  },
  {
    slug: 'geology',
    name: 'Geology',
    description: 'Document underrated sites and field observations.',
    longDescription:
      "Pin geological formations, share field notes, and build on each other's site research.",
    href: '/channels/geology',
    colorClass: 'text-stone-600',
    accentBg: 'bg-stone-500/10',
    memberCount: 203,
    postCount: 41,
    available: false,
    features: ['Site pins', 'Field notes', 'Collections'],
  },
]

export const MOCK_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    channelSlug: 'geopolitics',
    title: 'Hormuz: who patrols what in 2026',
    hook: 'Three chokepoints matter more than most headlines suggest. Here is a map-backed breakdown with citable sources.',
    author: '@alex',
    publishedAt: Date.now() - 2 * 86400000,
    voteCount: 847,
    commentCount: 34,
    citationCount: 12,
    hasMap: true,
    sourceCount: 8,
  },
  {
    id: 'pub-2',
    channelSlug: 'civic',
    title: 'Pothole cluster — Main St & 4th',
    hook: 'Eight reports in two blocks. Pinning the pattern so the city can prioritize repairs.',
    author: '@maria',
    publishedAt: Date.now() - 5 * 3600000,
    voteCount: 203,
    commentCount: 12,
    citationCount: 3,
    hasMap: true,
    sourceCount: 2,
  },
  {
    id: 'pub-3',
    channelSlug: 'geopolitics',
    title: 'Red Sea shipping — insurance and routing shifts',
    hook: 'How carriers are rerouting and what it means for Hormuz-adjacent ports.',
    author: '@sam',
    publishedAt: Date.now() - 86400000,
    voteCount: 412,
    commentCount: 19,
    citationCount: 7,
    hasMap: true,
    sourceCount: 11,
  },
  {
    id: 'pub-4',
    channelSlug: 'civic',
    title: 'Broken streetlights — Oak & 4th corridor',
    hook: 'Flickering lights reported across six intersections. Community map of affected blocks.',
    author: '@jordan',
    publishedAt: Date.now() - 3 * 86400000,
    voteCount: 156,
    commentCount: 8,
    citationCount: 1,
    hasMap: true,
    sourceCount: 1,
  },
]

export function getChannel(slug: string): Channel | undefined {
  return CHANNELS.find((c) => c.slug === slug)
}

export function getPublication(id: string): Publication | undefined {
  return MOCK_PUBLICATIONS.find((p) => p.id === id)
}

export function getPublicationsForChannel(slug: string): Publication[] {
  return MOCK_PUBLICATIONS.filter((p) => p.channelSlug === slug)
}

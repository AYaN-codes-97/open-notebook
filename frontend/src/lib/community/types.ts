export type ChannelSlug = 'civic' | 'geopolitics' | 'trek' | 'geology'

export interface Channel {
  slug: ChannelSlug | string
  name: string
  description: string
  longDescription: string
  href: string
  colorClass: string
  accentBg: string
  memberCount: number
  postCount: number
  available: boolean
  features: string[]
}

export interface Publication {
  id: string
  channelSlug: ChannelSlug | string
  title: string
  hook: string
  author: string
  publishedAt: number
  voteCount: number
  commentCount: number
  citationCount: number
  hasMap: boolean
  sourceCount: number
}

export interface ResearchDraft {
  id: string
  title: string
  channelSlug: string
  createdAt: number
  buildingOn?: {
    publicationId: string
    publicationTitle: string
    author: string
  }
}

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Publication, ResearchDraft } from '@/lib/community/types'

interface CommunityState {
  joinedChannels: string[]
  drafts: ResearchDraft[]
  join: (slug: string) => void
  leave: (slug: string) => void
  toggleChannel: (slug: string) => void
  isJoined: (slug: string) => boolean
  createDraftFromPublication: (publication: Publication) => ResearchDraft
  createBlankDraft: (title: string, channelSlug: string) => ResearchDraft
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      joinedChannels: [],
      drafts: [],

      join: (slug) =>
        set((state) => ({
          joinedChannels: state.joinedChannels.includes(slug)
            ? state.joinedChannels
            : [...state.joinedChannels, slug],
        })),

      leave: (slug) =>
        set((state) => ({
          joinedChannels: state.joinedChannels.filter((s) => s !== slug),
        })),

      toggleChannel: (slug) => {
        const { isJoined, join, leave } = get()
        if (isJoined(slug)) {
          leave(slug)
        } else {
          join(slug)
        }
      },

      isJoined: (slug) => get().joinedChannels.includes(slug),

      createDraftFromPublication: (publication) => {
        const draft: ResearchDraft = {
          id: `draft-${Date.now()}`,
          title: `Building on: ${publication.title}`,
          channelSlug: publication.channelSlug,
          createdAt: Date.now(),
          buildingOn: {
            publicationId: publication.id,
            publicationTitle: publication.title,
            author: publication.author,
          },
        }
        set((state) => ({ drafts: [draft, ...state.drafts] }))
        return draft
      },

      createBlankDraft: (title, channelSlug) => {
        const draft: ResearchDraft = {
          id: `draft-${Date.now()}`,
          title,
          channelSlug,
          createdAt: Date.now(),
        }
        set((state) => ({ drafts: [draft, ...state.drafts] }))
        return draft
      },
    }),
    {
      name: 'open-lens-community',
    }
  )
)

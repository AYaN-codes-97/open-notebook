'use client'

import { useCommunityStore } from '@/lib/stores/community-store'

export function useResearchDrafts() {
  const drafts = useCommunityStore((s) => s.drafts)
  const createFromPublication = useCommunityStore((s) => s.createDraftFromPublication)
  const createBlank = useCommunityStore((s) => s.createBlankDraft)

  const getDraft = (id: string) => drafts.find((d) => d.id === id)

  return {
    drafts,
    isLoaded: true,
    createFromPublication,
    createBlank,
    getDraft,
  }
}

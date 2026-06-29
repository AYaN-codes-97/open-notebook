'use client'

import { useCommunityStore } from '@/lib/stores/community-store'

export function useChannelMembership() {
  const joinedChannels = useCommunityStore((s) => s.joinedChannels)
  const join = useCommunityStore((s) => s.join)
  const leave = useCommunityStore((s) => s.leave)
  const toggle = useCommunityStore((s) => s.toggleChannel)
  const isJoined = useCommunityStore((s) => s.isJoined)

  return {
    joined: joinedChannels,
    isJoined,
    join,
    leave,
    toggle,
    isLoaded: true,
  }
}

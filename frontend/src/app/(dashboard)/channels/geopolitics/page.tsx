'use client'

import { AppShell } from '@/components/layout/AppShell'
import { ChannelFeedView } from '@/components/community/ChannelFeedView'
import { getChannel } from '@/lib/community/constants'

export default function GeopoliticsChannelPage() {
  const channel = getChannel('geopolitics')

  if (!channel) {
    return null
  }

  return (
    <AppShell>
      <ChannelFeedView channel={channel} />
    </AppShell>
  )
}

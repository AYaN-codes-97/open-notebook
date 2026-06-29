'use client'

import { ChannelCard } from '@/components/community/ChannelCard'
import { GetStartedCard } from '@/components/community/GetStartedCard'
import { CHANNELS } from '@/lib/community/constants'

export function ChannelsDirectoryView() {
  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Explore
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Channels</h1>
          <p className="max-w-2xl text-muted-foreground">
            Join communities focused on civic issues, geopolitics, treks, and more. Publish when
            your workspace research is ready.
          </p>
        </header>

        <GetStartedCard />

        <div className="grid gap-4">
          {CHANNELS.map((channel) => (
            <ChannelCard key={channel.slug} channel={channel} />
          ))}
        </div>
      </div>
    </div>
  )
}

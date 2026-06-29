'use client'

import { PublicationCard } from '@/components/community/PublicationCard'
import { ChannelComposer } from '@/components/community/ChannelComposer'
import { ChannelHero } from '@/components/community/ChannelHero'
import { getPublicationsForChannel } from '@/lib/community/constants'
import type { Channel } from '@/lib/community/types'
import { useChannelMembership } from '@/lib/hooks/use-channel-membership'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ChannelFeedViewProps {
  channel: Channel
}

export function ChannelFeedView({ channel }: ChannelFeedViewProps) {
  const { isJoined } = useChannelMembership()
  const joined = isJoined(channel.slug)
  const publications = getPublicationsForChannel(channel.slug)

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <ChannelHero channel={channel} />

        {joined ? (
          <ChannelComposer channel={channel} />
        ) : (
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="text-base">Preview feed</CardTitle>
              <CardDescription>
                Join {channel.name} to post, build on others&apos; research, and use the full
                composer.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        <section className="space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">Publications</h2>
          {publications.length === 0 ? (
            <Card>
              <CardHeader>
                <CardDescription>No publications yet in this channel.</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            publications.map((pub) => (
              <PublicationCard
                key={pub.id}
                publication={pub}
                showBuildAction={joined}
              />
            ))
          )}
        </section>
      </div>
    </div>
  )
}

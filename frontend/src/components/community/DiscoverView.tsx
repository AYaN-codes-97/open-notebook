'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChannelCard } from '@/components/community/ChannelCard'
import { GetStartedCard } from '@/components/community/GetStartedCard'
import { PublicationCard } from '@/components/community/PublicationCard'
import { CHANNELS, MOCK_PUBLICATIONS } from '@/lib/community/constants'
import { useChannelMembership } from '@/lib/hooks/use-channel-membership'

export function DiscoverView() {
  const { joined } = useChannelMembership()

  const fromYourChannels = MOCK_PUBLICATIONS.filter((p) => joined.includes(p.channelSlug))
  const trending = MOCK_PUBLICATIONS

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Explore
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Discover</h1>
          <p className="max-w-2xl text-muted-foreground">
            Browse channels, read community research, and build on others&apos; work from your
            workspace.
          </p>
        </header>

        <GetStartedCard />

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-muted-foreground">Channels</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/channels">
                See all
                <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {CHANNELS.slice(0, 4).map((channel) => (
              <ChannelCard key={channel.slug} channel={channel} compact />
            ))}
          </div>
        </section>

        {fromYourChannels.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">From your channels</h2>
            <div className="space-y-4">
              {fromYourChannels.map((pub) => (
                <PublicationCard key={pub.id} publication={pub} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Trending</h2>
          <div className="space-y-4">
            {trending.map((pub) => (
              <PublicationCard key={pub.id} publication={pub} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

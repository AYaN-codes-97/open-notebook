'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ChannelComposer } from '@/components/community/ChannelComposer'
import { ChannelHero } from '@/components/community/ChannelHero'
import { PublicationCard } from '@/components/community/PublicationCard'
import { CivicChannelView } from '@/components/civic/CivicChannelView'
import { getChannel, getPublicationsForChannel } from '@/lib/community/constants'
import { useChannelMembership } from '@/lib/hooks/use-channel-membership'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function CivicChannelLayout() {
  const channel = getChannel('civic')
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab') === 'map' ? 'map' : 'feed'
  const { isJoined } = useChannelMembership()
  const joined = channel ? isJoined(channel.slug) : false
  const publications = getPublicationsForChannel('civic')

  if (!channel) {
    return null
  }

  if (tab === 'map') {
    return (
      <div className="flex h-full min-h-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b bg-background px-4 py-2">
          <TabLink href="/channels/civic" active={false}>
            Feed
          </TabLink>
          <TabLink href="/channels/civic?tab=map" active>
            Map
          </TabLink>
        </div>
        <div className="min-h-0 flex-1">
          <CivicChannelView embedded />
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <ChannelHero channel={channel} />

        <div className="flex gap-2 border-b pb-2">
          <TabLink href="/channels/civic" active>
            Feed
          </TabLink>
          <TabLink href="/channels/civic?tab=map" active={false}>
            Map
          </TabLink>
        </div>

        {joined ? (
          <ChannelComposer channel={channel} />
        ) : (
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="text-base">Join to participate</CardTitle>
              <CardDescription>
                Join Civic Lens to report issues on the map and build on community posts.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        <section className="space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">Publications</h2>
          {publications.map((pub) => (
            <PublicationCard key={pub.id} publication={pub} showBuildAction={joined} />
          ))}
        </section>
      </div>
    </div>
  )
}

function TabLink({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <Button
      asChild
      variant={active ? 'secondary' : 'ghost'}
      size="sm"
      className={cn(!active && 'text-muted-foreground')}
    >
      <Link href={href}>{children}</Link>
    </Button>
  )
}

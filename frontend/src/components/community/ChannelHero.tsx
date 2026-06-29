'use client'

import Link from 'next/link'
import { ArrowLeft, Check, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Channel } from '@/lib/community/types'
import { useChannelMembership } from '@/lib/hooks/use-channel-membership'

interface ChannelHeroProps {
  channel: Channel
}

export function ChannelHero({ channel }: ChannelHeroProps) {
  const { isJoined, toggle } = useChannelMembership()
  const joined = isJoined(channel.slug)

  return (
    <div className={`rounded-xl border p-6 ${channel.accentBg}`}>
      <div className="mb-4">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/discover">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Discover
          </Link>
        </Button>
      </div>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Channel
          </p>
          <h1 className={`text-3xl font-semibold tracking-tight ${channel.colorClass}`}>
            {channel.name}
          </h1>
          <p className="max-w-2xl text-muted-foreground">{channel.longDescription}</p>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Users className="h-4 w-4" />
              {channel.memberCount.toLocaleString()} members
            </span>
            <span>{channel.postCount} publications</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {channel.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border bg-background/80 px-2 py-0.5 text-xs"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
          <Button
            variant={joined ? 'secondary' : 'default'}
            onClick={() => toggle(channel.slug)}
            disabled={!channel.available}
          >
            {joined && <Check className="mr-2 h-4 w-4" />}
            {joined ? 'Joined' : 'Join channel'}
          </Button>
          {!joined && (
            <p className="max-w-[200px] text-xs text-muted-foreground">
              Join to post, comment, and build on research in this channel.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import { ArrowRight, Check, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { Channel } from '@/lib/community/types'
import { useChannelMembership } from '@/lib/hooks/use-channel-membership'

interface ChannelCardProps {
  channel: Channel
  compact?: boolean
}

export function ChannelCard({ channel, compact = false }: ChannelCardProps) {
  const { isJoined, toggle } = useChannelMembership()
  const joined = isJoined(channel.slug)

  return (
    <Card className={!channel.available ? 'opacity-70' : undefined}>
      <CardHeader className={compact ? 'pb-2' : 'pb-3'}>
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <CardTitle className={`text-lg ${channel.colorClass}`}>{channel.name}</CardTitle>
            {!compact && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                {channel.memberCount.toLocaleString()} members
              </div>
            )}
          </div>
          <Badge variant={channel.available ? 'default' : 'secondary'}>
            {channel.available ? 'Open' : 'Soon'}
          </Badge>
        </div>
        <CardDescription>{channel.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {channel.available ? (
          <>
            <Button
              size="sm"
              variant={joined ? 'secondary' : 'outline'}
              onClick={() => toggle(channel.slug)}
            >
              {joined && <Check className="mr-1 h-3 w-3" />}
              {joined ? 'Joined' : 'Join'}
            </Button>
            <Button asChild size="sm">
              <Link href={channel.href}>
                Open
                <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </>
        ) : (
          <Button disabled size="sm" variant="outline">
            Coming soon
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

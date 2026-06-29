import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { getChannel } from '@/lib/community/constants'
import { cn } from '@/lib/utils'

interface ChannelPillProps {
  slug: string
  className?: string
  linked?: boolean
}

export function ChannelPill({ slug, className, linked = true }: ChannelPillProps) {
  const channel = getChannel(slug)
  const label = channel?.name ?? slug

  const badge = (
    <Badge variant="secondary" className={cn(channel?.colorClass, className)}>
      {label}
    </Badge>
  )

  if (linked && channel?.available) {
    return <Link href={channel.href}>{badge}</Link>
  }

  return badge
}

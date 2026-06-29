'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { GitBranch, MapPin, MessageSquare, ThumbsUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChannelPill } from '@/components/community/ChannelPill'
import type { Publication } from '@/lib/community/types'
import { useResearchDrafts } from '@/lib/hooks/use-research-drafts'
import { toast } from 'sonner'

interface PublicationCardProps {
  publication: Publication
  showBuildAction?: boolean
}

export function PublicationCard({
  publication,
  showBuildAction = true,
}: PublicationCardProps) {
  const router = useRouter()
  const { createFromPublication } = useResearchDrafts()

  const handleBuild = () => {
    const draft = createFromPublication(publication)
    toast.success('Draft created in your workspace', {
      description: `Building on ${publication.author}'s research`,
    })
    router.push(`/you/drafts/${draft.id}`)
  }

  const timeAgo = new Date(publication.publishedAt).toLocaleDateString()

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <ChannelPill slug={publication.channelSlug} />
          <span>{publication.author}</span>
          <span>·</span>
          <span>{timeAgo}</span>
        </div>
        <CardTitle className="text-lg leading-snug">
          <Link
            href={`/channels/${publication.channelSlug}/posts/${publication.id}`}
            className="hover:underline"
          >
            {publication.title}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-2 text-sm">{publication.hook}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <ThumbsUp className="h-3 w-3" />
            {publication.voteCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageSquare className="h-3 w-3" />
            {publication.commentCount}
          </span>
          <span>{publication.citationCount} citations</span>
          {publication.hasMap && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              map
            </span>
          )}
          <span>{publication.sourceCount} sources</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" variant="outline">
            <Link href={`/channels/${publication.channelSlug}/posts/${publication.id}`}>
              Read
            </Link>
          </Button>
          {showBuildAction && (
            <Button size="sm" variant="secondary" onClick={handleBuild}>
              <GitBranch className="mr-1 h-3 w-3" />
              Build on this
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

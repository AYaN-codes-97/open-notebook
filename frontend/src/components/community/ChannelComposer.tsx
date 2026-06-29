'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { GitBranch, MapPin, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { Channel } from '@/lib/community/types'
import { useResearchDrafts } from '@/lib/hooks/use-research-drafts'
import { toast } from 'sonner'

interface ChannelComposerProps {
  channel: Channel
}

export function ChannelComposer({ channel }: ChannelComposerProps) {
  const router = useRouter()
  const { createBlank } = useResearchDrafts()

  const startNewResearch = () => {
    const draft = createBlank(`New research in ${channel.name}`, channel.slug)
    toast.success('Draft created', { description: 'Continue in your workspace' })
    router.push(`/you/drafts/${draft.id}`)
  }

  return (
    <Card className="border-dashed">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Start something new</CardTitle>
        <CardDescription>
          Work in your private workspace, then publish back to {channel.name}.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        <Button size="sm" onClick={startNewResearch}>
          <Plus className="mr-1 h-3 w-3" />
          New research
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link href="/you">
            <GitBranch className="mr-1 h-3 w-3" />
            Build from existing
          </Link>
        </Button>
        {channel.slug === 'civic' && (
          <Button asChild size="sm" variant="outline">
            <Link href="/channels/civic?tab=map">
              <MapPin className="mr-1 h-3 w-3" />
              Report on map
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

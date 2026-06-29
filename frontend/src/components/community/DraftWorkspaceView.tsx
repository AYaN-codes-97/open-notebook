'use client'

import Link from 'next/link'
import { ArrowLeft, BookOpen, FileText, GitBranch, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { getChannel } from '@/lib/community/constants'
import type { ResearchDraft } from '@/lib/community/types'

interface DraftWorkspaceViewProps {
  draft: ResearchDraft
}

export function DraftWorkspaceView({ draft }: DraftWorkspaceViewProps) {
  const channel = getChannel(draft.channelSlug)

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/you">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Your workspace
          </Link>
        </Button>

        {draft.buildingOn && (
          <Card className="border-primary/30 bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-base">
                <GitBranch className="h-4 w-4" />
                Building on community research
              </CardTitle>
              <CardDescription>
                &quot;{draft.buildingOn.publicationTitle}&quot; by {draft.buildingOn.author}.
                Citation will attach when you publish.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild size="sm" variant="outline">
                <Link
                  href={`/channels/${draft.channelSlug}/posts/${draft.buildingOn.publicationId}`}
                >
                  View original
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{channel?.name ?? draft.channelSlug}</Badge>
            <Badge variant="outline">Draft</Badge>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">{draft.title}</h1>
          <p className="text-sm text-muted-foreground">
            Continue in your workspace tools (sources, notebooks, search). This page is a mock shell for the
            profile → publish flow.
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-3">
          <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
            <Link href="/sources">
              <FileText className="h-5 w-5" />
              <span>Sources</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
            <Link href="/notebooks">
              <BookOpen className="h-5 w-5" />
              <span>Notebooks</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto flex-col gap-2 py-4">
            <Link href="/search">
              <Search className="h-5 w-5" />
              <span>Search</span>
            </Link>
          </Button>
        </div>

        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-base">Publish</CardTitle>
            <CardDescription>
              When ready, publish this draft to {channel?.name ?? 'a channel'} (mock — coming soon).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button disabled>Publish to channel…</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

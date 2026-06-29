'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  BookOpen,
  GitBranch,
  MapPin,
  MessageSquare,
  Share2,
  ThumbsUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChannelPill } from '@/components/community/ChannelPill'
import { getChannel, getPublication } from '@/lib/community/constants'
import { useChannelMembership } from '@/lib/hooks/use-channel-membership'
import { useResearchDrafts } from '@/lib/hooks/use-research-drafts'
import { toast } from 'sonner'

interface PublicationViewProps {
  channelSlug: string
  publicationId: string
}

export function PublicationView({ channelSlug, publicationId }: PublicationViewProps) {
  const router = useRouter()
  const channel = getChannel(channelSlug)
  const publication = getPublication(publicationId)
  const { isJoined } = useChannelMembership()
  const { createFromPublication } = useResearchDrafts()
  const joined = channel ? isJoined(channel.slug) : false

  if (!channel || !publication) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <Card>
          <CardHeader>
            <CardTitle>Publication not found</CardTitle>
            <CardDescription>
              <Link href="/discover" className="underline">
                Back to Discover
              </Link>
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const handleBuild = () => {
    const draft = createFromPublication(publication)
    toast.success('Draft created in your workspace')
    router.push(`/you/drafts/${draft.id}`)
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={channel.href}>
            <ArrowLeft className="mr-1 h-4 w-4" />
            {channel.name}
          </Link>
        </Button>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <ChannelPill slug={channel.slug} />
            <span>{publication.author}</span>
            <span>·</span>
            <span>{new Date(publication.publishedAt).toLocaleDateString()}</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">{publication.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <ThumbsUp className="h-4 w-4" />
              {publication.voteCount}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              {publication.commentCount} comments
            </span>
            <span>{publication.citationCount} citations</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled>
              <ThumbsUp className="mr-1 h-3 w-3" />
              Upvote (soon)
            </Button>
            <Button size="sm" variant="outline" disabled>
              <Share2 className="mr-1 h-3 w-3" />
              Share (soon)
            </Button>
            {joined && (
              <Button size="sm" onClick={handleBuild}>
                <GitBranch className="mr-1 h-3 w-3" />
                Build on this
              </Button>
            )}
            <Button asChild size="sm" variant="secondary">
              <Link href="/notebooks">
                <BookOpen className="mr-1 h-3 w-3" />
                Go deep
              </Link>
            </Button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          <Tabs defaultValue="summary">
            <TabsList>
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="map">Map</TabsTrigger>
              <TabsTrigger value="sources">Sources</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
            </TabsList>
            <TabsContent value="summary" className="mt-4 space-y-4">
              <p className="text-muted-foreground leading-relaxed">{publication.hook}</p>
              <Card className="border-dashed">
                <CardHeader>
                  <CardTitle className="text-sm">Extended summary</CardTitle>
                  <CardDescription>
                    Mock publication body. Full notebook content will appear here or via Go deep.
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  This is a proof-of-concept thread surface — the &quot;giant tweet&quot; layer.
                  Connect your notebook for the full research depth.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="map" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MapPin className="h-4 w-4" />
                    Map preview
                  </CardTitle>
                  <CardDescription>
                    Spatial layer for this publication (mock). Open the channel map for live pins.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-48 items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
                    Map embed — coming with backend
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="sources" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Citable sources ({publication.sourceCount})</CardTitle>
                  <CardDescription>Mock list — links to author&apos;s workspace sources.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  {Array.from({ length: publication.sourceCount }).map((_, i) => (
                    <div key={i} className="rounded border px-3 py-2">
                      Source {i + 1} — placeholder citation
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="comments" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Comments</CardTitle>
                  <CardDescription>Thread UI placeholder.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  No comments yet. Discussion coming soon.
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Build on this</CardTitle>
                <CardDescription>
                  Creates a draft in your workspace with citation to {publication.author}.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" onClick={handleBuild} disabled={!joined}>
                  <GitBranch className="mr-2 h-4 w-4" />
                  Create draft
                </Button>
                {!joined && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Join {channel.name} to build on this research.
                  </p>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Cited by</CardTitle>
                <CardDescription>Mock — others building on this post.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>@researcher — draft timeline (POC)</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  )
}

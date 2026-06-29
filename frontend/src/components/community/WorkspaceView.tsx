'use client'

import Link from 'next/link'
import {
  BookOpen,
  FileText,
  GitBranch,
  Mic,
  Plus,
  Search,
  Upload,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useResearchDrafts } from '@/lib/hooks/use-research-drafts'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const WORK_LINKS = [
  { href: '/sources', label: 'Sources', icon: FileText, description: 'Collect evidence' },
  { href: '/notebooks', label: 'Notebooks', icon: BookOpen, description: 'Organize research' },
  { href: '/search', label: 'Ask & Search', icon: Search, description: 'Query your material' },
  { href: '/podcasts', label: 'Podcasts', icon: Mic, description: 'Create audio output' },
] as const

export function WorkspaceView() {
  const router = useRouter()
  const { drafts, createBlank } = useResearchDrafts()

  const startDraft = () => {
    const draft = createBlank('Untitled research', 'geopolitics')
    toast.success('New draft created')
    router.push(`/you/drafts/${draft.id}`)
  }

  const builtOnDrafts = drafts.filter((d) => d.buildingOn)
  const ownDrafts = drafts.filter((d) => !d.buildingOn)

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            You
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Your workspace</h1>
          <p className="max-w-2xl text-muted-foreground">
            Private research lab. Publish to a channel when ready, or build on community posts.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Work</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {WORK_LINKS.map((link) => (
              <Card key={link.href} className="transition-colors hover:bg-muted/50">
                <Link href={link.href}>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <link.icon className="h-4 w-4" />
                      {link.label}
                    </CardTitle>
                    <CardDescription>{link.description}</CardDescription>
                  </CardHeader>
                </Link>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-muted-foreground">Drafts</h2>
            <Button size="sm" onClick={startDraft}>
              <Plus className="mr-1 h-3 w-3" />
              New draft
            </Button>
          </div>
          {drafts.length === 0 ? (
            <Card className="border-dashed">
              <CardHeader>
                <CardDescription>
                  No drafts yet. Start research or use &quot;Build on this&quot; from Discover.
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="space-y-3">
              {ownDrafts.map((draft) => (
                <DraftRow key={draft.id} draft={draft} />
              ))}
              {builtOnDrafts.length > 0 && (
                <>
                  <p className="pt-2 text-xs font-medium uppercase text-muted-foreground">
                    Building on others
                  </p>
                  {builtOnDrafts.map((draft) => (
                    <DraftRow key={draft.id} draft={draft} />
                  ))}
                </>
              )}
            </div>
          )}
        </section>

        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Upload className="h-4 w-4" />
              Publish to channel
            </CardTitle>
            <CardDescription>
              Mock — pick a channel and publish when your draft is ready. Coming with backend.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button disabled variant="outline" size="sm">
              Publish draft… (soon)
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function DraftRow({ draft }: { draft: ReturnType<typeof useResearchDrafts>['drafts'][0] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-base">
            <Link href={`/you/drafts/${draft.id}`} className="hover:underline">
              {draft.title}
            </Link>
          </CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{draft.channelSlug}</Badge>
            {draft.buildingOn && (
              <span className="inline-flex items-center gap-1 text-xs">
                <GitBranch className="h-3 w-3" />
                from {draft.buildingOn.author}
              </span>
            )}
          </CardDescription>
        </div>
        <Button asChild size="sm" variant="outline">
          <Link href={`/you/drafts/${draft.id}`}>Open</Link>
        </Button>
      </CardHeader>
    </Card>
  )
}

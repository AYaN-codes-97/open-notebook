'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { DraftWorkspaceView } from '@/components/community/DraftWorkspaceView'
import { useResearchDrafts } from '@/lib/hooks/use-research-drafts'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function DraftPage() {
  const params = useParams()
  const draftId = params?.id as string
  const { getDraft, isLoaded } = useResearchDrafts()
  const draft = getDraft(draftId)

  return (
    <AppShell>
      {!isLoaded ? null : draft ? (
        <DraftWorkspaceView draft={draft} />
      ) : (
        <div className="flex flex-1 items-center justify-center p-8">
          <Card>
            <CardHeader>
              <CardTitle>Draft not found</CardTitle>
              <CardDescription>
                <Button asChild variant="link" className="h-auto p-0">
                  <Link href="/you">Back to workspace</Link>
                </Button>
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      )}
    </AppShell>
  )
}

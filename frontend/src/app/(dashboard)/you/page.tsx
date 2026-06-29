'use client'

import { AppShell } from '@/components/layout/AppShell'
import { WorkspaceView } from '@/components/community/WorkspaceView'

export default function WorkspacePage() {
  return (
    <AppShell>
      <WorkspaceView />
    </AppShell>
  )
}

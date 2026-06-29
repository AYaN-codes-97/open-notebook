'use client'

import { AppShell } from '@/components/layout/AppShell'
import { ChannelsDirectoryView } from '@/components/community/ChannelsDirectoryView'

export default function ChannelsPage() {
  return (
    <AppShell>
      <ChannelsDirectoryView />
    </AppShell>
  )
}

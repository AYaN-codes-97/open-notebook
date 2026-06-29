'use client'

import { Suspense } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { CivicChannelLayout } from '@/components/community/CivicChannelLayout'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'

export default function CivicChannelPage() {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center">
            <LoadingSpinner />
          </div>
        }
      >
        <CivicChannelLayout />
      </Suspense>
    </AppShell>
  )
}

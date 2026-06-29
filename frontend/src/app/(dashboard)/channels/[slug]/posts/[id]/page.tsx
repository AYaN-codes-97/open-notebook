'use client'

import { useParams } from 'next/navigation'
import { AppShell } from '@/components/layout/AppShell'
import { PublicationView } from '@/components/community/PublicationView'

export default function PublicationPage() {
  const params = useParams()
  const slug = params?.slug as string
  const id = params?.id as string

  return (
    <AppShell>
      <PublicationView channelSlug={slug} publicationId={id} />
    </AppShell>
  )
}

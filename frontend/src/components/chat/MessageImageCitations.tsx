'use client'

import { parseSourceReferences } from '@/lib/utils/source-references'
import { SourceImageThumbnail } from '@/components/sources/SourceImageThumbnail'
import type { SourceListResponse } from '@/lib/types/api'

interface MessageImageCitationsProps {
  content: string
  sources?: SourceListResponse[]
  onReferenceClick?: (type: string, id: string) => void
}

export function MessageImageCitations({
  content,
  sources = [],
  onReferenceClick,
}: MessageImageCitationsProps) {
  const imageSourceMap = new Map(
    sources
      .filter((source) => source.content_type === 'image')
      .map((source) => [source.id, source])
  )

  if (imageSourceMap.size === 0) {
    return null
  }

  const references = parseSourceReferences(content)
  const citedImageSources = references
    .filter((ref) => ref.type === 'source')
    .map((ref) => {
      const fullId = ref.id.startsWith('source:') ? ref.id : `source:${ref.id}`
      return imageSourceMap.get(fullId)
    })
    .filter((source, index, array): source is SourceListResponse => {
      if (!source) return false
      return array.findIndex((item) => item?.id === source.id) === index
    })

  if (citedImageSources.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {citedImageSources.map((source) => (
        <SourceImageThumbnail
          key={source.id}
          sourceId={source.id}
          title={source.title}
          onClick={
            onReferenceClick
              ? () => onReferenceClick('source', source.id.replace(/^source:/, ''))
              : undefined
          }
        />
      ))}
    </div>
  )
}

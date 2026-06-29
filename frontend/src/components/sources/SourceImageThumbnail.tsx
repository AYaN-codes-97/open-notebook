'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Loader2 } from 'lucide-react'
import { sourcesApi } from '@/lib/api/sources'
import { cn } from '@/lib/utils'

interface SourceImageThumbnailProps {
  sourceId: string
  title?: string | null
  className?: string
  onClick?: () => void
}

export function SourceImageThumbnail({
  sourceId,
  title,
  className,
  onClick,
}: SourceImageThumbnailProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    let objectUrl: string | null = null

    const load = async () => {
      setLoading(true)
      setFailed(false)
      try {
        const response = await sourcesApi.downloadFile(sourceId)
        objectUrl = URL.createObjectURL(response.data)
        if (active) {
          setImageUrl(objectUrl)
        }
      } catch {
        if (active) {
          setFailed(true)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void load()

    return () => {
      active = false
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [sourceId])

  if (loading) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-md border bg-muted',
          className ?? 'h-24 w-32'
        )}
      >
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (failed || !imageUrl) {
    return null
  }

  const content = (
    <div
      className={cn(
        'relative overflow-hidden rounded-md border bg-muted',
        className ?? 'h-24 w-32',
        onClick && 'cursor-pointer transition hover:ring-2 hover:ring-primary'
      )}
    >
      <Image
        src={imageUrl}
        alt={title || sourceId}
        fill
        className="object-cover"
        unoptimized
      />
    </div>
  )

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="inline-block text-left">
        {content}
      </button>
    )
  }

  return content
}

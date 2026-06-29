'use client'

import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CivicIssue } from '@/lib/civic/types'

interface IssueDetailsPanelProps {
  issue: CivicIssue
  onClose: () => void
}

export function IssueDetailsPanel({ issue, onClose }: IssueDetailsPanelProps) {
  return (
    <Card className="pointer-events-auto absolute bottom-4 left-4 right-4 z-20 mx-auto max-h-[45vh] max-w-2xl overflow-hidden shadow-lg md:left-auto md:right-6 md:max-w-md">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div className="space-y-1 pr-4">
          <CardTitle className="text-lg leading-tight">{issue.title}</CardTitle>
          <Badge variant="secondary">{issue.category}</Badge>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4 overflow-y-auto pb-4">
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
          {issue.description}
        </p>

        {issue.mediaUrls.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {issue.mediaUrls.map((url) => (
              <img
                key={url}
                src={url}
                alt={issue.title}
                className="aspect-video rounded-md object-cover bg-muted"
              />
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Reported {new Date(issue.createdAt).toLocaleDateString()} ·{' '}
          {issue.lat.toFixed(4)}, {issue.lng.toFixed(4)}
        </p>
      </CardContent>
    </Card>
  )
}

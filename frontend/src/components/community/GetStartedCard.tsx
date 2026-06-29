import Link from 'next/link'
import { ArrowRight, Layers, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function GetStartedCard() {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Sparkles className="h-5 w-5 text-primary" />
          Start your research
        </CardTitle>
        <CardDescription className="max-w-xl text-base">
          Work privately in your workspace — sources, notebooks, search, podcasts.
          When ready, publish to a channel or build on someone else&apos;s post.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/you">
            Open my workspace
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/channels">
            <Layers className="mr-2 h-4 w-4" />
            Browse channels
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

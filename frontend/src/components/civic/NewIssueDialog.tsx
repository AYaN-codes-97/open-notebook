'use client'

import { useEffect, useRef, useState } from 'react'
import { Camera, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { CIVIC_CATEGORIES } from '@/lib/civic/constants'
import type { CivicIssueInput, MapCoordinates } from '@/lib/civic/types'

interface NewIssueDialogProps {
  open: boolean
  position: MapCoordinates | null
  onClose: () => void
  onSubmit: (input: CivicIssueInput, mediaUrls: string[]) => void
}

const emptyForm: CivicIssueInput = {
  title: '',
  description: '',
  category: '',
}

export function NewIssueDialog({
  open,
  position,
  onClose,
  onSubmit,
}: NewIssueDialogProps) {
  const [form, setForm] = useState<CivicIssueInput>(emptyForm)
  const [mediaPreviews, setMediaPreviews] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) {
      setForm(emptyForm)
      setMediaPreviews((prev) => {
        prev.forEach((url) => URL.revokeObjectURL(url))
        return []
      })
      setIsSubmitting(false)
    }
  }, [open])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files?.length) {
      return
    }

    const imageFiles = Array.from(files).filter((file) => file.type.startsWith('image/'))
    if (!imageFiles.length) {
      return
    }

    mediaPreviews.forEach((url) => URL.revokeObjectURL(url))
    setMediaPreviews(imageFiles.map((file) => URL.createObjectURL(file)))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.title.trim() || !form.description.trim() || !form.category) {
      return
    }

    setIsSubmitting(true)
    onSubmit(form, mediaPreviews)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Report an issue</DialogTitle>
          <DialogDescription>
            Clicked location on the map. Add a photo and describe what you found.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Photo</Label>
            {mediaPreviews.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {mediaPreviews.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt="Issue preview"
                    className="aspect-square rounded-md object-cover"
                  />
                ))}
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="mr-2 h-4 w-4" />
                Upload image
              </Button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />
            {mediaPreviews.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                Change images
              </Button>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="issue-title">Title</Label>
            <Input
              id="issue-title"
              value={form.title}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, title: event.target.value }))
              }
              placeholder="Short summary"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="issue-description">Description</Label>
            <Textarea
              id="issue-description"
              value={form.description}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, description: event.target.value }))
              }
              placeholder="What is the problem?"
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={form.category}
              onValueChange={(value) =>
                setForm((prev) => ({ ...prev, category: value }))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {CIVIC_CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {position && (
            <p className="text-xs text-muted-foreground">
              Location: {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || !form.category}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving
                </>
              ) : (
                'Submit report'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

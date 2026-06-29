'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ImageIcon, Loader2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { sourcesApi } from '@/lib/api/sources'
import { useCreateSource } from '@/lib/hooks/use-sources'
import { useNotebooks } from '@/lib/hooks/use-notebooks'
import { useTranslation } from '@/lib/hooks/use-translation'

interface ImageSourceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultNotebookId?: string
}

export function ImageSourceDialog({
  open,
  onOpenChange,
  defaultNotebookId,
}: ImageSourceDialogProps) {
  const { t } = useTranslation()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const createSource = useCreateSource()
  const { data: notebooks = [] } = useNotebooks()

  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [selectedNotebooks, setSelectedNotebooks] = useState<string[]>(
    defaultNotebookId ? [defaultNotebookId] : []
  )
  const [embed, setEmbed] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const previewUrlRef = useRef<string | null>(null)

  const resetState = useCallback(() => {
    setFile(null)
    setTitle('')
    setDescription('')
    setSelectedNotebooks(defaultNotebookId ? [defaultNotebookId] : [])
    setEmbed(true)
    setAnalyzing(false)
    setPublishing(false)
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
    setPreviewUrl(null)
  }, [defaultNotebookId])

  useEffect(() => {
    if (!open) {
      resetState()
    }
  }, [open, resetState])

  const analyzeFile = async (selectedFile: File) => {
    setFile(selectedFile)
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
    }
    const nextUrl = URL.createObjectURL(selectedFile)
    previewUrlRef.current = nextUrl
    setPreviewUrl(nextUrl)
    setAnalyzing(true)
    setDescription('')
    setTitle('')

    try {
      const result = await sourcesApi.analyzeImage(selectedFile)
      setDescription(result.description)
      setTitle(result.suggested_title)
    } catch (error) {
      console.error('Image analysis failed:', error)
      toast.error(t('sources.imageAnalyzeFailed'))
    } finally {
      setAnalyzing(false)
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0]
    if (!selected) return
    if (!selected.type.startsWith('image/')) {
      toast.error(t('sources.imageInvalidType'))
      return
    }
    void analyzeFile(selected)
  }

  const toggleNotebook = (notebookId: string, checked: boolean) => {
    setSelectedNotebooks((current) =>
      checked ? [...current, notebookId] : current.filter((id) => id !== notebookId)
    )
  }

  const handlePublish = async () => {
    if (!file || !description.trim()) {
      toast.error(t('sources.imageDescriptionRequired'))
      return
    }

    setPublishing(true)
    try {
      await createSource.mutateAsync({
        type: 'image',
        file,
        title: title.trim() || t('sources.untitledSource'),
        content: description.trim(),
        notebooks: selectedNotebooks,
        embed,
        async_processing: true,
      })
      toast.success(t('sources.sourceQueued'))
      onOpenChange(false)
    } catch {
      // useCreateSource shows error toast
    } finally {
      setPublishing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            {t('sources.addImage')}
          </DialogTitle>
          <DialogDescription>{t('sources.addImageDesc')}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp,image/bmp"
            className="hidden"
            onChange={handleFileChange}
          />

          {!file ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-muted-foreground/40 px-6 py-10 text-muted-foreground transition hover:border-primary hover:text-primary"
            >
              <ImageIcon className="h-10 w-10 opacity-60" />
              <span className="text-sm font-medium">{t('sources.uploadImage')}</span>
            </button>
          ) : (
            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
                {previewUrl && (
                  <Image
                    src={previewUrl}
                    alt={title || t('sources.imagePreview')}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Label className="flex items-center gap-2 text-sm font-medium">
                    <Sparkles className="h-4 w-4" />
                    {t('sources.imageDescription')}
                  </Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {t('sources.changeImage')}
                  </Button>
                </div>

                {analyzing ? (
                  <div className="flex items-center gap-2 rounded-md border px-3 py-8 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t('sources.analyzingImage')}
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="image-title">{t('common.title')}</Label>
                      <Input
                        id="image-title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={t('sources.imageTitlePlaceholder')}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="image-description">{t('sources.imageDescription')}</Label>
                      <Textarea
                        id="image-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={8}
                        placeholder={t('sources.imageDescriptionPlaceholder')}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {file && !analyzing && (
            <>
              <div className="space-y-2">
                <Label>{t('navigation.notebooks')}</Label>
                <div className="max-h-32 space-y-2 overflow-y-auto rounded-md border p-3">
                  {notebooks.length === 0 ? (
                    <p className="text-sm text-muted-foreground">{t('sources.noNotebooksAvailable')}</p>
                  ) : (
                    notebooks.map((notebook) => (
                      <label
                        key={notebook.id}
                        className="flex items-center gap-2 text-sm"
                      >
                        <Checkbox
                          checked={selectedNotebooks.includes(notebook.id)}
                          onCheckedChange={(checked) =>
                            toggleNotebook(notebook.id, checked === true)
                          }
                        />
                        <span>{notebook.name}</span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm">
                <Checkbox checked={embed} onCheckedChange={(checked) => setEmbed(checked === true)} />
                <span>{t('sources.embedContent')}</span>
              </label>
            </>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button
            type="button"
            onClick={handlePublish}
            disabled={!file || analyzing || publishing || !description.trim()}
          >
            {publishing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('sources.publishingImage')}
              </>
            ) : (
              t('sources.publishToSource')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

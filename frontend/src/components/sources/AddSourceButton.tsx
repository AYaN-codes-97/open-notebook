'use client'

import { useState } from 'react'
import { ImageIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { AddSourceDialog } from './AddSourceDialog'
import { ImageSourceDialog } from './ImageSourceDialog'
import { useTranslation } from '@/lib/hooks/use-translation'

interface AddSourceButtonProps {
  defaultNotebookId?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
  className?: string
  iconOnly?: boolean
}

export function AddSourceButton({ 
  defaultNotebookId, 
  variant = 'default',
  size = 'default',
  className,
  iconOnly = false
}: AddSourceButtonProps) {
  const { t } = useTranslation()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [imageDialogOpen, setImageDialogOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant={variant}
            size={size}
            className={className}
          >
            <PlusIcon className={iconOnly ? "h-4 w-4" : "h-4 w-4 mr-2"} />
            {!iconOnly && t('sources.add')}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setDialogOpen(true)}>
            {t('sources.addNew')}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setImageDialogOpen(true)}>
            <ImageIcon className="mr-2 h-4 w-4" />
            {t('sources.addImage')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AddSourceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultNotebookId={defaultNotebookId}
      />

      <ImageSourceDialog
        open={imageDialogOpen}
        onOpenChange={setImageDialogOpen}
        defaultNotebookId={defaultNotebookId}
      />
    </>
  )
}
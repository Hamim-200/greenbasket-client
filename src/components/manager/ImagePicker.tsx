import { useEffect, useRef, useState } from 'react'
import { ImagePlus, Link2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const MAX_BYTES = 2 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp']

interface ImagePickerProps {
  file: File | null
  onFile: (file: File | null) => void
  url: string
  onUrl: (url: string) => void
  currentImage?: string // Edit page: the saved image
  error?: string
}

// Upload a photo (sent to Cloudinary by the server) or paste an image link
export function ImagePicker({ file, onFile, url, onUrl, currentImage, error }: ImagePickerProps) {
  const input = useRef<HTMLInputElement>(null)
  const [mode, setMode] = useState<'upload' | 'link'>('upload')
  const [preview, setPreview] = useState<string | null>(null)
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    if (!file) return setPreview(null)
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  const pick = (picked?: File) => {
    if (!picked) return
    if (!TYPES.includes(picked.type)) return setLocalError('Choose a JPG, PNG or WebP image')
    if (picked.size > MAX_BYTES) return setLocalError('Image must be 2 MB or smaller')
    setLocalError('')
    onFile(picked)
    onUrl('')
  }

  const shown = preview ?? (mode === 'link' && url ? url : null) ?? currentImage

  return (
    <div className="grid gap-3">
      <div className="flex gap-2 text-sm">
        <Button type="button" size="sm" variant={mode === 'upload' ? 'secondary' : 'ghost'} onClick={() => setMode('upload')}>
          <ImagePlus /> Upload photo
        </Button>
        <Button type="button" size="sm" variant={mode === 'link' ? 'secondary' : 'ghost'} onClick={() => setMode('link')}>
          <Link2 /> Paste a link
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border bg-muted/50">
          {shown ? (
            <img src={shown} alt="Product preview" className="size-full object-contain p-2" />
          ) : (
            <ImagePlus className="size-8 text-muted-foreground" />
          )}
          {file && (
            <button
              type="button"
              aria-label="Remove chosen photo"
              onClick={() => onFile(null)}
              className="absolute top-1.5 right-1.5 rounded-full bg-background/90 p-1 shadow-sm"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {mode === 'upload' ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              pick(e.dataTransfer.files[0])
            }}
            className={cn('flex-1 rounded-xl border border-dashed p-5 text-sm', (error || localError) && 'border-destructive')}
          >
            <p className="font-medium">{file ? file.name : 'Drop a photo here'}</p>
            <p className="mt-1 text-muted-foreground">JPG, PNG or WebP, up to 2 MB. A square photo on a plain background looks best.</p>
            <Button type="button" variant="outline" size="sm" className="mt-3" onClick={() => input.current?.click()}>
              Choose file
            </Button>
            <input
              ref={input}
              type="file"
              accept={TYPES.join(',')}
              className="sr-only"
              aria-label="Product photo"
              onChange={(e) => {
                pick(e.target.files?.[0])
                e.target.value = ''
              }}
            />
          </div>
        ) : (
          <div className="grid flex-1 gap-2">
            <Input
              value={url}
              onChange={(e) => {
                onUrl(e.target.value)
                onFile(null)
              }}
              placeholder="https://..."
              aria-label="Image link"
            />
            <p className="text-sm text-muted-foreground">Use a direct link to an image file.</p>
          </div>
        )}
      </div>
      {(localError || error) && <p className="text-sm text-destructive">{localError || error}</p>}
    </div>
  )
}

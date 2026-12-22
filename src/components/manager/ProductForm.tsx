import { useState, type FormEvent, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { ImagePicker } from '@/components/manager/ImagePicker'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useCategories } from '@/hooks/useCatalog'
import { PRODUCT_UNITS } from '@/lib/constants'
import { formatPrice } from '@/lib/format'
import type { ProductFormValues } from '@/types/manager'

type Errors = Partial<Record<keyof ProductFormValues | 'image', string>>

export const EMPTY_PRODUCT: ProductFormValues = {
  name: '',
  description: '',
  category: '',
  unit: 'kg',
  price: '',
  discountPrice: '',
  stock: '',
  isFeatured: false,
  isActive: true,
  imageUrl: '',
}

// Same rules as the server (validations/manager.validation.js)
function validate(v: ProductFormValues, hasImage: boolean): Errors {
  const e: Errors = {}
  const price = Number(v.price)
  if (v.name.trim().length < 2) e.name = 'Product name must be at least 2 characters'
  if (v.description.trim().length < 10) e.description = 'Description must be at least 10 characters'
  if (!v.category) e.category = 'Choose a category'
  if (!v.price || !(price > 0)) e.price = 'Enter a price above 0'
  if (v.discountPrice && !(Number(v.discountPrice) > 0 && Number(v.discountPrice) < price)) {
    e.discountPrice = 'Discount price must be above 0 and lower than the regular price'
  }
  if (v.stock === '' || !Number.isInteger(Number(v.stock)) || Number(v.stock) < 0) e.stock = 'Enter a whole number, 0 or more'
  if (v.imageUrl && !URL.canParse(v.imageUrl)) e.imageUrl = 'Image link must be a valid URL'
  if (!hasImage) e.image = 'Please add a product image'
  return e
}

interface ProductFormProps {
  storeName: string
  initial?: ProductFormValues
  currentImage?: string
  submitLabel: string
  onSubmit: (values: ProductFormValues, image: File | null) => Promise<unknown>
}

export function ProductForm({ storeName, initial = EMPTY_PRODUCT, currentImage, submitLabel, onSubmit }: ProductFormProps) {
  const { data: categories } = useCategories()
  const [values, setValues] = useState(initial)
  const [image, setImage] = useState<File | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)

  const set = <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values, Boolean(image || values.imageUrl || currentImage))
    setErrors(found)
    if (Object.values(found).some(Boolean)) return
    setSaving(true)
    try {
      await onSubmit(values, image)
    } finally {
      setSaving(false)
    }
  }

  const price = Number(values.price)
  const discount = Number(values.discountPrice)
  const percent = price > 0 && discount > 0 && discount < price ? Math.round(((price - discount) / price) * 100) : 0

  return (
    <form onSubmit={handleSubmit} noValidate className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
      <Card className="gap-0 py-0 shadow-none">
        <CardContent className="grid gap-5 p-6 sm:grid-cols-2">
          <Field label="Store" id="store" className="sm:col-span-2">
            <Input id="store" value={storeName} disabled />
          </Field>
          <Field label="Product name" id="name" error={errors.name} className="sm:col-span-2">
            <Input id="name" value={values.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Fresh Mango (Himsagar)" aria-invalid={Boolean(errors.name)} />
          </Field>
          <Field label="Description" id="description" error={errors.description} className="sm:col-span-2">
            <Textarea id="description" rows={4} value={values.description} onChange={(e) => set('description', e.target.value)} placeholder="What it is, where it comes from, how fresh it is" aria-invalid={Boolean(errors.description)} />
          </Field>
          <Field label="Category" id="category" error={errors.category}>
            <Select value={values.category} onValueChange={(v) => set('category', v)}>
              <SelectTrigger id="category" className="w-full" aria-invalid={Boolean(errors.category)}>
                <SelectValue placeholder="Choose a category" />
              </SelectTrigger>
              <SelectContent>
                {categories?.map((c) => (
                  <SelectItem key={c._id} value={c._id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Unit" id="unit">
            <Select value={values.unit} onValueChange={(v) => set('unit', v)}>
              <SelectTrigger id="unit" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {PRODUCT_UNITS.map((u) => (
                  <SelectItem key={u} value={u}>per {u}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Price (৳)" id="price" error={errors.price}>
            <Input id="price" type="number" min={1} inputMode="decimal" value={values.price} onChange={(e) => set('price', e.target.value)} aria-invalid={Boolean(errors.price)} />
          </Field>
          <Field label="Discount price (৳, optional)" id="discountPrice" error={errors.discountPrice} hint={percent ? `${percent}% off, customers pay ${formatPrice(discount)}` : 'Leave empty for no discount'}>
            <Input id="discountPrice" type="number" min={1} inputMode="decimal" value={values.discountPrice} onChange={(e) => set('discountPrice', e.target.value)} aria-invalid={Boolean(errors.discountPrice)} />
          </Field>
          <Field label="Stock" id="stock" error={errors.stock}>
            <Input id="stock" type="number" min={0} step={1} inputMode="numeric" value={values.stock} onChange={(e) => set('stock', e.target.value)} aria-invalid={Boolean(errors.stock)} />
          </Field>
          <div className="grid content-end gap-3 pb-1 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="size-4 accent-primary" checked={values.isActive} onChange={(e) => set('isActive', e.target.checked)} />
              Show in the shop
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="size-4 accent-primary" checked={values.isFeatured} onChange={(e) => set('isFeatured', e.target.checked)} />
              Feature on the home page
            </label>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4 lg:sticky lg:top-24">
        <Card className="gap-0 py-0 shadow-none">
          <CardContent className="p-5">
            <p className="mb-3 font-medium">Product image</p>
            <ImagePicker
              file={image}
              onFile={(f) => { setImage(f); setErrors((e) => ({ ...e, image: undefined })) }}
              url={values.imageUrl}
              onUrl={(u) => set('imageUrl', u)}
              currentImage={currentImage}
              error={errors.image || errors.imageUrl}
            />
          </CardContent>
        </Card>
        <Button type="submit" size="lg" className="w-full" disabled={saving}>
          {saving && <Loader2 className="animate-spin" />}
          {saving ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}

function Field({ label, id, error, hint, className, children }: { label: string; id: string; error?: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`grid gap-2 ${className ?? ''}`}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

import { Link, useNavigate, useParams } from 'react-router'
import { PackageX } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { ProductForm } from '@/components/manager/ProductForm'
import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/hooks/useAuth'
import { useMyProduct, useRefreshManager } from '@/hooks/useManager'
import { getErrorMessage } from '@/lib/errors'
import { updateProduct } from '@/lib/manager-api'
import type { ManagerProduct, ProductFormValues } from '@/types/manager'

const toForm = (p: ManagerProduct): ProductFormValues => ({
  name: p.name,
  description: p.description,
  category: p.category?._id ?? '',
  unit: p.unit,
  price: String(p.price),
  discountPrice: p.discountPrice ? String(p.discountPrice) : '',
  stock: String(p.stock),
  isFeatured: p.isFeatured,
  isActive: p.isActive,
  imageUrl: '',
})

export function EditProduct() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const refresh = useRefreshManager()
  const { data: product, isLoading, isError } = useMyProduct(id)

  if (isLoading) return <Skeleton className="h-[32rem] w-full rounded-xl" />
  if (isError || !product) {
    return (
      <EmptyState
        icon={PackageX}
        title="Product not found"
        description="It may have been deleted, or it belongs to another store."
        action={<Button asChild><Link to="/dashboard/my-store">Back to my store</Link></Button>}
      />
    )
  }

  return (
    <>
      <PageHeader title={`Edit ${product.name}`} description="Changes show in the shop right away." />
      <ProductForm
        key={product._id}
        storeName={user?.store?.name ?? ''}
        initial={toForm(product)}
        currentImage={product.image}
        submitLabel="Save changes"
        onSubmit={async (values, image) => {
          const { imageUrl, ...rest } = values
          try {
            const res = await updateProduct(product._id, imageUrl ? values : rest, image)
            toast.success(res.message)
            refresh()
            navigate('/dashboard/my-store')
          } catch (error) {
            toast.error(getErrorMessage(error))
          }
        }}
      />
    </>
  )
}

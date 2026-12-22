import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { PageHeader } from '@/components/dashboard/PageHeader'
import { ProductForm } from '@/components/manager/ProductForm'
import { useAuth } from '@/hooks/useAuth'
import { useRefreshManager } from '@/hooks/useManager'
import { getErrorMessage } from '@/lib/errors'
import { createProduct } from '@/lib/manager-api'

export function AddProduct() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const refresh = useRefreshManager()

  return (
    <>
      <PageHeader title="Add product" description="New products show in the shop right away." />
      <ProductForm
        storeName={user?.store?.name ?? ''}
        submitLabel="Add product"
        onSubmit={async (values, image) => {
          try {
            const res = await createProduct(values, image)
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

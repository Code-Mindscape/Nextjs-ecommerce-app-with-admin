import { ProductsTable } from "@/components/admin/products-table"
import { ProductsHeader } from "@/components/admin/products-header"
import { ProductsStats } from "@/components/admin/products-stats"

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <ProductsHeader />
      <ProductsStats />
      <ProductsTable />
    </div>
  )
}

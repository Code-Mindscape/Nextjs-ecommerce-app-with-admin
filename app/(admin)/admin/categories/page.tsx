import { CategoriesTable } from "@/components/admin/categories-table"
import { CategoriesHeader } from "@/components/admin/categories-header"
import { CategoriesStats } from "@/components/admin/categories-stats"

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <CategoriesHeader />
      <CategoriesStats />
      <CategoriesTable />
    </div>
  )
}

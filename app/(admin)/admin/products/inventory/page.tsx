import { InventoryTable } from "@/components/admin/inventory-table"
import { InventoryHeader } from "@/components/admin/inventory-header"
import { InventoryStats } from "@/components/admin/inventory-stats"

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <InventoryHeader />
      <InventoryStats />
      <InventoryTable />
    </div>
  )
}

import { CustomersTable } from "@/components/admin/customers-table"
import { CustomersHeader } from "@/components/admin/customers-header"
import { CustomersStats } from "@/components/admin/customers-stats"

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <CustomersHeader />
      <CustomersStats />
      <CustomersTable />
    </div>
  )
}

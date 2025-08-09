import { CustomerGroupsTable } from "@/components/admin/customer-groups-table"
import { CustomerGroupsHeader } from "@/components/admin/customer-groups-header"
import { CustomerGroupsStats } from "@/components/admin/customer-groups-stats"

export default function CustomerGroupsPage() {
  return (
    <div className="space-y-6">
      <CustomerGroupsHeader />
      <CustomerGroupsStats />
      <CustomerGroupsTable />
    </div>
  )
}

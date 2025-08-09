import { ShippingZonesHeader } from "@/components/admin/shipping-zones-header"
import { ZonesTable } from "@/components/admin/zones-table"
import { ZoneMap } from "@/components/admin/zone-map"

export default function ShippingZonesPage() {
  return (
    <div className="space-y-6">
      <ShippingZonesHeader />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ZonesTable />
        </div>
        <div>
          <ZoneMap />
        </div>
      </div>
    </div>
  )
}

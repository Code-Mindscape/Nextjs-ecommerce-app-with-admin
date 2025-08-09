import { ShippingOverview } from "@/components/admin/shipping-overview"
import { ShippingZones } from "@/components/admin/shipping-zones"
import { ShippingMethods } from "@/components/admin/shipping-methods"

export default function ShippingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shipping Management</h1>
        <p className="text-muted-foreground">
          Configure shipping zones, methods, and rates
        </p>
      </div>
      
      <ShippingOverview />
      
      <div className="grid gap-6 md:grid-cols-2">
        <ShippingZones />
        <ShippingMethods />
      </div>
    </div>
  )
}

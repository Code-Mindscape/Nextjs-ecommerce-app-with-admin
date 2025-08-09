import { Button } from "@/components/ui/button"
import { Plus, Truck } from 'lucide-react'

export function ShippingMethodsHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shipping Methods</h1>
        <p className="text-muted-foreground">
          Manage delivery options, pricing, and carrier integrations
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <Truck className="mr-2 h-4 w-4" />
          Carrier Settings
        </Button>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Method
        </Button>
      </div>
    </div>
  )
}

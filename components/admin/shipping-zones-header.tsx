import { Button } from "@/components/ui/button"
import { Plus, MapPin } from 'lucide-react'

export function ShippingZonesHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shipping Zones</h1>
        <p className="text-muted-foreground">
          Configure geographic shipping zones and their delivery options
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <MapPin className="mr-2 h-4 w-4" />
          View Map
        </Button>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Zone
        </Button>
      </div>
    </div>
  )
}

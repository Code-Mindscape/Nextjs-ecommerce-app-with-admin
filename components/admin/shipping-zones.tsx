import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2 } from 'lucide-react'

const shippingZones = [
  {
    id: 1,
    name: "Domestic",
    regions: ["United States"],
    methods: 3,
    status: "active"
  },
  {
    id: 2,
    name: "North America",
    regions: ["Canada", "Mexico"],
    methods: 2,
    status: "active"
  },
  {
    id: 3,
    name: "Europe",
    regions: ["EU Countries", "UK"],
    methods: 2,
    status: "active"
  },
  {
    id: 4,
    name: "Asia Pacific",
    regions: ["Australia", "Japan", "Singapore"],
    methods: 1,
    status: "inactive"
  }
]

export function ShippingZones() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Shipping Zones</CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add Zone
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {shippingZones.map((zone) => (
            <div key={zone.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{zone.name}</h4>
                  <Badge variant={zone.status === 'active' ? 'default' : 'secondary'}>
                    {zone.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {zone.regions.join(', ')} • {zone.methods} methods
                </p>
              </div>
              <div className="flex gap-1">
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

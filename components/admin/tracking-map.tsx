import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Truck, Package } from 'lucide-react'

const activeShipments = [
  {
    id: "TRK001",
    location: "Philadelphia, PA",
    status: "in_transit",
    eta: "2 hours"
  },
  {
    id: "TRK003",
    location: "Warehouse",
    status: "pending_pickup",
    eta: "Pending"
  },
  {
    id: "TRK005",
    location: "Denver, CO",
    status: "in_transit",
    eta: "4 hours"
  }
]

export function TrackingMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Tracking</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-muted-foreground">Interactive Tracking Map</p>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="font-medium">Active Shipments</h4>
            {activeShipments.map((shipment) => (
              <div key={shipment.id} className="flex items-center justify-between p-2 border rounded">
                <div className="flex items-center gap-2">
                  {shipment.status === 'in_transit' ? (
                    <Truck className="h-4 w-4 text-blue-500" />
                  ) : (
                    <Package className="h-4 w-4 text-yellow-500" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{shipment.id}</p>
                    <p className="text-xs text-muted-foreground">{shipment.location}</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {shipment.eta}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

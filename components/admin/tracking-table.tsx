import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, MapPin, MessageSquare } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const shipments = [
  {
    id: "TRK001",
    orderId: "#12847",
    customer: "John Smith",
    destination: "New York, NY",
    carrier: "FedEx",
    trackingNumber: "1234567890123456",
    status: "in_transit",
    estimatedDelivery: "Dec 15, 2023",
    lastUpdate: "2 hours ago"
  },
  {
    id: "TRK002",
    orderId: "#12846",
    customer: "Sarah Johnson",
    destination: "Los Angeles, CA",
    carrier: "UPS",
    trackingNumber: "1Z999AA1234567890",
    status: "delivered",
    estimatedDelivery: "Dec 14, 2023",
    lastUpdate: "1 day ago"
  },
  {
    id: "TRK003",
    orderId: "#12845",
    customer: "Mike Davis",
    destination: "Chicago, IL",
    carrier: "USPS",
    trackingNumber: "9400111899562123456789",
    status: "pending_pickup",
    estimatedDelivery: "Dec 16, 2023",
    lastUpdate: "30 minutes ago"
  },
  {
    id: "TRK004",
    orderId: "#12844",
    customer: "Emily Brown",
    destination: "Houston, TX",
    carrier: "DHL",
    trackingNumber: "1234567890",
    status: "delivery_failed",
    estimatedDelivery: "Dec 14, 2023",
    lastUpdate: "4 hours ago"
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'delivered':
      return <Badge className="bg-green-100 text-green-800">Delivered</Badge>
    case 'in_transit':
      return <Badge className="bg-blue-100 text-blue-800">In Transit</Badge>
    case 'pending_pickup':
      return <Badge className="bg-yellow-100 text-yellow-800">Pending Pickup</Badge>
    case 'delivery_failed':
      return <Badge className="bg-red-100 text-red-800">Delivery Failed</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function TrackingTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Shipments</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Carrier</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Est. Delivery</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shipments.map((shipment) => (
              <TableRow key={shipment.id}>
                <TableCell className="font-medium">{shipment.orderId}</TableCell>
                <TableCell>{shipment.customer}</TableCell>
                <TableCell>{shipment.destination}</TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{shipment.carrier}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-32">
                      {shipment.trackingNumber}
                    </p>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(shipment.status)}</TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm">{shipment.estimatedDelivery}</p>
                    <p className="text-xs text-muted-foreground">
                      Updated {shipment.lastUpdate}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <MapPin className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

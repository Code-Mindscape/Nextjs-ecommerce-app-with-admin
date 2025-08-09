import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Eye, Truck, Package, ExternalLink } from 'lucide-react'

const shippedOrders = [
  {
    id: "ORD-2024-005",
    customer: "Sarah Wilson",
    email: "sarah@example.com",
    shippedDate: "2024-01-14",
    carrier: "FedEx",
    trackingNumber: "1234567890",
    estimatedDelivery: "2024-01-16",
    total: 199.99,
    items: 2,
    destination: "New York, NY"
  },
  {
    id: "ORD-2024-006",
    customer: "Mike Chen",
    email: "mike@example.com",
    shippedDate: "2024-01-13",
    carrier: "UPS",
    trackingNumber: "1Z999AA1234567890",
    estimatedDelivery: "2024-01-15",
    total: 299.99,
    items: 1,
    destination: "Los Angeles, CA"
  },
  {
    id: "ORD-2024-007",
    customer: "Emily Davis",
    email: "emily@example.com",
    shippedDate: "2024-01-12",
    carrier: "USPS",
    trackingNumber: "9400111899562123456789",
    estimatedDelivery: "2024-01-17",
    total: 89.99,
    items: 3,
    destination: "Chicago, IL"
  },
  {
    id: "ORD-2024-008",
    customer: "David Brown",
    email: "david@example.com",
    shippedDate: "2024-01-11",
    carrier: "DHL",
    trackingNumber: "1234567890",
    estimatedDelivery: "2024-01-14",
    total: 449.99,
    items: 1,
    destination: "Miami, FL"
  }
]

const getCarrierBadge = (carrier: string) => {
  const colors = {
    'FedEx': 'bg-purple-100 text-purple-800',
    'UPS': 'bg-brown-100 text-brown-800',
    'USPS': 'bg-blue-100 text-blue-800',
    'DHL': 'bg-yellow-100 text-yellow-800'
  }
  return <Badge className={colors[carrier as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{carrier}</Badge>
}

export function ShippedOrdersTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Truck className="h-5 w-5" />
          Shipped Orders ({shippedOrders.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Shipped Date</TableHead>
              <TableHead>Carrier</TableHead>
              <TableHead>Tracking Number</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Est. Delivery</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shippedOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono text-sm">{order.id}</TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{order.customer}</div>
                    <div className="text-sm text-muted-foreground">{order.email}</div>
                  </div>
                </TableCell>
                <TableCell>{new Date(order.shippedDate).toLocaleDateString()}</TableCell>
                <TableCell>{getCarrierBadge(order.carrier)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{order.trackingNumber}</span>
                    <Button size="icon" variant="ghost" className="h-6 w-6">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>{order.destination}</TableCell>
                <TableCell>{new Date(order.estimatedDelivery).toLocaleDateString()}</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-1 justify-end">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline">
                      <Package className="h-4 w-4 mr-1" />
                      Track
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

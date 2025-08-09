import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Settings, Copy } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const methods = [
  {
    id: 1,
    name: "Standard Shipping",
    carrier: "USPS",
    deliveryTime: "5-7 business days",
    price: 9.99,
    zones: ["Domestic US"],
    orders: 847,
    status: "active"
  },
  {
    id: 2,
    name: "Express Shipping",
    carrier: "FedEx",
    deliveryTime: "2-3 business days",
    price: 19.99,
    zones: ["Domestic US", "North America"],
    orders: 234,
    status: "active"
  },
  {
    id: 3,
    name: "Overnight Shipping",
    carrier: "UPS",
    deliveryTime: "Next business day",
    price: 39.99,
    zones: ["Domestic US"],
    orders: 89,
    status: "active"
  },
  {
    id: 4,
    name: "International Standard",
    carrier: "DHL",
    deliveryTime: "7-14 business days",
    price: 24.99,
    zones: ["Europe", "Asia Pacific"],
    orders: 156,
    status: "active"
  },
  {
    id: 5,
    name: "Free Shipping",
    carrier: "USPS",
    deliveryTime: "5-7 business days",
    price: 0,
    zones: ["Domestic US"],
    orders: 567,
    status: "active"
  }
]

export function MethodsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipping Methods</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Method Name</TableHead>
              <TableHead>Carrier</TableHead>
              <TableHead>Delivery Time</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Zones</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {methods.map((method) => (
              <TableRow key={method.id}>
                <TableCell className="font-medium">{method.name}</TableCell>
                <TableCell>{method.carrier}</TableCell>
                <TableCell>{method.deliveryTime}</TableCell>
                <TableCell>
                  {method.price === 0 ? 'Free' : `$${method.price.toFixed(2)}`}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {method.zones.slice(0, 2).map((zone, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {zone}
                      </Badge>
                    ))}
                    {method.zones.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{method.zones.length - 2}
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>{method.orders.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={method.status === 'active' ? 'default' : 'secondary'}>
                    {method.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Trash2 className="h-4 w-4" />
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

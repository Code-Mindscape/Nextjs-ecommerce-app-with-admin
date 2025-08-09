import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2 } from 'lucide-react'

const shippingMethods = [
  {
    id: 1,
    name: "Standard Shipping",
    description: "5-7 business days",
    price: 9.99,
    status: "active"
  },
  {
    id: 2,
    name: "Express Shipping",
    description: "2-3 business days",
    price: 19.99,
    status: "active"
  },
  {
    id: 3,
    name: "Overnight Shipping",
    description: "Next business day",
    price: 39.99,
    status: "active"
  },
  {
    id: 4,
    name: "Free Shipping",
    description: "Orders over $100",
    price: 0,
    status: "active"
  }
]

export function ShippingMethods() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Shipping Methods</CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Add Method
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {shippingMethods.map((method) => (
            <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-medium">{method.name}</h4>
                  <Badge variant={method.status === 'active' ? 'default' : 'secondary'}>
                    {method.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {method.description} • ${method.price.toFixed(2)}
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

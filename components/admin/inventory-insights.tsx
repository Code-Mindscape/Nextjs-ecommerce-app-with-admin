import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingDown, Package } from 'lucide-react'

const inventoryData = [
  {
    product: "Wireless Bluetooth Headphones",
    stock: 5,
    status: "low",
    reorderPoint: 10,
    trend: "decreasing"
  },
  {
    product: "Smart Fitness Watch",
    stock: 0,
    status: "out",
    reorderPoint: 15,
    trend: "critical"
  },
  {
    product: "Premium Coffee Maker",
    stock: 45,
    status: "good",
    reorderPoint: 20,
    trend: "stable"
  },
  {
    product: "Ergonomic Office Chair",
    stock: 12,
    status: "low",
    reorderPoint: 15,
    trend: "decreasing"
  }
]

export function InventoryInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {inventoryData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                {item.status === 'out' ? (
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                ) : item.status === 'low' ? (
                  <TrendingDown className="h-5 w-5 text-yellow-500" />
                ) : (
                  <Package className="h-5 w-5 text-green-500" />
                )}
                <div>
                  <p className="font-medium">{item.product}</p>
                  <p className="text-sm text-muted-foreground">
                    Reorder at {item.reorderPoint} units
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">{item.stock} units</span>
                <Badge 
                  variant={
                    item.status === 'out' ? 'destructive' : 
                    item.status === 'low' ? 'secondary' : 'default'
                  }
                >
                  {item.status === 'out' ? 'Out of Stock' : 
                   item.status === 'low' ? 'Low Stock' : 'In Stock'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

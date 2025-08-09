import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from 'lucide-react'

const topPerformers = [
  {
    name: "Wireless Bluetooth Headphones",
    revenue: 24599.55,
    growth: 15.2,
    trend: "up"
  },
  {
    name: "Smart Fitness Watch",
    revenue: 18799.11,
    growth: 8.7,
    trend: "up"
  },
  {
    name: "Premium Coffee Maker",
    revenue: 12479.44,
    growth: -2.1,
    trend: "down"
  },
  {
    name: "Ergonomic Office Chair",
    revenue: 11299.02,
    growth: 22.5,
    trend: "up"
  }
]

export function TopPerformers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performing Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topPerformers.map((product, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium truncate">{product.name}</p>
                <p className="text-sm text-muted-foreground">
                  ${product.revenue.toFixed(2)} revenue
                </p>
              </div>
              <Badge 
                variant={product.trend === 'up' ? 'default' : 'destructive'}
                className="flex items-center gap-1"
              >
                {product.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {Math.abs(product.growth)}%
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

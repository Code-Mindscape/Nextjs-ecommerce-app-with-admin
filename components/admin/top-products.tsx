import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const topProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    sales: 245,
    revenue: 24499.55,
    image: "/placeholder.svg?height=40&width=40&text=WBH"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    sales: 189,
    revenue: 37799.11,
    image: "/placeholder.svg?height=40&width=40&text=SFW"
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    sales: 156,
    revenue: 12479.44,
    image: "/placeholder.svg?height=40&width=40&text=PCM"
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    sales: 98,
    revenue: 29399.02,
    image: "/placeholder.svg?height=40&width=40&text=EOC"
  },
  {
    id: 5,
    name: "Wireless Phone Charger",
    sales: 234,
    revenue: 8187.66,
    image: "/placeholder.svg?height=40&width=40&text=WPC"
  }
]

export function TopProducts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Selling Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <div key={product.id} className="flex items-center space-x-4">
              <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center">
                {index + 1}
              </Badge>
              <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.sales} sold</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">${product.revenue.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

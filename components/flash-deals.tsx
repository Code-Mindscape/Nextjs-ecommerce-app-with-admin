import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Zap } from 'lucide-react'

const flashDeals = [
  {
    id: 1,
    name: "Wireless Gaming Headset",
    originalPrice: 199.99,
    salePrice: 89.99,
    discount: 55,
    image: "/placeholder.svg?height=200&width=200&text=Gaming+Headset",
    sold: 45,
    total: 100,
    timeLeft: "2h 15m"
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    originalPrice: 299.99,
    salePrice: 149.99,
    discount: 50,
    image: "/placeholder.svg?height=200&width=200&text=Smart+Watch",
    sold: 78,
    total: 120,
    timeLeft: "1h 45m"
  },
  {
    id: 3,
    name: "4K Webcam",
    originalPrice: 129.99,
    salePrice: 59.99,
    discount: 54,
    image: "/placeholder.svg?height=200&width=200&text=4K+Webcam",
    sold: 23,
    total: 50,
    timeLeft: "3h 30m"
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    originalPrice: 89.99,
    salePrice: 39.99,
    discount: 56,
    image: "/placeholder.svg?height=200&width=200&text=Bluetooth+Speaker",
    sold: 67,
    total: 80,
    timeLeft: "4h 20m"
  }
]

export function FlashDeals() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <Zap className="h-6 w-6 text-yellow-500" />
        <h2 className="text-3xl font-bold">Flash Deals</h2>
        <Badge variant="destructive" className="ml-2">
          Limited Time
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {flashDeals.map((deal) => (
          <Card key={deal.id} className="group hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="relative">
                <Link href={`/products/${deal.id}`}>
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={deal.image || "/placeholder.svg"}
                      alt={deal.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>
                <Badge className="absolute top-2 left-2 bg-red-500">
                  -{deal.discount}%
                </Badge>
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {deal.timeLeft}
                </div>
              </div>
              <div className="p-4">
                <Link href={`/products/${deal.id}`}>
                  <h3 className="font-medium mb-2 hover:text-primary line-clamp-2">
                    {deal.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl font-bold text-red-600">
                    ${deal.salePrice}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ${deal.originalPrice}
                  </span>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Sold: {deal.sold}</span>
                    <span>Available: {deal.total - deal.sold}</span>
                  </div>
                  <Progress value={(deal.sold / deal.total) * 100} className="h-2" />
                </div>
                <Button className="w-full" size="sm">
                  Buy Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

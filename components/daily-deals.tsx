import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Calendar } from 'lucide-react'

const dailyDeals = [
  {
    id: 1,
    name: "Premium Laptop Stand",
    originalPrice: 79.99,
    salePrice: 49.99,
    discount: 38,
    rating: 4.5,
    reviews: 234,
    image: "/placeholder.svg?height=200&width=200&text=Laptop+Stand",
    category: "Office"
  },
  {
    id: 2,
    name: "Organic Cotton Bedsheet Set",
    originalPrice: 129.99,
    salePrice: 79.99,
    discount: 38,
    rating: 4.7,
    reviews: 156,
    image: "/placeholder.svg?height=200&width=200&text=Bedsheet+Set",
    category: "Home"
  },
  {
    id: 3,
    name: "Stainless Steel Water Bottle",
    originalPrice: 34.99,
    salePrice: 19.99,
    discount: 43,
    rating: 4.3,
    reviews: 89,
    image: "/placeholder.svg?height=200&width=200&text=Water+Bottle",
    category: "Sports"
  },
  {
    id: 4,
    name: "LED Desk Lamp with USB Charging",
    originalPrice: 59.99,
    salePrice: 34.99,
    discount: 42,
    rating: 4.6,
    reviews: 178,
    image: "/placeholder.svg?height=200&width=200&text=LED+Desk+Lamp",
    category: "Electronics"
  },
  {
    id: 5,
    name: "Yoga Mat with Carrying Strap",
    originalPrice: 49.99,
    salePrice: 29.99,
    discount: 40,
    rating: 4.4,
    reviews: 267,
    image: "/placeholder.svg?height=200&width=200&text=Yoga+Mat",
    category: "Fitness"
  },
  {
    id: 6,
    name: "Ceramic Coffee Mug Set",
    originalPrice: 39.99,
    salePrice: 24.99,
    discount: 38,
    rating: 4.2,
    reviews: 123,
    image: "/placeholder.svg?height=200&width=200&text=Coffee+Mug+Set",
    category: "Kitchen"
  }
]

export function DailyDeals() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="h-6 w-6 text-blue-500" />
        <h2 className="text-3xl font-bold">Daily Deals</h2>
        <Badge variant="outline" className="ml-2">
          Today Only
        </Badge>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dailyDeals.map((deal) => (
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
                <Badge className="absolute top-2 left-2 bg-blue-500">
                  -{deal.discount}%
                </Badge>
                <Badge variant="outline" className="absolute top-2 right-2 bg-white">
                  {deal.category}
                </Badge>
              </div>
              <div className="p-4">
                <Link href={`/products/${deal.id}`}>
                  <h3 className="font-medium mb-2 hover:text-primary line-clamp-2">
                    {deal.name}
                  </h3>
                </Link>
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(deal.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground ml-2">
                    ({deal.reviews})
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl font-bold text-blue-600">
                    ${deal.salePrice}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ${deal.originalPrice}
                  </span>
                </div>
                <Button className="w-full" size="sm" variant="outline">
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

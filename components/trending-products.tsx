import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, TrendingUp } from 'lucide-react'

const trendingProducts = [
  {
    id: 5,
    name: "Minimalist Desk Lamp",
    price: 45.99,
    rating: 4.4,
    reviews: 92,
    image: "/placeholder.svg?height=200&width=200&text=Desk+Lamp",
    trend: "+15%"
  },
  {
    id: 6,
    name: "Organic Cotton T-Shirt",
    price: 24.99,
    rating: 4.2,
    reviews: 234,
    image: "/placeholder.svg?height=200&width=200&text=T-Shirt",
    trend: "+28%"
  },
  {
    id: 7,
    name: "Stainless Steel Water Bottle",
    price: 19.99,
    rating: 4.7,
    reviews: 167,
    image: "/placeholder.svg?height=200&width=200&text=Water+Bottle",
    trend: "+42%"
  },
  {
    id: 8,
    name: "Wireless Phone Charger",
    price: 34.99,
    rating: 4.1,
    reviews: 88,
    image: "/placeholder.svg?height=200&width=200&text=Wireless+Charger",
    trend: "+19%"
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    price: 59.99,
    rating: 4.6,
    reviews: 145,
    image: "/placeholder.svg?height=200&width=200&text=Bluetooth+Speaker",
    trend: "+33%"
  },
  {
    id: 10,
    name: "Plant-Based Protein Powder",
    price: 39.99,
    rating: 4.3,
    reviews: 76,
    image: "/placeholder.svg?height=200&width=200&text=Protein+Powder",
    trend: "+25%"
  }
]

export function TrendingProducts() {
  return (
    <section className="py-8 sm:py-12">
      <div className="container px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 flex items-center gap-2">
              <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              Trending Now
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">Most popular products this week</p>
          </div>
          <Button variant="outline" asChild className="self-start sm:self-auto">
            <Link href="/trending">View All Trending</Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {trendingProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-2 sm:p-3">
                <div className="relative mb-2 sm:mb-3">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative h-24 sm:h-28 lg:h-32 overflow-hidden rounded-lg">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>
                  <Badge className="absolute top-1 right-1 text-xs px-1 py-0" variant="destructive">
                    {product.trend}
                  </Badge>
                </div>
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-medium text-xs sm:text-sm mb-1 hover:text-primary line-clamp-2">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center mb-1 sm:mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground ml-1">
                    ({product.reviews})
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-1 sm:space-y-0">
                  <span className="font-bold text-xs sm:text-sm">${product.price}</span>
                  <Button size="sm" variant="outline" className="text-xs px-2 py-1 h-6 sm:h-7">
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart } from 'lucide-react'

const featuredProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 99.99,
    originalPrice: 149.99,
    rating: 4.5,
    reviews: 128,
    image: "/placeholder.svg?height=300&width=300&text=Headphones",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.8,
    reviews: 89,
    image: "/placeholder.svg?height=300&width=300&text=Smart+Watch",
    badge: "New"
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.3,
    reviews: 156,
    image: "/placeholder.svg?height=300&width=300&text=Coffee+Maker",
    badge: "Sale"
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.6,
    reviews: 73,
    image: "/placeholder.svg?height=300&width=300&text=Office+Chair",
    badge: "Featured"
  }
]

export function FeaturedProducts() {
  return (
    <section className="py-8 sm:py-12">
      <div className="container px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 space-y-4 sm:space-y-0">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Featured Products</h2>
            <p className="text-muted-foreground text-sm sm:text-base">Hand-picked items just for you</p>
          </div>
          <Button variant="outline" asChild className="self-start sm:self-auto">
            <Link href="/products">View All</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="relative">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden rounded-t-lg">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>
                  <Badge className="absolute top-2 left-2 text-xs" variant="secondary">
                    {product.badge}
                  </Badge>
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white h-8 w-8"
                  >
                    <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>
                <div className="p-3 sm:p-4">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-medium mb-2 hover:text-primary line-clamp-2 text-sm sm:text-base">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 sm:h-4 sm:w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs sm:text-sm text-muted-foreground ml-2">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-base sm:text-lg font-bold">${product.price}</span>
                      <span className="text-xs sm:text-sm text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    </div>
                    <Button size="sm" className="text-xs sm:text-sm">Add to Cart</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

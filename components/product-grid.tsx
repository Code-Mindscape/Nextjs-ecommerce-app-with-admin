import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, ShoppingCart } from 'lucide-react'

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 99.99,
    originalPrice: 149.99,
    rating: 4.5,
    reviews: 128,
    image: "/placeholder.svg?height=300&width=300&text=Headphones",
    badge: "Best Seller",
    inStock: true
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.8,
    reviews: 89,
    image: "/placeholder.svg?height=300&width=300&text=Smart+Watch",
    badge: "New",
    inStock: true
  },
  // Add more products...
  ...Array.from({ length: 22 }, (_, i) => ({
    id: i + 3,
    name: `Product ${i + 3}`,
    price: Math.floor(Math.random() * 200) + 20,
    originalPrice: Math.floor(Math.random() * 300) + 50,
    rating: Math.floor(Math.random() * 2) + 3.5,
    reviews: Math.floor(Math.random() * 200) + 10,
    image: `/placeholder.svg?height=300&width=300&text=Product+${i + 3}`,
    badge: ['Sale', 'New', 'Featured'][Math.floor(Math.random() * 3)],
    inStock: Math.random() > 0.1
  }))
]

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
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
              {product.badge && (
                <Badge className="absolute top-2 left-2 text-xs" variant="secondary">
                  {product.badge}
                </Badge>
              )}
              <div className="absolute top-2 right-2 flex flex-col gap-1 sm:gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  className="bg-white/80 hover:bg-white h-7 w-7 sm:h-8 sm:w-8"
                >
                  <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="bg-white/80 hover:bg-white h-7 w-7 sm:h-8 sm:w-8"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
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
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 space-y-2 sm:space-y-0">
                <div className="flex items-center space-x-2">
                  <span className="text-base sm:text-lg font-bold">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs sm:text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
              <Button 
                className="w-full text-xs sm:text-sm" 
                size="sm"
                disabled={!product.inStock}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

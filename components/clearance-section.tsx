import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Percent } from 'lucide-react'

const clearanceItems = [
  {
    id: 1,
    name: "Vintage Leather Jacket",
    originalPrice: 199.99,
    salePrice: 79.99,
    discount: 60,
    image: "/placeholder.svg?height=200&width=200&text=Leather+Jacket",
    stock: "Last 3 items"
  },
  {
    id: 2,
    name: "Retro Gaming Console",
    originalPrice: 149.99,
    salePrice: 69.99,
    discount: 53,
    image: "/placeholder.svg?height=200&width=200&text=Gaming+Console",
    stock: "Last 5 items"
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    originalPrice: 89.99,
    salePrice: 29.99,
    discount: 67,
    image: "/placeholder.svg?height=200&width=200&text=Sunglasses",
    stock: "Last 2 items"
  },
  {
    id: 4,
    name: "Wireless Earbuds",
    originalPrice: 129.99,
    salePrice: 49.99,
    discount: 62,
    image: "/placeholder.svg?height=200&width=200&text=Wireless+Earbuds",
    stock: "Last 8 items"
  }
]

export function ClearanceSection() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <Percent className="h-6 w-6 text-green-500" />
        <h2 className="text-3xl font-bold">Clearance Sale</h2>
        <Badge variant="destructive" className="ml-2">
          Final Sale
        </Badge>
      </div>
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clearanceItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-lg transition-shadow bg-white dark:bg-gray-800">
              <CardContent className="p-0">
                <div className="relative">
                  <Link href={`/products/${item.id}`}>
                    <div className="relative h-48 overflow-hidden rounded-t-lg">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>
                  <Badge className="absolute top-2 left-2 bg-green-500">
                    -{item.discount}%
                  </Badge>
                  <Badge variant="destructive" className="absolute top-2 right-2">
                    {item.stock}
                  </Badge>
                </div>
                <div className="p-4">
                  <Link href={`/products/${item.id}`}>
                    <h3 className="font-medium mb-2 hover:text-primary line-clamp-2">
                      {item.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl font-bold text-green-600">
                      ${item.salePrice}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${item.originalPrice}
                    </span>
                  </div>
                  <Button className="w-full" size="sm" variant="destructive">
                    Final Sale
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

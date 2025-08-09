import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from 'lucide-react'

const popularCategories = [
  {
    id: 1,
    name: "Smartphones",
    parent: "Electronics",
    image: "/placeholder.svg?height=150&width=150&text=Smartphones",
    href: "/categories/electronics/smartphones",
    growth: "+25%"
  },
  {
    id: 2,
    name: "Sneakers",
    parent: "Fashion",
    image: "/placeholder.svg?height=150&width=150&text=Sneakers",
    href: "/categories/fashion/sneakers",
    growth: "+18%"
  },
  {
    id: 3,
    name: "Gaming",
    parent: "Electronics",
    image: "/placeholder.svg?height=150&width=150&text=Gaming",
    href: "/categories/electronics/gaming",
    growth: "+32%"
  },
  {
    id: 4,
    name: "Skincare",
    parent: "Beauty",
    image: "/placeholder.svg?height=150&width=150&text=Skincare",
    href: "/categories/beauty/skincare",
    growth: "+22%"
  },
  {
    id: 5,
    name: "Fitness Equipment",
    parent: "Sports",
    image: "/placeholder.svg?height=150&width=150&text=Fitness",
    href: "/categories/sports/fitness",
    growth: "+15%"
  },
  {
    id: 6,
    name: "Kitchen Appliances",
    parent: "Home",
    image: "/placeholder.svg?height=150&width=150&text=Kitchen",
    href: "/categories/home/kitchen",
    growth: "+28%"
  }
]

export function PopularCategories() {
  return (
    <section className="py-12">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Trending Categories</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {popularCategories.map((category) => (
          <Link key={category.id} href={category.href}>
            <Card className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-4 text-center">
                <div className="relative h-20 w-20 mx-auto mb-3 overflow-hidden rounded-full">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <h3 className="font-medium text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-muted-foreground mb-2">{category.parent}</p>
                <Badge variant="destructive" className="text-xs">
                  {category.growth}
                </Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}

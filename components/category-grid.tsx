import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    id: 1,
    name: "Electronics",
    image: "/placeholder.svg?height=200&width=200&text=Electronics",
    href: "/categories/electronics"
  },
  {
    id: 2,
    name: "Fashion",
    image: "/placeholder.svg?height=200&width=200&text=Fashion",
    href: "/categories/fashion"
  },
  {
    id: 3,
    name: "Home & Garden",
    image: "/placeholder.svg?height=200&width=200&text=Home+Garden",
    href: "/categories/home-garden"
  },
  {
    id: 4,
    name: "Sports",
    image: "/placeholder.svg?height=200&width=200&text=Sports",
    href: "/categories/sports"
  },
  {
    id: 5,
    name: "Books",
    image: "/placeholder.svg?height=200&width=200&text=Books",
    href: "/categories/books"
  },
  {
    id: 6,
    name: "Beauty",
    image: "/placeholder.svg?height=200&width=200&text=Beauty",
    href: "/categories/beauty"
  }
]

export function CategoryGrid() {
  return (
    <section className="py-8 sm:py-12">
      <div className="container px-4">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">Shop by Category</h2>
          <p className="text-muted-foreground text-sm sm:text-base">Discover our wide range of products</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-3 sm:p-4 text-center">
                  <div className="relative h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 mx-auto mb-2 sm:mb-3 overflow-hidden rounded-full">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <h3 className="font-medium text-xs sm:text-sm">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

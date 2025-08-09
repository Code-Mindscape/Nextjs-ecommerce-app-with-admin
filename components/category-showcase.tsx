import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mainCategories = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets and tech accessories",
    image: "/placeholder.svg?height=400&width=600&text=Electronics",
    href: "/categories/electronics",
    productCount: 1250,
    featured: true
  },
  {
    id: 2,
    name: "Fashion",
    description: "Trendy clothing and accessories",
    image: "/placeholder.svg?height=400&width=600&text=Fashion",
    href: "/categories/fashion",
    productCount: 2100,
    featured: true
  },
  {
    id: 3,
    name: "Home & Garden",
    description: "Everything for your home and garden",
    image: "/placeholder.svg?height=400&width=600&text=Home+Garden",
    href: "/categories/home-garden",
    productCount: 890,
    featured: false
  },
  {
    id: 4,
    name: "Sports & Fitness",
    description: "Gear up for your active lifestyle",
    image: "/placeholder.svg?height=400&width=600&text=Sports+Fitness",
    href: "/categories/sports",
    productCount: 650,
    featured: false
  },
  {
    id: 5,
    name: "Beauty & Health",
    description: "Skincare, makeup, and wellness products",
    image: "/placeholder.svg?height=400&width=600&text=Beauty+Health",
    href: "/categories/beauty",
    productCount: 780,
    featured: false
  },
  {
    id: 6,
    name: "Books & Media",
    description: "Books, movies, music, and more",
    image: "/placeholder.svg?height=400&width=600&text=Books+Media",
    href: "/categories/books",
    productCount: 1500,
    featured: false
  }
]

export function CategoryShowcase() {
  const featuredCategories = mainCategories.filter(cat => cat.featured)
  const regularCategories = mainCategories.filter(cat => !cat.featured)

  return (
    <div className="space-y-12">
      {/* Featured Categories */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Featured Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredCategories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <h3 className="text-3xl font-bold mb-2">{category.name}</h3>
                        <p className="text-lg mb-4">{category.description}</p>
                        <Badge variant="secondary" className="bg-white/20 text-white">
                          {category.productCount} Products
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* All Categories Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-6">All Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {regularCategories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {category.description}
                    </p>
                    <Badge variant="outline">
                      {category.productCount} Products
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

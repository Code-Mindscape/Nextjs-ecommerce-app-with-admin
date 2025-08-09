import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const brands = [
  {
    id: 1,
    name: "Apple",
    logo: "/placeholder.svg?height=60&width=120&text=Apple"
  },
  {
    id: 2,
    name: "Samsung",
    logo: "/placeholder.svg?height=60&width=120&text=Samsung"
  },
  {
    id: 3,
    name: "Nike",
    logo: "/placeholder.svg?height=60&width=120&text=Nike"
  },
  {
    id: 4,
    name: "Adidas",
    logo: "/placeholder.svg?height=60&width=120&text=Adidas"
  },
  {
    id: 5,
    name: "Sony",
    logo: "/placeholder.svg?height=60&width=120&text=Sony"
  },
  {
    id: 6,
    name: "LG",
    logo: "/placeholder.svg?height=60&width=120&text=LG"
  }
]

export function BrandShowcase() {
  return (
    <section className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Trusted Brands</h2>
        <p className="text-muted-foreground">Shop from the world's leading brands</p>
      </div>
      <Card>
        <CardContent className="p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {brands.map((brand) => (
              <div key={brand.id} className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity">
                <Image
                  src={brand.logo || "/placeholder.svg"}
                  alt={brand.name}
                  width={120}
                  height={60}
                  className="object-contain filter grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

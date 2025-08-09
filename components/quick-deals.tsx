import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Zap } from 'lucide-react'

const quickDeals = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    originalPrice: 149.99,
    salePrice: 79.99,
    discount: 47,
    image: "/placeholder.svg?height=150&width=150&text=Earbuds+Pro",
    timeLeft: "2h 30m"
  },
  {
    id: 2,
    name: "Smart Home Hub",
    originalPrice: 199.99,
    salePrice: 119.99,
    discount: 40,
    image: "/placeholder.svg?height=150&width=150&text=Smart+Hub",
    timeLeft: "1h 45m"
  },
  {
    id: 3,
    name: "Fitness Tracker",
    originalPrice: 89.99,
    salePrice: 49.99,
    discount: 44,
    image: "/placeholder.svg?height=150&width=150&text=Fitness+Tracker",
    timeLeft: "3h 15m"
  }
]

export function QuickDeals() {
  return (
    <section className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-orange-500" />
          <h2 className="text-2xl font-bold">Flash Deals</h2>
          <Badge variant="destructive">Limited Time</Badge>
        </div>
        <Button variant="outline" asChild>
          <Link href="/deals">View All Deals</Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickDeals.map((deal) => (
          <Card key={deal.id} className="group hover:shadow-lg transition-shadow bg-white dark:bg-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                  <Image
                    src={deal.image || "/placeholder.svg"}
                    alt={deal.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm mb-1">{deal.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-red-600">${deal.salePrice}</span>
                    <span className="text-xs text-muted-foreground line-through">
                      ${deal.originalPrice}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {deal.timeLeft}
                  </div>
                </div>
                <Badge className="bg-red-500 text-white">
                  -{deal.discount}%
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

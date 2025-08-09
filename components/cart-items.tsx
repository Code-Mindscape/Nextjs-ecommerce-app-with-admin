import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, Trash2 } from 'lucide-react'

const cartItems = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 99.99,
    quantity: 1,
    image: "/placeholder.svg?height=100&width=100&text=Headphones"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 199.99,
    quantity: 2,
    image: "/placeholder.svg?height=100&width=100&text=Smart+Watch"
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    price: 79.99,
    quantity: 1,
    image: "/placeholder.svg?height=100&width=100&text=Coffee+Maker"
  }
]

export function CartItems() {
  return (
    <div className="space-y-4">
      {cartItems.map((item) => (
        <Card key={item.id}>
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-lg flex-shrink-0">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm sm:text-base">{item.name}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">In Stock</p>
                <p className="text-base sm:text-lg font-bold mt-1">${item.price}</p>
              </div>
              <div className="flex items-center justify-between w-full sm:w-auto sm:flex-col sm:items-end space-y-2 sm:space-y-4">
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="icon" className="h-7 w-7 sm:h-8 sm:w-8">
                    <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                  <span className="w-8 text-center text-sm sm:text-base">{item.quantity}</span>
                  <Button variant="outline" size="icon" className="h-7 w-7 sm:h-8 sm:w-8">
                    <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm sm:text-base">${(item.price * item.quantity).toFixed(2)}</p>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700 mt-1 sm:mt-2 text-xs sm:text-sm">
                    <Trash2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

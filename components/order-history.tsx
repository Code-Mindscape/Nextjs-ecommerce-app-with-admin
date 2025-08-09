import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Package, Truck, CheckCircle, Clock, Eye } from 'lucide-react'

const orders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered",
    total: 299.97,
    items: [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 99.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=Headphones"
      },
      {
        id: 2,
        name: "Smart Fitness Watch",
        price: 199.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=Smart+Watch"
      }
    ],
    tracking: "TRK123456789"
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-20",
    status: "shipped",
    total: 159.98,
    items: [
      {
        id: 3,
        name: "Premium Coffee Maker",
        price: 79.99,
        quantity: 2,
        image: "/placeholder.svg?height=80&width=80&text=Coffee+Maker"
      }
    ],
    tracking: "TRK987654321"
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-25",
    status: "processing",
    total: 449.99,
    items: [
      {
        id: 4,
        name: "Ergonomic Office Chair",
        price: 299.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=Office+Chair"
      },
      {
        id: 5,
        name: "Desk Lamp",
        price: 149.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=Desk+Lamp"
      }
    ]
  },
  {
    id: "ORD-2024-004",
    date: "2024-01-28",
    status: "pending",
    total: 89.99,
    items: [
      {
        id: 6,
        name: "Wireless Phone Charger",
        price: 34.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=Wireless+Charger"
      },
      {
        id: 7,
        name: "Bluetooth Speaker",
        price: 54.99,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=Bluetooth+Speaker"
      }
    ]
  }
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'delivered':
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case 'shipped':
      return <Truck className="h-4 w-4 text-blue-500" />
    case 'processing':
      return <Package className="h-4 w-4 text-orange-500" />
    case 'pending':
      return <Clock className="h-4 w-4 text-gray-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'delivered':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
    case 'shipped':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
    case 'processing':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
    case 'pending':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
  }
}

export function OrderHistory() {
  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{order.id}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Ordered on {new Date(order.date).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getStatusColor(order.status)}>
                  <div className="flex items-center gap-1">
                    {getStatusIcon(order.status)}
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </Badge>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Order Items */}
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Order Summary */}
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </p>
                  {order.tracking && (
                    <p className="text-sm text-muted-foreground">
                      Tracking: {order.tracking}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                {order.status === 'delivered' && (
                  <>
                    <Button variant="outline" size="sm">
                      Write Review
                    </Button>
                    <Button variant="outline" size="sm">
                      Buy Again
                    </Button>
                  </>
                )}
                {order.status === 'shipped' && (
                  <Button variant="outline" size="sm">
                    Track Package
                  </Button>
                )}
                {(order.status === 'pending' || order.status === 'processing') && (
                  <Button variant="outline" size="sm">
                    Cancel Order
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

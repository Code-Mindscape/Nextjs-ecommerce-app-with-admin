import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Edit, Trash2, Eye, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    category: "Electronics",
    price: 99.99,
    stock: 45,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=WBH"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    sku: "SFW-002",
    category: "Electronics",
    price: 199.99,
    stock: 23,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=SFW"
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    sku: "PCM-003",
    category: "Home & Kitchen",
    price: 79.99,
    stock: 12,
    status: "low_stock",
    image: "/placeholder.svg?height=40&width=40&text=PCM"
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    sku: "EOC-004",
    category: "Furniture",
    price: 299.99,
    stock: 0,
    status: "out_of_stock",
    image: "/placeholder.svg?height=40&width=40&text=EOC"
  },
  {
    id: 5,
    name: "Wireless Phone Charger",
    sku: "WPC-005",
    category: "Electronics",
    price: 34.99,
    stock: 78,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=WPC"
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return <Badge className="bg-green-100 text-green-800">Active</Badge>
    case 'low_stock':
      return <Badge className="bg-yellow-100 text-yellow-800">Low Stock</Badge>
    case 'out_of_stock':
      return <Badge className="bg-red-100 text-red-800">Out of Stock</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export function ProductsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Inventory</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium">{product.name}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>${product.price}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>{getStatusBadge(product.status)}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

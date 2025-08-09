import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Edit, MoreHorizontal, Plus, Minus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const inventory = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    currentStock: 45,
    reservedStock: 5,
    availableStock: 40,
    reorderLevel: 10,
    status: "in_stock",
    lastUpdated: "2024-01-15",
    image: "/placeholder.svg?height=40&width=40&text=WBH"
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    sku: "SFW-002",
    currentStock: 8,
    reservedStock: 3,
    availableStock: 5,
    reorderLevel: 15,
    status: "low_stock",
    lastUpdated: "2024-01-14",
    image: "/placeholder.svg?height=40&width=40&text=SFW"
  },
  {
    id: 3,
    name: "Premium Coffee Maker",
    sku: "PCM-003",
    currentStock: 0,
    reservedStock: 0,
    availableStock: 0,
    reorderLevel: 5,
    status: "out_of_stock",
    lastUpdated: "2024-01-13",
    image: "/placeholder.svg?height=40&width=40&text=PCM"
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    sku: "EOC-004",
    currentStock: 25,
    reservedStock: 2,
    availableStock: 23,
    reorderLevel: 8,
    status: "in_stock",
    lastUpdated: "2024-01-15",
    image: "/placeholder.svg?height=40&width=40&text=EOC"
  },
  {
    id: 5,
    name: "Wireless Phone Charger",
    sku: "WPC-005",
    currentStock: 78,
    reservedStock: 12,
    availableStock: 66,
    reorderLevel: 20,
    status: "in_stock",
    lastUpdated: "2024-01-15",
    image: "/placeholder.svg?height=40&width=40&text=WPC"
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'in_stock':
      return <Badge className="bg-green-100 text-green-800">In Stock</Badge>
    case 'low_stock':
      return <Badge className="bg-yellow-100 text-yellow-800">Low Stock</Badge>
    case 'out_of_stock':
      return <Badge className="bg-red-100 text-red-800">Out of Stock</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export function InventoryTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stock Levels</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Reserved</TableHead>
              <TableHead>Available</TableHead>
              <TableHead>Reorder Level</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground font-mono">{item.sku}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Button size="icon" variant="outline" className="h-6 w-6">
                      <Minus className="h-3 w-3" />
                    </Button>
                    <Input className="w-16 text-center" value={item.currentStock} />
                    <Button size="icon" variant="outline" className="h-6 w-6">
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>{item.reservedStock}</TableCell>
                <TableCell>{item.availableStock}</TableCell>
                <TableCell>{item.reorderLevel}</TableCell>
                <TableCell>{getStatusBadge(item.status)}</TableCell>
                <TableCell>{new Date(item.lastUpdated).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Adjust Stock
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        View History
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        Set Reorder Level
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

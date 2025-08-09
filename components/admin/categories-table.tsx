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

const categories = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    description: "Electronic devices and gadgets",
    products: 456,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=Electronics",
    parent: null
  },
  {
    id: 2,
    name: "Smartphones",
    slug: "smartphones",
    description: "Mobile phones and accessories",
    products: 123,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=Phones",
    parent: "Electronics"
  },
  {
    id: 3,
    name: "Fashion",
    slug: "fashion",
    description: "Clothing and accessories",
    products: 234,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=Fashion",
    parent: null
  },
  {
    id: 4,
    name: "Men's Clothing",
    slug: "mens-clothing",
    description: "Clothing for men",
    products: 89,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=Men",
    parent: "Fashion"
  },
  {
    id: 5,
    name: "Home & Garden",
    slug: "home-garden",
    description: "Home improvement and garden supplies",
    products: 167,
    status: "active",
    image: "/placeholder.svg?height=40&width=40&text=Home",
    parent: null
  },
  {
    id: 6,
    name: "Sports",
    slug: "sports",
    description: "Sports equipment and gear",
    products: 78,
    status: "inactive",
    image: "/placeholder.svg?height=40&width=40&text=Sports",
    parent: null
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return <Badge className="bg-green-100 text-green-800">Active</Badge>
    case 'inactive':
      return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export function CategoriesTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Category Management</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Parent</TableHead>
              <TableHead>Products</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                      <Image
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium">{category.name}</div>
                      <div className="text-sm text-muted-foreground">{category.description}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-sm">{category.slug}</TableCell>
                <TableCell>{category.parent || "-"}</TableCell>
                <TableCell>{category.products}</TableCell>
                <TableCell>{getStatusBadge(category.status)}</TableCell>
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

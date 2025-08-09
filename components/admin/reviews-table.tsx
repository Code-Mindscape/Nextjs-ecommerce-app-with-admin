import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
import { Star, CheckCircle, XCircle, Eye, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const reviews = [
  {
    id: 1,
    customer: "John Doe",
    customerAvatar: "/placeholder.svg?height=32&width=32&text=JD",
    product: "Wireless Bluetooth Headphones",
    productImage: "/placeholder.svg?height=40&width=40&text=WBH",
    rating: 5,
    title: "Excellent sound quality!",
    comment: "These headphones exceeded my expectations. The sound quality is amazing and the battery life is great.",
    date: "2024-01-15",
    status: "approved",
    helpful: 12
  },
  {
    id: 2,
    customer: "Jane Smith",
    customerAvatar: "/placeholder.svg?height=32&width=32&text=JS",
    product: "Smart Fitness Watch",
    productImage: "/placeholder.svg?height=40&width=40&text=SFW",
    rating: 4,
    title: "Good value for money",
    comment: "Works well for tracking workouts. The interface could be more intuitive but overall satisfied.",
    date: "2024-01-14",
    status: "pending",
    helpful: 0
  },
  {
    id: 3,
    customer: "Bob Johnson",
    customerAvatar: "/placeholder.svg?height=32&width=32&text=BJ",
    product: "Premium Coffee Maker",
    productImage: "/placeholder.svg?height=40&width=40&text=PCM",
    rating: 2,
    title: "Not as advertised",
    comment: "The coffee maker broke after just one week of use. Very disappointed with the quality.",
    date: "2024-01-13",
    status: "flagged",
    helpful: 3
  },
  {
    id: 4,
    customer: "Alice Brown",
    customerAvatar: "/placeholder.svg?height=32&width=32&text=AB",
    product: "Ergonomic Office Chair",
    productImage: "/placeholder.svg?height=40&width=40&text=EOC",
    rating: 5,
    title: "Perfect for long work days",
    comment: "This chair has significantly improved my posture and comfort during long work sessions. Highly recommend!",
    date: "2024-01-12",
    status: "approved",
    helpful: 8
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'approved':
      return <Badge className="bg-green-100 text-green-800">Approved</Badge>
    case 'pending':
      return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
    case 'flagged':
      return <Badge className="bg-red-100 text-red-800">Flagged</Badge>
    case 'rejected':
      return <Badge className="bg-gray-100 text-gray-800">Rejected</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

const renderStars = (rating: number) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? 'text-yellow-400 fill-current'
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  )
}

export function ReviewsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Reviews</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Review</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Helpful</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reviews.map((review) => (
              <TableRow key={review.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={review.customerAvatar || "/placeholder.svg"} alt={review.customer} />
                      <AvatarFallback>
                        {review.customer.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{review.customer}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <div className="relative h-8 w-8 overflow-hidden rounded">
                      <Image
                        src={review.productImage || "/placeholder.svg"}
                        alt={review.product}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-sm">{review.product}</div>
                  </div>
                </TableCell>
                <TableCell>{renderStars(review.rating)}</TableCell>
                <TableCell>
                  <div className="max-w-xs">
                    <div className="font-medium text-sm">{review.title}</div>
                    <div className="text-sm text-muted-foreground line-clamp-2">
                      {review.comment}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{new Date(review.date).toLocaleDateString()}</TableCell>
                <TableCell>{getStatusBadge(review.status)}</TableCell>
                <TableCell>{review.helpful}</TableCell>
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
                        View Full Review
                      </DropdownMenuItem>
                      {review.status === 'pending' && (
                        <>
                          <DropdownMenuItem>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Approve
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </DropdownMenuItem>
                        </>
                      )}
                      <DropdownMenuItem>
                        Reply to Review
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

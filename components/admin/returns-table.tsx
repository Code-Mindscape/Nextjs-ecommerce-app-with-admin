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
import { Eye, CheckCircle, XCircle, MessageSquare } from 'lucide-react'

const returns = [
  {
    id: "RET-2024-001",
    orderId: "ORD-2024-001",
    customer: "John Doe",
    product: "Wireless Bluetooth Headphones",
    reason: "Defective",
    requestDate: "2024-01-14",
    status: "pending",
    refundAmount: 99.99
  },
  {
    id: "RET-2024-002",
    orderId: "ORD-2024-002",
    customer: "Jane Smith",
    product: "Smart Fitness Watch",
    reason: "Wrong size",
    requestDate: "2024-01-13",
    status: "approved",
    refundAmount: 199.99
  },
  {
    id: "RET-2024-003",
    orderId: "ORD-2024-003",
    customer: "Bob Johnson",
    product: "Premium Coffee Maker",
    reason: "Not as described",
    requestDate: "2024-01-12",
    status: "rejected",
    refundAmount: 79.99
  },
  {
    id: "RET-2024-004",
    orderId: "ORD-2024-004",
    customer: "Alice Brown",
    product: "Ergonomic Office Chair",
    reason: "Changed mind",
    requestDate: "2024-01-11",
    status: "completed",
    refundAmount: 299.99
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'pending':
      return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
    case 'approved':
      return <Badge className="bg-green-100 text-green-800">Approved</Badge>
    case 'rejected':
      return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
    case 'completed':
      return <Badge className="bg-blue-100 text-blue-800">Completed</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export function ReturnsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Return Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Return ID</TableHead>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Request Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Refund Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {returns.map((returnItem) => (
              <TableRow key={returnItem.id}>
                <TableCell className="font-mono text-sm">{returnItem.id}</TableCell>
                <TableCell className="font-mono text-sm">{returnItem.orderId}</TableCell>
                <TableCell>{returnItem.customer}</TableCell>
                <TableCell>{returnItem.product}</TableCell>
                <TableCell>{returnItem.reason}</TableCell>
                <TableCell>{new Date(returnItem.requestDate).toLocaleDateString()}</TableCell>
                <TableCell>{getStatusBadge(returnItem.status)}</TableCell>
                <TableCell>${returnItem.refundAmount.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-1 justify-end">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    {returnItem.status === 'pending' && (
                      <>
                        <Button size="sm" variant="outline">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline">
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Message
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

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
import { Edit, Trash2, Users, Mail, MoreHorizontal } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const customerGroups = [
  {
    id: 1,
    name: "VIP Customers",
    description: "High-value customers with $1000+ lifetime value",
    customers: 156,
    criteria: "Lifetime value > $1000",
    discount: 15,
    status: "active",
    created: "2023-01-15"
  },
  {
    id: 2,
    name: "Loyalty Members",
    description: "Customers enrolled in loyalty program",
    customers: 892,
    criteria: "Loyalty program member",
    discount: 10,
    status: "active",
    created: "2023-02-01"
  },
  {
    id: 3,
    name: "New Customers",
    description: "Customers who joined in the last 30 days",
    customers: 234,
    criteria: "Registration date < 30 days",
    discount: 5,
    status: "active",
    created: "2023-03-01"
  },
  {
    id: 4,
    name: "Frequent Buyers",
    description: "Customers with 5+ orders in the last 6 months",
    customers: 445,
    criteria: "Orders > 5 in 6 months",
    discount: 12,
    status: "active",
    created: "2023-04-01"
  },
  {
    id: 5,
    name: "Inactive Customers",
    description: "Customers who haven't ordered in 6+ months",
    customers: 678,
    criteria: "Last order > 6 months ago",
    discount: 20,
    status: "paused",
    created: "2023-05-01"
  }
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return <Badge className="bg-green-100 text-green-800">Active</Badge>
    case 'paused':
      return <Badge className="bg-yellow-100 text-yellow-800">Paused</Badge>
    case 'inactive':
      return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export function CustomerGroupsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Groups</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Group Name</TableHead>
              <TableHead>Customers</TableHead>
              <TableHead>Criteria</TableHead>
              <TableHead>Discount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customerGroups.map((group) => (
              <TableRow key={group.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{group.name}</div>
                    <div className="text-sm text-muted-foreground">{group.description}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    {group.customers}
                  </div>
                </TableCell>
                <TableCell className="text-sm">{group.criteria}</TableCell>
                <TableCell>{group.discount}%</TableCell>
                <TableCell>{getStatusBadge(group.status)}</TableCell>
                <TableCell>{new Date(group.created).toLocaleDateString()}</TableCell>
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
                        Edit Group
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail className="mr-2 h-4 w-4" />
                        Send Campaign
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Users className="mr-2 h-4 w-4" />
                        View Members
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Group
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

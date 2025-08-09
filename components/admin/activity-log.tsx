import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Filter } from 'lucide-react'

const activities = [
  {
    id: 1,
    action: "Updated product inventory",
    details: "Changed stock for 'Wireless Headphones' from 15 to 25 units",
    timestamp: "2023-12-14 14:30:25",
    type: "inventory",
    ip: "192.168.1.100"
  },
  {
    id: 2,
    action: "Processed order refund",
    details: "Refunded order #12847 for $89.99",
    timestamp: "2023-12-14 13:45:12",
    type: "order",
    ip: "192.168.1.100"
  },
  {
    id: 3,
    action: "Added new product",
    details: "Created product 'Smart Fitness Tracker' in Electronics category",
    timestamp: "2023-12-14 11:20:08",
    type: "product",
    ip: "192.168.1.100"
  },
  {
    id: 4,
    action: "Updated shipping settings",
    details: "Modified Express Shipping rate from $19.99 to $17.99",
    timestamp: "2023-12-14 10:15:33",
    type: "settings",
    ip: "192.168.1.100"
  },
  {
    id: 5,
    action: "Login successful",
    details: "Logged in from Chrome browser",
    timestamp: "2023-12-14 09:00:00",
    type: "auth",
    ip: "192.168.1.100"
  },
  {
    id: 6,
    action: "Approved customer review",
    details: "Approved 5-star review for 'Premium Coffee Maker'",
    timestamp: "2023-12-13 16:45:22",
    type: "review",
    ip: "192.168.1.100"
  },
  {
    id: 7,
    action: "Updated customer information",
    details: "Modified shipping address for customer John Smith",
    timestamp: "2023-12-13 15:30:15",
    type: "customer",
    ip: "192.168.1.100"
  },
  {
    id: 8,
    action: "Generated sales report",
    details: "Exported monthly sales report for November 2023",
    timestamp: "2023-12-13 14:20:45",
    type: "report",
    ip: "192.168.1.100"
  }
]

const getTypeBadge = (type: string) => {
  const variants = {
    inventory: "bg-blue-100 text-blue-800",
    order: "bg-green-100 text-green-800",
    product: "bg-purple-100 text-purple-800",
    settings: "bg-orange-100 text-orange-800",
    auth: "bg-gray-100 text-gray-800",
    review: "bg-yellow-100 text-yellow-800",
    customer: "bg-pink-100 text-pink-800",
    report: "bg-indigo-100 text-indigo-800"
  }
  
  return (
    <Badge className={variants[type as keyof typeof variants] || "bg-gray-100 text-gray-800"}>
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  )
}

export function ActivityLog() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle>Activity Log</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search activities..." className="pl-8 w-64" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="auth">Authentication</SelectItem>
                  <SelectItem value="order">Orders</SelectItem>
                  <SelectItem value="product">Products</SelectItem>
                  <SelectItem value="inventory">Inventory</SelectItem>
                  <SelectItem value="settings">Settings</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getTypeBadge(activity.type)}
                    <span className="font-medium">{activity.action}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {activity.details}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{activity.timestamp}</span>
                    <span>IP: {activity.ip}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

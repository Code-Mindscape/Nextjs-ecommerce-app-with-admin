import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Settings } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const zones = [
  {
    id: 1,
    name: "Domestic US",
    regions: ["United States", "Puerto Rico"],
    methods: 4,
    orders: 1247,
    status: "active"
  },
  {
    id: 2,
    name: "North America",
    regions: ["Canada", "Mexico"],
    methods: 3,
    orders: 234,
    status: "active"
  },
  {
    id: 3,
    name: "Europe",
    regions: ["EU Countries", "United Kingdom", "Norway", "Switzerland"],
    methods: 2,
    orders: 156,
    status: "active"
  },
  {
    id: 4,
    name: "Asia Pacific",
    regions: ["Australia", "Japan", "Singapore", "South Korea"],
    methods: 2,
    orders: 89,
    status: "active"
  },
  {
    id: 5,
    name: "Rest of World",
    regions: ["All other countries"],
    methods: 1,
    orders: 45,
    status: "inactive"
  }
]

export function ZonesTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shipping Zones</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Zone Name</TableHead>
              <TableHead>Regions</TableHead>
              <TableHead>Methods</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {zones.map((zone) => (
              <TableRow key={zone.id}>
                <TableCell className="font-medium">{zone.name}</TableCell>
                <TableCell>
                  <div className="max-w-xs">
                    <p className="text-sm truncate">{zone.regions.join(', ')}</p>
                    <p className="text-xs text-muted-foreground">
                      {zone.regions.length} region{zone.regions.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </TableCell>
                <TableCell>{zone.methods}</TableCell>
                <TableCell>{zone.orders.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={zone.status === 'active' ? 'default' : 'secondary'}>
                    {zone.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <Trash2 className="h-4 w-4" />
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

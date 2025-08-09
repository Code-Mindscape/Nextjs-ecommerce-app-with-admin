import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ZoneMap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Zone Coverage</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Interactive Map</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">Zone Statistics</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm">Active Zones</span>
                <Badge>4</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Countries Covered</span>
                <Badge variant="outline">45</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Total Orders</span>
                <Badge variant="outline">1,771</Badge>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Download } from 'lucide-react'

export function TrackingHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Package Tracking</h1>
        <p className="text-muted-foreground">
          Monitor shipments and delivery status in real-time
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search tracking number..." className="pl-8 w-64" />
        </div>
        <Button variant="outline">
          <MapPin className="mr-2 h-4 w-4" />
          Live Map
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  )
}

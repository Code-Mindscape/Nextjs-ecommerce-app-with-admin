import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download, Filter, RefreshCw } from 'lucide-react'

export function ReturnsHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Returns & Refunds</h1>
        <p className="text-muted-foreground">
          Manage customer returns and refund requests
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search returns..."
            className="w-64"
          />
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>
    </div>
  )
}

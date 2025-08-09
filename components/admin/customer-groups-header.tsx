import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Download, Filter } from 'lucide-react'

export function CustomerGroupsHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customer Groups</h1>
        <p className="text-muted-foreground">
          Organize customers into groups for targeted marketing
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search groups..."
            className="w-64"
          />
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Group
        </Button>
      </div>
    </div>
  )
}

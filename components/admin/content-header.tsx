"use client"

import { Button } from "@/components/ui/button"
import { Plus, Save } from 'lucide-react'

export function ContentHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Content Management</h1>
        <p className="text-muted-foreground">
          Manage your homepage slider, pages, and promotional banners
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Content
        </Button>
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}

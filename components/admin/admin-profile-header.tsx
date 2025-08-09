import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Settings, Edit } from 'lucide-react'

export function AdminProfileHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src="/placeholder.svg?height=64&width=64&text=Admin" alt="Admin" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Profile</h1>
          <p className="text-muted-foreground">Manage your account settings and preferences</p>
          <div className="flex items-center gap-2 mt-2">
            <Badge>Super Admin</Badge>
            <Badge variant="outline">Active</Badge>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <Settings className="mr-2 h-4 w-4" />
          Preferences
        </Button>
        <Button>
          <Edit className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </div>
    </div>
  )
}

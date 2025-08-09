import { AdminProfileHeader } from "@/components/admin/admin-profile-header"
import { ProfileSettings } from "@/components/admin/profile-settings"
import { SecuritySettings as AdminSecuritySettings } from "@/components/admin/admin-security-settings"
import { NotificationSettings } from "@/components/admin/notification-settings"
import { ActivityLog } from "@/components/admin/activity-log"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminProfilePage() {
  return (
    <div className="space-y-6">
      <AdminProfileHeader />
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ProfileSettings />
        </TabsContent>
        <TabsContent value="security">
          <AdminSecuritySettings />
        </TabsContent>
        <TabsContent value="notifications">
          <NotificationSettings />
        </TabsContent>
        <TabsContent value="activity">
          <ActivityLog />
        </TabsContent>
      </Tabs>
    </div>
  )
}

import { SettingsHeader } from "@/components/admin/settings-header"
import { GeneralSettings } from "@/components/admin/general-settings"
import { PaymentSettings } from "@/components/admin/payment-settings"
import { EmailSettings } from "@/components/admin/email-settings"
import { SecuritySettings } from "@/components/admin/security-settings"
import { SeoSettings } from "@/components/admin/seo-settings"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <SettingsHeader />
      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="payment">Payment</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
        </TabsList>
        <TabsContent value="general">
          <GeneralSettings />
        </TabsContent>
        <TabsContent value="payment">
          <PaymentSettings />
        </TabsContent>
        <TabsContent value="email">
          <EmailSettings />
        </TabsContent>
        <TabsContent value="security">
          <SecuritySettings />
        </TabsContent>
        <TabsContent value="seo">
          <SeoSettings />
        </TabsContent>
      </Tabs>
    </div>
  )
}

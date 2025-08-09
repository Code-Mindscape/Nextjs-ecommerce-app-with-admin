import { ContentHeader } from "@/components/admin/content-header"
import { SliderManagement } from "@/components/admin/slider-management"
import { PagesManagement } from "@/components/admin/pages-management"
import { BannersManagement } from "@/components/admin/banners-management"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <ContentHeader />
      <Tabs defaultValue="slider" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="slider">Homepage Slider</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="banners">Banners</TabsTrigger>
        </TabsList>
        <TabsContent value="slider">
          <SliderManagement />
        </TabsContent>
        <TabsContent value="pages">
          <PagesManagement />
        </TabsContent>
        <TabsContent value="banners">
          <BannersManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}

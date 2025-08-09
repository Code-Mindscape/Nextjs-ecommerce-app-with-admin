import { DealsHero } from "@/components/deals-hero"
import { FlashDeals } from "@/components/flash-deals"
import { DailyDeals } from "@/components/daily-deals"
import { ClearanceSection } from "@/components/clearance-section"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

export default function DealsPage() {
  return (
    <div>
      <div className="container py-6">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Deals</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <DealsHero />
      
      <div className="container space-y-12 py-12">
        <FlashDeals />
        <DailyDeals />
        <ClearanceSection />
      </div>
    </div>
  )
}

import { OrderHistory } from "@/components/order-history"
import { OrderFilters } from "@/components/order-filters"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

export default function OrdersPage() {
  return (
    <div className="container py-6">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/account">Account</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Orders</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64">
          <OrderFilters />
        </aside>
        <main className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Order History</h1>
            <p className="text-muted-foreground">Track and manage your orders</p>
          </div>
          <OrderHistory />
        </main>
      </div>
    </div>
  )
}

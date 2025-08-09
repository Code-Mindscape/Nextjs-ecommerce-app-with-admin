import { Card, CardContent } from "@/components/ui/card"
import { Users, Package, Truck, Award } from 'lucide-react'

const stats = [
  {
    id: 1,
    icon: Users,
    value: "2M+",
    label: "Happy Customers",
    description: "Worldwide"
  },
  {
    id: 2,
    icon: Package,
    value: "50K+",
    label: "Products",
    description: "In Stock"
  },
  {
    id: 3,
    icon: Truck,
    value: "99.9%",
    label: "On-Time Delivery",
    description: "Success Rate"
  },
  {
    id: 4,
    icon: Award,
    value: "4.8/5",
    label: "Customer Rating",
    description: "Average Score"
  }
]

export function StatsSection() {
  return (
    <section className="py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.id} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

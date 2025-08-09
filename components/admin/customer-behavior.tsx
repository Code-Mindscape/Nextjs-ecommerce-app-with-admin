import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const behaviorData = [
  { action: "Product Views", percentage: 85, count: "45,231" },
  { action: "Add to Cart", percentage: 32, count: "17,089" },
  { action: "Checkout Started", percentage: 18, count: "9,612" },
  { action: "Purchase Completed", percentage: 12, count: "6,408" },
  { action: "Return Visits", percentage: 68, count: "36,287" }
]

export function CustomerBehavior() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Behavior Funnel</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {behaviorData.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{item.action}</span>
                <span className="text-muted-foreground">{item.count}</span>
              </div>
              <Progress value={item.percentage} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {item.percentage}% of total visitors
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

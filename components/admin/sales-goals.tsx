import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const goals = [
  {
    title: "Monthly Revenue",
    current: 124563,
    target: 150000,
    unit: "$"
  },
  {
    title: "Orders",
    current: 1394,
    target: 1500,
    unit: ""
  },
  {
    title: "New Customers",
    current: 287,
    target: 350,
    unit: ""
  },
  {
    title: "Conversion Rate",
    current: 3.8,
    target: 4.5,
    unit: "%"
  }
]

export function SalesGoals() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Goals Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {goals.map((goal, index) => {
            const percentage = (goal.current / goal.target) * 100
            return (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{goal.title}</span>
                  <span className="text-muted-foreground">
                    {goal.unit}{goal.current.toLocaleString()} / {goal.unit}{goal.target.toLocaleString()}
                  </span>
                </div>
                <Progress value={percentage} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {percentage.toFixed(1)}% of target achieved
                </p>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

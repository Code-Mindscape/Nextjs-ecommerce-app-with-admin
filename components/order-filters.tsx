import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from 'lucide-react'

export function OrderFilters() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['All Orders', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
              <div key={status} className="flex items-center space-x-2">
                <Checkbox id={status} defaultChecked={status === 'All Orders'} />
                <Label htmlFor={status} className="text-sm font-normal">
                  {status}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Date Range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['Last 30 days', 'Last 3 months', 'Last 6 months', 'This year', 'Custom range'].map((range) => (
              <div key={range} className="flex items-center space-x-2">
                <Checkbox id={range} defaultChecked={range === 'Last 30 days'} />
                <Label htmlFor={range} className="text-sm font-normal">
                  {range}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Order Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {['Under $50', '$50 - $100', '$100 - $200', '$200 - $500', 'Over $500'].map((value) => (
              <div key={value} className="flex items-center space-x-2">
                <Checkbox id={value} />
                <Label htmlFor={value} className="text-sm font-normal">
                  {value}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Button className="w-full" variant="outline">
        Clear All Filters
      </Button>
    </div>
  )
}

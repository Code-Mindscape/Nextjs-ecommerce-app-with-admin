"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: 'Jan', newProducts: 65, discontinued: 12 },
  { month: 'Feb', newProducts: 59, discontinued: 8 },
  { month: 'Mar', newProducts: 80, discontinued: 15 },
  { month: 'Apr', newProducts: 81, discontinued: 10 },
  { month: 'May', newProducts: 56, discontinued: 7 },
  { month: 'Jun', newProducts: 55, discontinued: 9 },
]

export function ProductTrends() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Lifecycle Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="newProducts" stroke="#8884d8" name="New Products" />
            <Line type="monotone" dataKey="discontinued" stroke="#82ca9d" name="Discontinued" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

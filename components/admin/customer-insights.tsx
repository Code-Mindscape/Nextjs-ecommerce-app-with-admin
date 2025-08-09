"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const customerData = [
  { age: "18-24", customers: 245 },
  { age: "25-34", customers: 456 },
  { age: "35-44", customers: 389 },
  { age: "45-54", customers: 234 },
  { age: "55-64", customers: 156 },
  { age: "65+", customers: 93 },
]

export function CustomerInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Demographics</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={customerData}>
            <XAxis dataKey="age" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="customers" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

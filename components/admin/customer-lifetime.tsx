"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { segment: 'New', value: 89, customers: 3200 },
  { segment: 'Regular', value: 245, customers: 5800 },
  { segment: 'VIP', value: 567, customers: 2600 },
  { segment: 'Premium', value: 890, customers: 1247 },
]

export function CustomerLifetime() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Lifetime Value</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="segment" />
            <YAxis />
            <Tooltip 
              formatter={(value, name) => [
                name === 'value' ? `$${value}` : value,
                name === 'value' ? 'Avg. LTV' : 'Customers'
              ]}
            />
            <Bar dataKey="value" fill="#8884d8" name="value" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

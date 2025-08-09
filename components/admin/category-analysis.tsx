"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { category: 'Electronics', sales: 4000, views: 8000 },
  { category: 'Clothing', sales: 3000, views: 6500 },
  { category: 'Home', sales: 2000, views: 4200 },
  { category: 'Sports', sales: 2780, views: 5100 },
  { category: 'Books', sales: 1890, views: 3200 },
]

export function CategoryAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Category Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#8884d8" name="Sales" />
            <Bar dataKey="views" fill="#82ca9d" name="Views" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

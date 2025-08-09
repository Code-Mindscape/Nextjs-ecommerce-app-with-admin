"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: 'Jan', retention: 68 },
  { month: 'Feb', retention: 72 },
  { month: 'Mar', retention: 69 },
  { month: 'Apr', retention: 75 },
  { month: 'May', retention: 78 },
  { month: 'Jun', retention: 82 },
]

export function CustomerRetention() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Retention Rate</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value}%`, 'Retention Rate']} />
            <Line 
              type="monotone" 
              dataKey="retention" 
              stroke="#8884d8" 
              strokeWidth={2}
              dot={{ fill: '#8884d8' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

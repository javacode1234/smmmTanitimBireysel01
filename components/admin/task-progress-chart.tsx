'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from 'recharts'

const taskData = [
  { name: 'Pzt', completed: 12, pending: 8 },
  { name: 'Sal', completed: 15, pending: 5 },
  { name: 'Çar', completed: 10, pending: 12 },
  { name: 'Per', completed: 18, pending: 3 },
  { name: 'Cum', completed: 14, pending: 7 },
]

export function TaskProgressChart() {
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Haftalık İş Takibi</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={taskData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="completed" stroke="#8884d8" name="Tamamlanan" />
            <Line type="monotone" dataKey="pending" stroke="#82ca9d" name="Bekleyen" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
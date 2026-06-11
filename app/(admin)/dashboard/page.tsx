"use client"

import {
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, Users, Briefcase, Wrench } from "lucide-react"
import { StatCard } from "@/components/dashboard/StatCard"

const chartData = [
  { month: "Jan", visitors: 1200, revenue: 2400 },
  { month: "Feb", visitors: 1900, revenue: 2210 },
  { month: "Mar", visitors: 3200, revenue: 2290 },
  { month: "Apr", visitors: 2780, revenue: 2000 },
  { month: "May", visitors: 1890, revenue: 2181 },
  { month: "Jun", visitors: 2390, revenue: 2500 },
  { month: "Jul", visitors: 3490, revenue: 2100 },
]

const userStats = [
  { name: "Admin", value: 15 },
  { name: "User", value: 85 },
]

export default function DashboardPage() {
  

  const chartColors = {
    chart1: "hsl(var(--color-chart-1))",
    chart2: "hsl(var(--color-chart-2))",
    border: "hsl(var(--color-border))",
    mutedForeground: "hsl(var(--color-muted-foreground))",
    card: "hsl(var(--color-card))",
    foreground: "hsl(var(--color-foreground))",
  }

  const pieColors = ["hsl(var(--color-chart-1))", "hsl(var(--color-chart-2))"]

  return (

      <div className="flex flex-1">

        <main className="flex-1 ">
          <div className="max-w-7xl">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back to your admin panel</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard
                title="Total Visitors"
                value="12,458"
                change={20}
                positive={true}
                icon={<Eye className="h-8 w-8 text-chart-1" />}
              />
              <StatCard
                title="Total Users"
                value="284"
                change={15}
                positive={true}
                icon={<Users className="h-8 w-8 text-chart-2" />}
              />
              <StatCard
                title="Total Projects"
                value="42"
                change={8}
                positive={true}
                icon={<Briefcase className="h-8 w-8 text-chart-3" />}
              />
              <StatCard
                title="Total Skills"
                value="156"
                change={-3}
                positive={false}
                icon={<Wrench className="h-8 w-8 text-chart-4" />}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Line Chart */}
              <Card className="lg:col-span-2 bg-card border-border">
                <CardHeader>
                  <CardTitle>Visitors & Revenue</CardTitle>
                  <CardDescription>Last 7 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} />
                      <XAxis dataKey="month" stroke={chartColors.mutedForeground} />
                      <YAxis stroke={chartColors.mutedForeground} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: chartColors.card,
                          border: `1px solid ${chartColors.border}`,
                          color: chartColors.foreground,
                        }}
                        labelStyle={{ color: chartColors.foreground }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="visitors"
                        stroke={chartColors.chart1}
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line type="monotone" dataKey="revenue" stroke={chartColors.chart2} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Pie Chart */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>User Roles</CardTitle>
                  <CardDescription>Distribution</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={userStats}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry:any) => `${entry.name}: ${entry.value}%`}
                        outerRadius={80}
                        fill={pieColors[0]}
                        dataKey="value"
                      >
                        {userStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={pieColors[index]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: chartColors.card,
                          border: `1px solid ${chartColors.border}`,
                          color: chartColors.foreground,
                        }}
                        labelStyle={{ color: chartColors.foreground }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Users */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Recent Users</CardTitle>
                <CardDescription>Latest registered users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">User {i}</p>
                          <p className="text-sm text-muted-foreground">user{i}@example.com</p>
                        </div>
                      </div>
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">Active</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
  )
}

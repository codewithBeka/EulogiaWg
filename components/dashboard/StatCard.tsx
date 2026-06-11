import type { ReactNode } from "react"

interface StatCardProps {
  title: string
  value: string | number
  change: number
  positive?: boolean
  icon?: ReactNode
}

export function StatCard({ title, value, change, positive = true, icon }: StatCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 flex items-start justify-between">
      <div>
        <p className="text-muted-foreground text-sm mb-2">{title}</p>
        <p className="text-3xl font-bold text-foreground">{value}</p>
        <p className={`text-sm mt-2 ${positive ? "text-green-500" : "text-red-500"}`}>
          {positive ? "↑" : "↓"} {Math.abs(change)}% vs last week
        </p>
      </div>
      {icon && <div className="flex items-center justify-center">{icon}</div>}
    </div>
  )
}

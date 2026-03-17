import { FileText, ShoppingBag, Receipt, TrendingUp } from "lucide-react"
import { StatsCard } from "../components/StatsCard"
import { ActivityTable } from "../components/ActivityTable"
import { QuickActions } from "../components/QuickActions"
import { useDashboardOverview } from "../hooks/useDashboardOverview"

export function DashboardPage() {
  const { data, loading } = useDashboardOverview()

  if (loading) {
    return <div className="p-6 text-sm">Loading dashboard...</div>
  }

  const stats = data?.stats
  const activities = data?.activities ?? []

  const STATS = [
    {
      label: "Total Blog Posts",
      value: stats?.totalBlogPosts ?? 0,
      icon: <FileText size={18} />,
    },
    {
      label: "Total Products",
      value: stats?.totalProducts ?? 0,
      icon: <ShoppingBag size={18} />,
    },
    {
      label: "Total Orders",
      value: stats?.totalOrders ?? 0,
      icon: <Receipt size={18} />,
    },
    {
      label: "Conversion Rate",
      value: `${stats?.conversionRate ?? 0}%`,
      icon: <TrendingUp size={18} />,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight">
          System Overview
        </h1>
        <p className="mt-1 text-sm opacity-70">
          Here's a snapshot of your digital ecosystem's performance.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <StatsCard
            key={s.label}
            label={s.label}
            value={String(s.value)}
            icon={s.icon}
          />
        ))}
      </div>

      {/* Lower section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityTable activities={activities} />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
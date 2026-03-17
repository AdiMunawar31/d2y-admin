// ============================================================
// DASHBOARD TYPES
// ============================================================

export interface DashboardStats {
  totalBlogPosts: number
  totalProducts: number
  totalOrders: number
  conversionRate: number
}

export type ActivityStatus =
  | "published"
  | "processing"
  | "updated"
  | "success"

export interface DashboardActivity {
  id: string
  title: string
  category: string
  date: string
  status: ActivityStatus
}

export interface DashboardOverview {
  stats: DashboardStats
  activities: DashboardActivity[]
}
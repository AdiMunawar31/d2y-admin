// ============================================================
// DASHBOARD HOOK
// ============================================================

import { useEffect, useState } from "react"
import { dashboardService } from "../services/dashboard.service"
import type { DashboardOverview } from "../types/dashboard.types"

export function useDashboardOverview() {
  const [data, setData] = useState<DashboardOverview | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  async function fetchOverview() {
    try {
      setLoading(true)

      const res = await dashboardService.getOverview()

      setData(res)
    } catch (err: any) {
      setError(err.message ?? "Failed to load dashboard")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOverview()
  }, [])

  return {
    data,
    loading,
    error,
    refresh: fetchOverview,
  }
}
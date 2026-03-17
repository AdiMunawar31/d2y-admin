// ============================================================
// DASHBOARD SERVICE
// ============================================================

import { adminApi } from "@/api/axiosClient"
import { ENDPOINTS } from "@/api/endpoints"
import type { DashboardOverview } from "../types/dashboard.types"

export const dashboardService = {
  async getOverview(): Promise<DashboardOverview> {
    return adminApi.get<DashboardOverview>(
      ENDPOINTS.DASHBOARD.OVERVIEW
    )
  },
}
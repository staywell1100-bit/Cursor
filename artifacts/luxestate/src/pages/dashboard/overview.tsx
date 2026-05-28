import { motion } from "framer-motion"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { PropertyShowcase } from "@/components/dashboard/property-showcase"
import { DashboardPageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Dashboard Overview"
        description="Welcome back, James. Here's what's happening today."
        actions={
          <Button className="gap-2 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
        }
      />

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>
        <QuickActions />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <PropertyShowcase />
          </motion.div>
        </div>
        <RecentActivity />
      </div>
    </div>
  )
}

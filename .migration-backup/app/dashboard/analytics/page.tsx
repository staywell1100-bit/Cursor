"use client"

import { motion } from "framer-motion"
import { AnalyticsChart, DashboardPageHeader } from "@/components/dashboard"
import { TrendingUp, TrendingDown, DollarSign, Users, Building2, Target, Download, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const kpis = [
  { label: "Total Revenue", value: "$4.2M", change: "+23%", trend: "up", icon: DollarSign },
  { label: "Leads Converted", value: "156", change: "+18%", trend: "up", icon: Target },
  { label: "New Leads", value: "324", change: "+12%", trend: "up", icon: Users },
  { label: "Properties Sold", value: "28", change: "-5%", trend: "down", icon: Building2 },
]

const topAgents = [
  { name: "James Donovan", deals: 12, revenue: "$1.2M", avatar: "JD" },
  { name: "Sarah Mitchell", deals: 10, revenue: "$980K", avatar: "SM" },
  { name: "Michael Chen", deals: 8, revenue: "$850K", avatar: "MC" },
  { name: "Emily Rodriguez", deals: 7, revenue: "$720K", avatar: "ER" },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Analytics"
        description="Track your performance and insights"
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" />
              Last 30 days
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </>
        }
      />

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {kpis.map((kpi) => (
          <div key={kpi.label} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <kpi.icon className="h-5 w-5 text-primary" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${kpi.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {kpi.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
            <p className="text-sm text-muted-foreground">{kpi.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="xl:col-span-2"
        >
          <AnalyticsChart />
        </motion.div>

        {/* Top Agents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Top Performers</h3>
          <div className="space-y-4">
            {topAgents.map((agent, index) => (
              <div key={agent.name} className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground w-4">{index + 1}</span>
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-sm font-semibold">
                  {agent.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{agent.name}</p>
                  <p className="text-xs text-muted-foreground">{agent.deals} deals closed</p>
                </div>
                <span className="text-sm font-semibold text-primary">{agent.revenue}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Additional Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Lead Sources</h3>
          <div className="space-y-3">
            {[
              { source: "Website", percentage: 45, color: "bg-primary" },
              { source: "Referrals", percentage: 28, color: "bg-accent" },
              { source: "Social Media", percentage: 15, color: "bg-green-500" },
              { source: "Events", percentage: 12, color: "bg-orange-500" },
            ].map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-foreground">{item.source}</span>
                  <span className="text-muted-foreground">{item.percentage}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Property Types</h3>
          <div className="space-y-3">
            {[
              { type: "Penthouses", percentage: 35, color: "bg-primary" },
              { type: "Villas", percentage: 30, color: "bg-accent" },
              { type: "Estates", percentage: 20, color: "bg-green-500" },
              { type: "Mansions", percentage: 15, color: "bg-orange-500" },
            ].map((item) => (
              <div key={item.type}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-foreground">{item.type}</span>
                  <span className="text-muted-foreground">{item.percentage}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

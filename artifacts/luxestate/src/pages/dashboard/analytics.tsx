import { motion } from "framer-motion"
import { DashboardPageHeader } from "@/components/dashboard/page-header"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { Button } from "@/components/ui/button"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { Download } from "lucide-react"

const conversionData = [
  { name: "Jan", rate: 18 },
  { name: "Feb", rate: 22 },
  { name: "Mar", rate: 19 },
  { name: "Apr", rate: 28 },
  { name: "May", rate: 24 },
  { name: "Jun", rate: 31 },
  { name: "Jul", rate: 27 },
  { name: "Aug", rate: 35 },
  { name: "Sep", rate: 29 },
  { name: "Oct", rate: 38 },
  { name: "Nov", rate: 34 },
  { name: "Dec", rate: 42 },
]

const sourceData = [
  { name: "Referral", value: 35, color: "oklch(0.65 0.15 75)" },
  { name: "Website", value: 28, color: "oklch(0.55 0.15 200)" },
  { name: "Social Media", value: 22, color: "oklch(0.60 0.15 270)" },
  { name: "Email", value: 10, color: "oklch(0.65 0.15 145)" },
  { name: "Other", value: 5, color: "oklch(0.60 0.05 0)" },
]

const kpis = [
  { label: "Avg. Deal Size", value: "$4.2M", change: "+18%", positive: true },
  { label: "Conversion Rate", value: "24.8%", change: "+6.2pp", positive: true },
  { label: "Time to Close", value: "42 days", change: "-8 days", positive: true },
  { label: "Lead Response", value: "2.3 hrs", change: "+0.4 hrs", positive: false },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Analytics & Insights"
        description="Deep dive into your performance metrics and market trends."
        actions={
          <Button variant="outline" className="gap-2 border-border/50">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="glass-card p-5"
          >
            <p className="text-sm text-muted-foreground">{kpi.label}</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{kpi.value}</p>
            <p
              className={`mt-1 text-sm font-medium ${kpi.positive ? "text-emerald-500" : "text-red-500"}`}
            >
              {kpi.change} vs last year
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnalyticsChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-foreground">Lead Sources</h3>
            <p className="text-sm text-muted-foreground">Where your leads are coming from</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip
                  formatter={(value) => [`${value}%`, "Share"]}
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    backdropFilter: "blur(12px)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">Conversion Rate Trend</h3>
          <p className="text-sm text-muted-foreground">Monthly lead-to-deal conversion percentage</p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={conversionData}>
              <defs>
                <linearGradient id="convGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.15 75)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.15 75)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                className="text-xs fill-muted-foreground"
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                className="text-xs fill-muted-foreground"
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                formatter={(v) => [`${v}%`, "Conversion Rate"]}
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "0.75rem",
                  backdropFilter: "blur(12px)",
                }}
              />
              <Area
                type="monotone"
                dataKey="rate"
                stroke="oklch(0.65 0.15 75)"
                strokeWidth={2}
                fill="url(#convGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  )
}

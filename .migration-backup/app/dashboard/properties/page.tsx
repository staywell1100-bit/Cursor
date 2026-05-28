"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { DashboardPageHeader, PropertyShowcase } from "@/components/dashboard"
import { Plus, Filter, Grid, List, MapPin, TrendingUp, Eye, MessageSquare, CircleDollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { primaryActionButtonClass, surfaceInputClass, surfaceSelectClass } from "@/lib/ui-classes"

const stats = [
  { label: "Total Properties", value: "124", change: "+12 this month" },
  { label: "Active Listings", value: "89", change: "15 pending" },
  { label: "Avg. Price", value: "$2.4M", change: "+8% vs last month" },
  { label: "Total Value", value: "$298M", change: "Portfolio value" },
]

export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [propertyType, setPropertyType] = useState("All Types")
  const [priceRange, setPriceRange] = useState("Price: Any")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const analyticsWidgets = useMemo(
    () => [
      { title: "Avg. Listing Views", value: "392", delta: "+11.2%", icon: Eye, tone: "text-blue-500" },
      { title: "Inquiry Conversion", value: "18.4%", delta: "+3.1%", icon: MessageSquare, tone: "text-emerald-500" },
      { title: "Premium Demand Index", value: "87/100", delta: "+6.7%", icon: TrendingUp, tone: "text-violet-500" },
      { title: "Projected Deal Value", value: "$42.8M", delta: "+9.4%", icon: CircleDollarSign, tone: "text-primary" },
    ],
    [],
  )

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Properties"
        description="Manage your luxury property portfolio"
        actions={
          <Button size="sm" className={primaryActionButtonClass}>
            <Plus className="h-4 w-4" />
            Add Property
          </Button>
        }
      />

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-4">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
            <p className="text-xs text-primary mt-1">{stat.change}</p>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        {analyticsWidgets.map((widget) => (
          <div key={widget.title} className="glass-card p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{widget.title}</p>
              <widget.icon className={`h-4 w-4 ${widget.tone}`} />
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">{widget.value}</p>
            <p className="mt-1 text-xs text-emerald-500">{widget.delta} vs last month</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-4"
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by location, address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-10 ${surfaceInputClass}`}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <select
              className={surfaceSelectClass}
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option>All Types</option>
              <option>Penthouse</option>
              <option>Villa</option>
              <option>Estate</option>
              <option>Mansion</option>
            </select>
            <select
              className={surfaceSelectClass}
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
            >
              <option>Price: Any</option>
              <option>$1M - $5M</option>
              <option>$5M - $10M</option>
              <option>$10M+</option>
            </select>
            <div className="hidden sm:flex border border-border/50 rounded-md">
              <Button
                variant="ghost"
                size="icon"
                className={`h-9 w-9 rounded-r-none ${viewMode === "grid" ? "bg-secondary/60" : ""}`}
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`h-9 w-9 rounded-l-none border-l border-border/50 ${viewMode === "list" ? "bg-secondary/60" : ""}`}
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Property Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <PropertyShowcase
          searchQuery={searchQuery}
          propertyType={propertyType}
          priceRange={priceRange}
          viewMode={viewMode}
        />
      </motion.div>
    </div>
  )
}

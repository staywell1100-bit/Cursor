"use client"

import { motion } from "framer-motion"
import { 
  UserPlus, 
  Calendar, 
  FileText, 
  Send, 
  Building2,
  Calculator
} from "lucide-react"
import { cn } from "@/lib/utils"

const actions = [
  {
    name: "Add Lead",
    description: "Create new prospect",
    icon: UserPlus,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    hoverBg: "hover:bg-blue-500/20",
  },
  {
    name: "Schedule",
    description: "Book a viewing",
    icon: Calendar,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    hoverBg: "hover:bg-emerald-500/20",
  },
  {
    name: "New Listing",
    description: "Add property",
    icon: Building2,
    color: "text-primary",
    bgColor: "bg-primary/10",
    hoverBg: "hover:bg-primary/20",
  },
  {
    name: "Send Proposal",
    description: "Create offer",
    icon: FileText,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    hoverBg: "hover:bg-purple-500/20",
  },
  {
    name: "Calculator",
    description: "Mortgage calc",
    icon: Calculator,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    hoverBg: "hover:bg-orange-500/20",
  },
  {
    name: "Broadcast",
    description: "Send to all",
    icon: Send,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    hoverBg: "hover:bg-green-500/20",
  },
]

export function QuickActions() {
  return (
    <div className="glass-card p-6 h-full">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <p className="text-sm text-muted-foreground">Shortcuts for common tasks</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => (
          <motion.button
            key={action.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-border/50 transition-all",
              action.hoverBg
            )}
          >
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl",
                action.bgColor
              )}
            >
              <action.icon className={cn("h-5 w-5", action.color)} />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">{action.name}</p>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

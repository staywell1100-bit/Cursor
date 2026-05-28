import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { WhatsAppWidget } from "@/components/dashboard/whatsapp-widget"
import { ReactNode } from "react"
import { motion } from "framer-motion"

type DashboardLayoutProps = {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <motion.main
        className="flex-1 overflow-y-auto"
        animate={{ marginLeft: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="min-h-full p-6 lg:p-8">
          {children}
        </div>
      </motion.main>
      <WhatsAppWidget />
    </div>
  )
}

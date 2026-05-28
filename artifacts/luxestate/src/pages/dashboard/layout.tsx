import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { WhatsAppWidget } from "@/components/dashboard/whatsapp-widget"
import { NotificationsPanel, type Notification } from "@/components/dashboard/notifications-panel"
import { ReactNode } from "react"
import { motion } from "framer-motion"

const SEED_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: "lead",
    title: "Hot lead detected — Sarah Mitchell",
    description: "AI urgency score jumped to 94. Immediate follow-up recommended before 6 PM.",
    time: "2 minutes ago",
    read: false,
    group: "today",
    avatar: "SM",
  },
  {
    id: 2,
    type: "message",
    title: "3 unread messages",
    description: "Emily Rodriguez, Michael Chen, and David Park sent new WhatsApp messages.",
    time: "14 minutes ago",
    read: false,
    group: "today",
  },
  {
    id: 3,
    type: "reminder",
    title: "Reminder: Follow up with Michael Chen",
    description: "Proposal sent 48 hours ago with no reply. Send updated Beverly Hills comps.",
    time: "1 hour ago",
    read: false,
    group: "today",
  },
  {
    id: 4,
    type: "deal",
    title: "Deal updated — Manhattan Penthouse",
    description: "Sarah Mitchell's deal moved to Due Diligence stage. HOA docs still pending.",
    time: "2 hours ago",
    read: false,
    group: "today",
  },
  {
    id: 5,
    type: "reminder",
    title: "Viewing scheduled for tomorrow",
    description: "Beverly Hills Estate tour with Michael Chen at 2:00 PM. Prepare investment ROI materials.",
    time: "3 hours ago",
    read: false,
    group: "today",
  },
  {
    id: 6,
    type: "team",
    title: "Emily Rodriguez closed her first deal",
    description: "Congratulations! Emily closed a $3.1M deal. Total Q2 revenue now $57.4M.",
    time: "5 hours ago",
    read: true,
    group: "today",
  },
  {
    id: 7,
    type: "lead",
    title: "New lead assigned — Lisa Thornton",
    description: "Referred by Amanda Foster. Interested in Beverly Hills properties, budget $4–6M.",
    time: "Yesterday, 4:30 PM",
    read: true,
    group: "earlier",
  },
  {
    id: 8,
    type: "deal",
    title: "Deal closed — Malibu Beach House",
    description: "Amanda Foster's $16M deal successfully closed. Commission of $480K earned.",
    time: "Yesterday, 2:15 PM",
    read: true,
    group: "earlier",
  },
  {
    id: 9,
    type: "property",
    title: "New property listed — Dubai Marina Villa",
    description: "A $6.2M Dubai Marina Villa has been added to your portfolio by Sarah Mitchell.",
    time: "May 26, 10:00 AM",
    read: true,
    group: "earlier",
  },
  {
    id: 10,
    type: "system",
    title: "Weekly performance report ready",
    description: "Your Q2 week 8 report is ready. Pipeline health: 78/100. Revenue on track.",
    time: "May 25, 9:00 AM",
    read: true,
    group: "earlier",
  },
]

type DashboardLayoutProps = {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>(SEED_NOTIFICATIONS)

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const handleDismiss = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const sidebarWidth = collapsed ? 72 : 240

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        notifOpen={notifOpen}
        onToggleNotif={() => setNotifOpen((v) => !v)}
        unreadCount={unreadCount}
      />
      <NotificationsPanel
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={notifications}
        onMarkRead={handleMarkRead}
        onMarkAllRead={handleMarkAllRead}
        onDismiss={handleDismiss}
        sidebarWidth={sidebarWidth}
      />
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

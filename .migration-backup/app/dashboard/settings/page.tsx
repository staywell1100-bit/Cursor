"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { User, Bell, Lock, Palette, Globe, CreditCard, Users, Building2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { primaryActionButtonClass, surfaceInputClass } from "@/lib/ui-classes"

const settingsSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "language", label: "Language", icon: Globe },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "team", label: "Team", icon: Users },
  { id: "integrations", label: "Integrations", icon: Building2 },
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4"
        >
          <nav className="space-y-1">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  activeSection === section.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <section.icon className="h-4 w-4" />
                {section.label}
                <ChevronRight className={cn(
                  "h-4 w-4 ml-auto transition-transform",
                  activeSection === section.id && "rotate-90"
                )} />
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 glass-card p-6"
        >
          {activeSection === "profile" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Profile Information</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    JD
                  </div>
                  <div>
                    <Button variant="outline" size="sm">Change Photo</Button>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG or GIF. Max 2MB</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input defaultValue="James" className={surfaceInputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input defaultValue="Donovan" className={surfaceInputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input defaultValue="james@luxestate.com" className={surfaceInputClass} />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input defaultValue="+1 (555) 123-4567" className={surfaceInputClass} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Bio</Label>
                    <textarea
                      className="w-full h-24 px-3 py-2 rounded-md bg-secondary/30 border border-border/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                      defaultValue="Senior Real Estate Agent specializing in luxury properties across Manhattan and the Hamptons."
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button className={primaryActionButtonClass}>
                  Save Changes
                </Button>
              </div>
            </div>
          )}

          {activeSection === "notifications" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { title: "New Lead Alerts", description: "Get notified when a new lead is assigned to you" },
                  { title: "Message Notifications", description: "Receive alerts for new messages" },
                  { title: "Deal Updates", description: "Get notified about deal status changes" },
                  { title: "Weekly Reports", description: "Receive weekly performance summaries" },
                  { title: "Marketing Emails", description: "Receive tips and product updates" },
                ].map((item) => (
                  <div key={item.title} className="flex items-center justify-between p-4 rounded-xl bg-secondary/30">
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "security" && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Security Settings</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-secondary/30">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-medium text-foreground">Change Password</p>
                      <p className="text-sm text-muted-foreground">Update your password regularly</p>
                    </div>
                    <Button variant="outline" size="sm">Update</Button>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-secondary/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Switch />
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-secondary/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Login History</p>
                      <p className="text-sm text-muted-foreground">View your recent login activity</p>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection !== "profile" && activeSection !== "notifications" && activeSection !== "security" && (
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              <p>Settings for {settingsSections.find(s => s.id === activeSection)?.label} coming soon...</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { DashboardPageHeader, LeadsTable } from "@/components/dashboard"
import { Plus, Download, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { primaryActionButtonClass } from "@/lib/ui-classes"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { agents, initialLeads, propertyOptions } from "@/components/dashboard/leads-data"
import { Lead, LeadPriority } from "@/components/dashboard/leads-types"

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false)
  const [propertySearch, setPropertySearch] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsappNumber: "",
    notes: "",
    interestedProperties: [] as string[],
    source: "Website" as Lead["source"],
    priority: "warm" as LeadPriority,
    assignedTo: agents[0],
  })

  const filteredPropertyOptions = propertyOptions.filter(
    (property) =>
      property.toLowerCase().includes(propertySearch.toLowerCase()) &&
      !formData.interestedProperties.includes(property),
  )

  const addProperty = (property: string) => {
    if (formData.interestedProperties.includes(property)) return
    setFormData((current) => ({
      ...current,
      interestedProperties: [...current.interestedProperties, property],
    }))
    setPropertySearch("")
  }

  const removeProperty = (property: string) => {
    setFormData((current) => ({
      ...current,
      interestedProperties: current.interestedProperties.filter((item) => item !== property),
    }))
  }

  const createLead = () => {
    if (!formData.name.trim() || !formData.phone.trim() || !formData.whatsappNumber.trim()) return

    const primaryProperty = formData.interestedProperties[0] ?? "Property not selected"
    const initials = formData.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("")

    const newLead: Lead = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim() || "no-email@lead.local",
      phone: formData.phone.trim(),
      whatsappNumber: formData.whatsappNumber.trim(),
      interestedProperties: formData.interestedProperties.length ? formData.interestedProperties : [primaryProperty],
      property: primaryProperty,
      budget: "TBD",
      status: "new",
      priority: formData.priority,
      source: formData.source,
      assignedTo: formData.assignedTo,
      lastContact: "Just now",
      avatar: initials || "NL",
      notes: formData.notes.trim() ? [formData.notes.trim()] : ["Lead created from Add Lead flow"],
      timeline: [
        { id: `new-${Date.now()}-1`, title: "Lead created via dashboard", time: "Just now" },
        { id: `new-${Date.now()}-2`, title: `Assigned to ${formData.assignedTo}`, time: "Just now" },
      ],
    }

    setLeads((current) => [newLead, ...current])
    setIsAddLeadOpen(false)
    setFormData({
      name: "",
      email: "",
      phone: "",
      whatsappNumber: "",
      notes: "",
      interestedProperties: [],
      source: "Website",
      priority: "warm",
      assignedTo: agents[0],
    })
    setPropertySearch("")
  }

  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Leads"
        description="Manage and track all your leads in one place"
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-2">
              <Upload className="h-4 w-4" />
              Import
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Dialog open={isAddLeadOpen} onOpenChange={setIsAddLeadOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className={primaryActionButtonClass}>
                  <Plus className="h-4 w-4" />
                  Add Lead
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-background sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Lead</DialogTitle>
                  <DialogDescription>
                    Capture lead details including phone, WhatsApp, notes and interested properties.
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-2 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="lead-name">Name</Label>
                    <Input
                      id="lead-name"
                      value={formData.name}
                      onChange={(e) => setFormData((c) => ({ ...c, name: e.target.value }))}
                      placeholder="Lead full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-email">Email</Label>
                    <Input
                      id="lead-email"
                      value={formData.email}
                      onChange={(e) => setFormData((c) => ({ ...c, email: e.target.value }))}
                      placeholder="name@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-phone">Phone Number</Label>
                    <Input
                      id="lead-phone"
                      value={formData.phone}
                      onChange={(e) => setFormData((c) => ({ ...c, phone: e.target.value }))}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-whatsapp">WhatsApp Number</Label>
                    <Input
                      id="lead-whatsapp"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData((c) => ({ ...c, whatsappNumber: e.target.value }))}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-source">Source</Label>
                    <select
                      id="lead-source"
                      className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
                      value={formData.source}
                      onChange={(e) => setFormData((c) => ({ ...c, source: e.target.value as Lead["source"] }))}
                    >
                      <option value="Website">Website</option>
                      <option value="Referral">Referral</option>
                      <option value="Social Media">Social Media</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-priority">Priority</Label>
                    <select
                      id="lead-priority"
                      className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
                      value={formData.priority}
                      onChange={(e) => setFormData((c) => ({ ...c, priority: e.target.value as LeadPriority }))}
                    >
                      <option value="hot">Hot</option>
                      <option value="warm">Warm</option>
                      <option value="cold">Cold</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="lead-assignee">Assign To</Label>
                    <select
                      id="lead-assignee"
                      className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm"
                      value={formData.assignedTo}
                      onChange={(e) => setFormData((c) => ({ ...c, assignedTo: e.target.value }))}
                    >
                      {agents.map((agent) => (
                        <option key={agent} value={agent}>
                          {agent}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Interested Properties</Label>
                    <div className="space-y-2 rounded-md border border-border p-3">
                      <Input
                        value={propertySearch}
                        onChange={(e) => setPropertySearch(e.target.value)}
                        placeholder="Search properties..."
                      />
                      <div className="max-h-32 space-y-1 overflow-y-auto">
                        {filteredPropertyOptions.slice(0, 8).map((property) => (
                          <button
                            key={property}
                            type="button"
                            className="w-full rounded-md px-2 py-1 text-left text-sm hover:bg-secondary"
                            onClick={() => addProperty(property)}
                          >
                            {property}
                          </button>
                        ))}
                        {filteredPropertyOptions.length === 0 && (
                          <p className="px-2 py-1 text-xs text-muted-foreground">No matching properties</p>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.interestedProperties.map((property) => (
                          <button
                            key={property}
                            type="button"
                            className="rounded-full border border-border bg-secondary px-3 py-1 text-xs"
                            onClick={() => removeProperty(property)}
                          >
                            {property} x
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="lead-notes">Notes</Label>
                    <textarea
                      id="lead-notes"
                      className="min-h-24 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                      value={formData.notes}
                      onChange={(e) => setFormData((c) => ({ ...c, notes: e.target.value }))}
                      placeholder="Add lead notes..."
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddLeadOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={createLead}>Create Lead</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      {/* Leads Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <LeadsTable leads={leads} setLeads={setLeads} />
      </motion.div>
    </div>
  )
}

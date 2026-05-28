export type LeadStatus = "new" | "qualified" | "proposal" | "negotiation" | "won" | "lost"
export type LeadPriority = "hot" | "warm" | "cold"

export type Lead = {
  id: number
  name: string
  email: string
  phone: string
  whatsappNumber: string
  interestedProperties: string[]
  property: string
  budget: string
  status: LeadStatus
  priority: LeadPriority
  source: "Website" | "Referral" | "Social Media"
  assignedTo: string
  lastContact: string
  avatar: string
  notes: string[]
  timeline: Array<{ id: string; title: string; time: string }>
}


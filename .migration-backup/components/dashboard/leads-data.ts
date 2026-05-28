import { Lead, LeadPriority, LeadStatus } from "./leads-types"

export const pipelineOrder: LeadStatus[] = ["new", "qualified", "proposal", "negotiation", "won", "lost"]

export const statusConfig: Record<LeadStatus, { label: string; className: string }> = {
  new: { label: "New", className: "bg-sky-500/10 text-sky-500 border-sky-500/20" },
  qualified: { label: "Qualified", className: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20" },
  proposal: { label: "Proposal", className: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
  negotiation: { label: "Negotiation", className: "bg-amber-500/10 text-amber-500 border-amber-500/20" },
  won: { label: "Won", className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
  lost: { label: "Lost", className: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20" },
}

export const priorityConfig: Record<LeadPriority, { label: string; className: string }> = {
  hot: { label: "Hot", className: "bg-red-500/10 text-red-500 border-red-500/20" },
  warm: { label: "Warm", className: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
  cold: { label: "Cold", className: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
}

export const agents = ["James Donovan", "Sarah Mitchell", "Michael Chen", "Emily Rodriguez"]

export const propertyOptions = [
  "Manhattan Penthouse",
  "Beverly Hills Estate",
  "Miami Beach Condo",
  "Malibu Beach House",
  "San Francisco Loft",
  "Dubai Marina Villa",
]

export const initialLeads: Lead[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    email: "sarah.m@email.com",
    phone: "+1 (555) 123-4567",
    whatsappNumber: "+1 (555) 123-4567",
    interestedProperties: ["Manhattan Penthouse"],
    property: "Manhattan Penthouse",
    budget: "$5.2M",
    status: "negotiation",
    priority: "hot",
    source: "Referral",
    assignedTo: "James Donovan",
    lastContact: "2 hours ago",
    avatar: "SM",
    notes: ["Requested private evening showing", "Needs legal review for HOA terms"],
    timeline: [
      { id: "1-a", title: "WhatsApp follow-up sent", time: "2h ago" },
      { id: "1-b", title: "Offer document shared", time: "Yesterday" },
      { id: "1-c", title: "Lead qualified by agent", time: "2 days ago" },
    ],
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@email.com",
    phone: "+1 (555) 234-5678",
    whatsappNumber: "+1 (555) 234-5678",
    interestedProperties: ["Beverly Hills Estate", "Malibu Beach House"],
    property: "Beverly Hills Estate",
    budget: "$8.7M",
    status: "proposal",
    priority: "warm",
    source: "Website",
    assignedTo: "Sarah Mitchell",
    lastContact: "1 day ago",
    avatar: "MC",
    notes: ["Comparing with two Malibu properties"],
    timeline: [
      { id: "2-a", title: "Pricing proposal submitted", time: "1d ago" },
      { id: "2-b", title: "Discovery call completed", time: "3 days ago" },
    ],
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "+1 (555) 345-6789",
    whatsappNumber: "+1 (555) 345-6789",
    interestedProperties: ["Miami Beach Condo"],
    property: "Miami Beach Condo",
    budget: "$3.1M",
    status: "qualified",
    priority: "hot",
    source: "Social Media",
    assignedTo: "Michael Chen",
    lastContact: "5 hours ago",
    avatar: "ER",
    notes: ["Interested in fast closing window"],
    timeline: [
      { id: "3-a", title: "Qualification form completed", time: "5h ago" },
      { id: "3-b", title: "Lead created from Instagram ad", time: "1 day ago" },
    ],
  },
]


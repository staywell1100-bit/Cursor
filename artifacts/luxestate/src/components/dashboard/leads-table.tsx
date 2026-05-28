import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MoreHorizontal,
  Phone,
  Mail,
  MessageCircle,
  Filter,
  Search,
  UserPlus,
  NotebookText,
  Sparkles,
  Clock3,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { surfaceInputClass, surfaceSelectClass } from "@/lib/ui-classes"
import { agents, pipelineOrder, priorityConfig, statusConfig } from "@/components/dashboard/leads-data"
import { Lead, LeadStatus } from "@/components/dashboard/leads-types"

type LeadsTableProps = {
  leads: Lead[]
  setLeads: Dispatch<SetStateAction<Lead[]>>
}

export function LeadsTable({ leads, setLeads }: LeadsTableProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [pipelineFilter, setPipelineFilter] = useState<LeadStatus | "all">("all")
  const [sourceFilter, setSourceFilter] = useState<Lead["source"] | "all">("all")
  const [selectedLead, setSelectedLead] = useState<number | null>(null)
  const [newNote, setNewNote] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 850)
    return () => clearTimeout(timer)
  }, [])

  const pipelineCounts = useMemo(() => {
    return pipelineOrder.reduce<Record<LeadStatus, number>>(
      (acc, status) => {
        acc[status] = leads.filter((lead) => lead.status === status).length
        return acc
      },
      { new: 0, qualified: 0, proposal: 0, negotiation: 0, won: 0, lost: 0 }
    )
  }, [leads])

  const filteredLeads = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return leads.filter((lead) => {
      const matchesQuery =
        query.length === 0 ||
        lead.name.toLowerCase().includes(query) ||
        lead.property.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.assignedTo.toLowerCase().includes(query)
      const matchesPipeline = pipelineFilter === "all" || lead.status === pipelineFilter
      const matchesSource = sourceFilter === "all" || lead.source === sourceFilter
      return matchesQuery && matchesPipeline && matchesSource
    })
  }, [leads, pipelineFilter, searchQuery, sourceFilter])

  const activeLead = selectedLead ? leads.find((lead) => lead.id === selectedLead) ?? null : null

  const updateLeadStatus = (id: number, status: LeadStatus) => {
    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status } : lead))
    )
  }

  const updateLeadAssignee = (id: number, assignee: string) => {
    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, assignedTo: assignee } : lead))
    )
  }

  const addLeadNote = () => {
    if (!activeLead || !newNote.trim()) return
    setLeads((current) =>
      current.map((lead) =>
        lead.id === activeLead.id
          ? { ...lead, notes: [newNote.trim(), ...lead.notes].slice(0, 6) }
          : lead
      )
    )
    setNewNote("")
  }

  const openWhatsApp = (lead: Lead) => {
    const message = encodeURIComponent(
      `Hi ${lead.name}, just checking in regarding ${lead.property}.`
    )
    const phoneNumber = lead.whatsappNumber.replace(/\D/g, "")
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="glass-card p-6">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Lead Pipeline</h3>
          <p className="text-sm text-muted-foreground">
            Search, prioritize, assign and convert high-value prospects
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search name, property, assignee..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 sm:w-72 ${surfaceInputClass}`}
            />
          </div>
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as Lead["source"] | "all")}
            className={cn("w-full sm:w-44", surfaceSelectClass)}
          >
            <option value="all">All Sources</option>
            <option value="Website">Website</option>
            <option value="Referral">Referral</option>
            <option value="Social Media">Social Media</option>
          </select>
          <Button variant="outline" size="icon" className="border-border/50">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={pipelineFilter === "all" ? "default" : "outline"}
          onClick={() => setPipelineFilter("all")}
          className={pipelineFilter === "all" ? "bg-primary hover:bg-primary/90" : "border-border/50"}
        >
          All ({leads.length})
        </Button>
        {pipelineOrder.map((status) => (
          <Button
            key={status}
            size="sm"
            variant={pipelineFilter === status ? "default" : "outline"}
            onClick={() => setPipelineFilter(status)}
            className={
              pipelineFilter === status ? "bg-primary hover:bg-primary/90" : "border-border/50"
            }
          >
            {statusConfig[status].label} ({pipelineCounts[status]})
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-12 items-center gap-3 rounded-xl border border-border/40 p-3"
            >
              <Skeleton className="col-span-5 h-12" />
              <Skeleton className="col-span-3 h-8 hidden md:block" />
              <Skeleton className="col-span-2 h-8 hidden lg:block" />
              <Skeleton className="col-span-2 h-8" />
            </div>
          ))}
        </div>
      ) : filteredLeads.length === 0 ? (
        <div className="glass border-border/50 py-10 rounded-xl flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
            <Sparkles className="h-5 w-5 text-muted-foreground" />
          </div>
          <p className="text-lg font-semibold text-foreground">No leads match these filters</p>
          <p className="text-sm text-muted-foreground">
            Try widening your search or switching pipeline stages to surface more prospects.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("")
              setPipelineFilter("all")
              setSourceFilter("all")
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto -mx-6 px-6 lg:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Lead
                  </th>
                  <th className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Property
                  </th>
                  <th className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Budget
                  </th>
                  <th className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Pipeline
                  </th>
                  <th className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Assigned
                  </th>
                  <th className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Actions
                  </th>
                  <th className="px-2 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <span className="sr-only">More</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                <AnimatePresence>
                  {filteredLeads.map((lead, index) => (
                    <motion.tr
                      key={lead.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2, delay: index * 0.04 }}
                      className={cn(
                        "group cursor-pointer transition-colors hover:bg-secondary/30",
                        selectedLead === lead.id && "bg-secondary/50"
                      )}
                      onClick={() =>
                        setSelectedLead(selectedLead === lead.id ? null : lead.id)
                      }
                    >
                      <td className="px-2 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-accent/80 text-sm font-semibold text-primary-foreground">
                            {lead.avatar}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">{lead.name}</p>
                            <p className="truncate text-sm text-muted-foreground">{lead.email}</p>
                            <p className="truncate text-xs text-muted-foreground">
                              Phone: {lead.phone}
                            </p>
                            <div className="mt-1">
                              <Badge
                                variant="outline"
                                className={priorityConfig[lead.priority].className}
                              >
                                {priorityConfig[lead.priority].label}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-4">
                        <p className="text-sm text-foreground">{lead.property}</p>
                        <p className="text-xs text-muted-foreground">{lead.lastContact}</p>
                      </td>
                      <td className="px-2 py-4">
                        <span className="font-semibold text-foreground">{lead.budget}</span>
                      </td>
                      <td className="px-2 py-4">
                        <select
                          value={lead.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            updateLeadStatus(lead.id, e.target.value as LeadStatus)
                          }
                          className={cn("h-8 w-36 text-xs", surfaceSelectClass)}
                        >
                          {pipelineOrder.map((status) => (
                            <option key={status} value={status}>
                              {statusConfig[status].label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 py-4">
                        <select
                          value={lead.assignedTo}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => updateLeadAssignee(lead.id, e.target.value)}
                          className={cn("h-8 w-40 text-xs", surfaceSelectClass)}
                        >
                          {agents.map((agent) => (
                            <option key={agent} value={agent}>
                              {agent}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 py-4">
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-green-500 opacity-0 transition-opacity group-hover:opacity-100"
                            onClick={(e) => {
                              e.stopPropagation()
                              openWhatsApp(lead)
                            }}
                          >
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                      <td className="px-2 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="glass">
                            <DropdownMenuItem>View profile</DropdownMenuItem>
                            <DropdownMenuItem>Add meeting task</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openWhatsApp(lead)}>
                              Send WhatsApp
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Archive lead
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          <div className="space-y-3 lg:hidden">
            <AnimatePresence>
              {filteredLeads.map((lead, index) => (
                <motion.div
                  key={lead.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                  className={cn(
                    "rounded-xl border border-border/40 bg-secondary/20 p-4",
                    selectedLead === lead.id && "border-primary/40"
                  )}
                >
                  <button
                    className="w-full text-left"
                    onClick={() =>
                      setSelectedLead(selectedLead === lead.id ? null : lead.id)
                    }
                  >
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">{lead.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{lead.email}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={statusConfig[lead.status].className}
                      >
                        {statusConfig[lead.status].label}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground">{lead.property}</p>
                    <p className="text-xs text-muted-foreground">
                      {lead.budget} • {lead.assignedTo}
                    </p>
                  </button>

                  <div className="mt-3 flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => openWhatsApp(lead)}
                    >
                      <MessageCircle className="mr-2 h-4 w-4 text-green-500" />
                      WhatsApp
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Phone className="mr-2 h-4 w-4" />
                      Call
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      <AnimatePresence>
        {activeLead && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="mt-6 grid gap-4 border-t border-border/50 pt-5 xl:grid-cols-2"
          >
            <div className="rounded-xl border border-border/40 bg-secondary/20 p-4">
              <div className="mb-3 flex items-center gap-2">
                <NotebookText className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-foreground">Lead notes</h4>
              </div>
              <div className="mb-4 rounded-md border border-border/40 bg-background/60 p-3 text-sm">
                <p className="text-muted-foreground">Phone</p>
                <p className="font-medium text-foreground">{activeLead.phone}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-muted-foreground">WhatsApp</p>
                    <p className="font-medium text-foreground">{activeLead.whatsappNumber}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={() => openWhatsApp(activeLead)}
                  >
                    <MessageCircle className="h-4 w-4 text-green-500" />
                    Chat
                  </Button>
                </div>
              </div>
              <div className="mb-3 flex gap-2">
                <Input
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add contextual note for this lead..."
                  className={surfaceInputClass}
                />
                <Button onClick={addLeadNote}>Add</Button>
              </div>
              <div className="space-y-2">
                {activeLead.notes.map((note, idx) => (
                  <div
                    key={`${activeLead.id}-note-${idx}`}
                    className="rounded-md border border-border/40 bg-background/60 p-3 text-sm text-foreground"
                  >
                    {note}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/40 bg-secondary/20 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-primary" />
                <h4 className="font-semibold text-foreground">Activity timeline</h4>
              </div>
              <div className="space-y-3">
                <div className="rounded-md border border-border/40 bg-background/60 p-3">
                  <p className="mb-1 text-xs text-muted-foreground">Interested properties</p>
                  <p className="text-sm text-foreground">
                    {activeLead.interestedProperties.join(", ")}
                  </p>
                </div>
                {activeLead.timeline.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <span className="mt-1 rounded-full bg-primary/15 p-1 text-primary">
                      <CheckCircle2 className="h-3 w-3" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-border/40 pt-4">
                <Button variant="outline" size="sm" className="gap-2">
                  <UserPlus className="h-4 w-4" />
                  Reassign
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => openWhatsApp(activeLead)}
                >
                  <MessageCircle className="h-4 w-4 text-green-500" />
                  WhatsApp quick action
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-4">
        <p className="text-sm text-muted-foreground">
          Showing {filteredLeads.length} of {leads.length} leads
        </p>
        <div className="hidden items-center gap-2 sm:flex">
          <Button variant="outline" size="sm" className="border-border/50">
            Previous
          </Button>
          <Button variant="outline" size="sm" className="border-border/50">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}

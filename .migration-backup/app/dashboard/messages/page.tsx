"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Send, Phone, Video, MoreVertical, Paperclip, Smile, Check, CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { primaryActionButtonClass, surfaceInputClass } from "@/lib/ui-classes"

const conversations = [
  { id: 1, name: "Sarah Mitchell", avatar: "SM", lastMessage: "I'm very interested in the Manhattan penthouse", time: "2 min", unread: 2, online: true },
  { id: 2, name: "James Chen", avatar: "JC", lastMessage: "Can we schedule a viewing for Saturday?", time: "15 min", unread: 0, online: true },
  { id: 3, name: "Emily Rodriguez", avatar: "ER", lastMessage: "The offer has been accepted!", time: "1 hr", unread: 0, online: false },
  { id: 4, name: "Michael Brown", avatar: "MB", lastMessage: "Thank you for the property details", time: "3 hr", unread: 0, online: false },
  { id: 5, name: "Victoria Adams", avatar: "VA", lastMessage: "Looking for properties in Beverly Hills", time: "1 day", unread: 1, online: true },
]

const messages = [
  { id: 1, sender: "them", text: "Hi! I saw the listing for the Manhattan penthouse. It looks absolutely stunning!", time: "10:30 AM" },
  { id: 2, sender: "me", text: "Hello Sarah! Yes, it's one of our premier listings. 4,500 sq ft with panoramic views of Central Park.", time: "10:32 AM", status: "read" },
  { id: 3, sender: "them", text: "That sounds perfect. What's the asking price?", time: "10:33 AM" },
  { id: 4, sender: "me", text: "The property is listed at $8.5M. It includes a private terrace, chef's kitchen, and access to building amenities.", time: "10:35 AM", status: "read" },
  { id: 5, sender: "them", text: "I'm very interested. Can we schedule a private viewing?", time: "10:38 AM" },
]

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(conversations[0])
  const [message, setMessage] = useState("")
  const [showChat, setShowChat] = useState(false)

  return (
    <div className="h-[calc(100vh-8rem)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card h-full overflow-hidden"
      >
        <div className="flex h-full">
          {/* Conversations List */}
          <div className={cn(
            "w-full md:w-80 border-r border-border/50 flex flex-col",
            showChat && "hidden md:flex"
          )}>
            {/* Header */}
            <div className="p-4 border-b border-border/50">
              <h2 className="text-lg font-semibold text-foreground mb-3">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search conversations..."
                  className={`pl-9 ${surfaceInputClass}`}
                />
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
              {conversations.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    setSelectedChat(chat)
                    setShowChat(true)
                  }}
                  className={cn(
                    "w-full p-4 flex items-center gap-3 hover:bg-secondary/50 transition-colors text-left",
                    selectedChat.id === chat.id && "bg-secondary/50"
                  )}
                >
                  <div className="relative">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
                      {chat.avatar}
                    </div>
                    {chat.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-background" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground truncate">{chat.name}</span>
                      <span className="text-xs text-muted-foreground">{chat.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && (
                    <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className={cn(
            "flex-1 flex-col",
            showChat ? "flex" : "hidden md:flex"
          )}>
            {/* Chat Header */}
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setShowChat(false)}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Button>
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-semibold">
                    {selectedChat.avatar}
                  </div>
                  {selectedChat.online && (
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{selectedChat.name}</h3>
                  <p className="text-xs text-green-500">{selectedChat.online ? "Online" : "Offline"}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex",
                      msg.sender === "me" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[70%] rounded-2xl px-4 py-2.5",
                        msg.sender === "me"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : "bg-secondary text-foreground rounded-bl-md"
                      )}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <div className={cn(
                        "flex items-center gap-1 mt-1",
                        msg.sender === "me" ? "justify-end" : "justify-start"
                      )}>
                        <span className={cn(
                          "text-[10px]",
                          msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                        )}>
                          {msg.time}
                        </span>
                        {msg.sender === "me" && (
                          msg.status === "read" 
                            ? <CheckCheck className="h-3 w-3 text-primary-foreground/70" />
                            : <Check className="h-3 w-3 text-primary-foreground/70" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`flex-1 ${surfaceInputClass}`}
                />
                <Button variant="ghost" size="icon">
                  <Smile className="h-4 w-4" />
                </Button>
                <Button size="icon" className={primaryActionButtonClass}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

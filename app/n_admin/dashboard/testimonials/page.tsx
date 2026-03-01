"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { testimonials as initialTestimonials } from "@/lib/data/testimonials"
import type { Testimonial } from "@/lib/data/types"
import {
  MessageSquare,
  Trash2,
  Star,
  Quote,
  Share2,
  Copy,
  CheckCircle2,
} from "lucide-react"
import { toast } from "sonner"

export default function AdminTestimonialsPage() {
  const [localTestimonials, setLocalTestimonials] = useState<Testimonial[]>(initialTestimonials)
  const [copied, setCopied] = useState(false)

  const approved = localTestimonials.filter((t) => t.status === "approved")

  const handleDelete = (id: string) => {
    setLocalTestimonials((prev) => prev.filter((t) => t.id !== id))
    toast.success("Testimonial deleted")
  }

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? `${window.location.origin}/testimonials` : ""
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success("Link copied to clipboard!", {
        description: "Share this link to invite others to view testimonials.",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy link")
    }
  }

  const handleInvite = async () => {
    const url = typeof window !== "undefined" ? window.location.origin : ""
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success("Website link copied!", {
        description: "Share this link to invite others to Graduate Corner.",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy link")
    }
  }

  const roleConfig: Record<string, { label: string; color: string }> = {
    student: { label: "Student", color: "bg-primary/10 text-primary" },
    university: { label: "University", color: "bg-accent/10 text-accent" },
    company: { label: "Company", color: "bg-emerald-500/10 text-emerald-700" },
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-foreground sm:text-xl">Manage Testimonials</h1>
          <p className="text-sm text-muted-foreground">
            View and manage user feedback and testimonials
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button variant="outline" className="gap-1.5 text-xs" onClick={handleInvite}>
            {copied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Invite to Platform"}
          </Button>
          <Button className="gap-1.5 text-xs" onClick={handleShare}>
            <Share2 className="h-3.5 w-3.5" />
            Share Testimonials
          </Button>
        </div>
      </div>

      {/* Testimonials List */}
      {approved.length > 0 ? (
        <div className="flex flex-col gap-3">
          {approved.map((testimonial) => {
            const config = roleConfig[testimonial.role] || { label: testimonial.role, color: "" }
            return (
              <Card key={testimonial.id} className="transition-colors hover:bg-secondary/30">
                <CardContent className="p-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {testimonial.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{testimonial.author}</p>
                          <div className="flex items-center gap-2">
                            {testimonial.organization && (
                              <span className="text-xs text-muted-foreground">{testimonial.organization}</span>
                            )}
                            <Badge variant="secondary" className={`text-[9px] ${config.color}`}>
                              {config.label}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < testimonial.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-border"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <Quote className="absolute -left-1 -top-1 h-5 w-5 text-muted-foreground/20" />
                      <p className="pl-5 text-sm leading-relaxed text-foreground">
                        {testimonial.content}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-border/50 pt-3">
                      <span className="text-xs text-muted-foreground">
                        {new Date(testimonial.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => handleDelete(testimonial.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <MessageSquare className="mb-3 h-12 w-12 text-muted-foreground/30" />
            <h3 className="mb-1 text-base font-semibold text-foreground">No testimonials</h3>
            <p className="mb-5 text-sm text-muted-foreground">
              No approved testimonials yet. Users can submit feedback from their dashboards.
            </p>
            <Button className="gap-1.5" onClick={handleInvite}>
              <Share2 className="h-4 w-4" />
              Invite Users to Platform
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { theses } from "@/lib/data/theses"
import { blogPosts } from "@/lib/data/blog-posts"
import { testimonials } from "@/lib/data/testimonials"
import {
  BookOpen,
  PenLine,
  MessageSquare,
  ArrowRight,
  FileText,
  Clock,
  CheckCircle2,
  Mail,
  CalendarDays,
  Plus,
  Building2,
} from "lucide-react"

export default function UniversityDashboard() {
  const { user } = useAuth()

  const myTheses = theses.filter(
    (t) =>
      t.organizationType === "university" &&
      (t.postedByUserId === user?.id || t.organization === user?.organization)
  )
  const approvedTheses = myTheses.filter((t) => t.status === "approved")
  const pendingTheses = myTheses.filter((t) => t.status === "pending")

  const myBlogs = blogPosts.filter((b) => b.postedByUserId === user?.id)
  const approvedBlogs = myBlogs.filter((b) => b.status === "approved")
  const pendingBlogs = myBlogs.filter((b) => b.status === "pending")

  const myTestimonials = testimonials.filter((t) => t.userId === user?.id)
  const approvedTestimonial = myTestimonials.find((t) => t.status === "approved")

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" })
    : "Recently"

  return (
    <div className="mx-auto max-w-5xl overflow-hidden">
      {/* Profile Section */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Avatar className="h-16 w-16 shrink-0 shadow-sm">
              <AvatarFallback className="bg-primary text-base font-bold text-primary-foreground">
                {user?.organization?.split(" ").map((n) => n[0]).join("").slice(0, 2) || user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-lg font-bold text-foreground">
                {user?.organization || user?.name || "University"}
              </h1>
              {user?.bio && (
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{user.bio}</p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex min-w-0 items-center gap-1">
                  <Mail className="h-3 w-3 shrink-0" />
                  <span className="truncate">{user?.email}</span>
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3 w-3" />
                  Member since {memberSince}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="flex flex-col items-center p-4 text-center">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <BookOpen className="h-4 w-4 text-primary" />
            </div>
            <span className="text-2xl font-bold text-foreground">{myTheses.length}</span>
            <span className="text-xs text-muted-foreground">Total Theses</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center p-4 text-center">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <span className="text-2xl font-bold text-foreground">{approvedTheses.length}</span>
            <span className="text-xs text-muted-foreground">Approved</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center p-4 text-center">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <span className="text-2xl font-bold text-foreground">{pendingTheses.length}</span>
            <span className="text-xs text-muted-foreground">Pending</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center p-4 text-center">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
              <FileText className="h-4 w-4 text-accent" />
            </div>
            <span className="text-2xl font-bold text-foreground">{myBlogs.length}</span>
            <span className="text-xs text-muted-foreground">Blog Posts</span>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions + Recent Theses */}
      <div className="grid gap-4 lg:grid-cols-5 lg:gap-6">
        {/* Quick Actions */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-2">
          <h2 className="text-sm font-semibold text-foreground">Quick Actions</h2>
          <Link href="/dashboard/university/theses/new">
            <Card className="cursor-pointer border-dashed transition-colors hover:border-primary/40 hover:bg-primary/[0.02]">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Plus className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">Post a Thesis</p>
                  <p className="text-xs text-muted-foreground">Master or PhD position</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/university/blogs/new">
            <Card className="cursor-pointer border-dashed transition-colors hover:border-primary/40 hover:bg-primary/[0.02]">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <PenLine className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">Write a Blog Post</p>
                  <p className="text-xs text-muted-foreground">Share news & insights</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/dashboard/university/testimonials">
            <Card className="cursor-pointer transition-colors hover:bg-secondary/50">
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <MessageSquare className="h-4 w-4 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">My Feedback</p>
                  <p className="text-xs text-muted-foreground">
                    {approvedTestimonial ? "View your feedback" : "Share your experience"}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Recent Theses */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Recent Theses</h2>
            <Link href="/dashboard/university/theses">
              <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-primary">
                View All <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
          {myTheses.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {myTheses.slice(0, 4).map((thesis) => (
                <Card key={thesis.id}>
                  <CardContent className="flex items-center gap-3 p-4">
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{thesis.title}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{thesis.type === "phd" ? "PhD" : "Master"}</span>
                        <span className="text-border">·</span>
                        <span className="truncate">{thesis.subject}</span>
                      </div>
                    </div>
                    <Badge
                      variant={thesis.status === "approved" ? "default" : "secondary"}
                      className={`shrink-0 text-[10px] ${thesis.status === "approved"
                          ? "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10"
                          : "bg-amber-500/10 text-amber-700 hover:bg-amber-500/10"
                        }`}
                    >
                      {thesis.status === "approved" ? "Approved" : "Pending"}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <BookOpen className="mb-3 h-10 w-10 text-muted-foreground/30" />
                <p className="text-sm font-medium text-foreground">No theses posted yet</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Start by posting your first thesis position
                </p>
                <Link href="/dashboard/university/theses/new" className="mt-4">
                  <Button size="sm" className="gap-1.5">
                    <Plus className="h-3.5 w-3.5" />
                    Post Thesis
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

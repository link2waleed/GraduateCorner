"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { users } from "@/lib/data/users"
import { theses } from "@/lib/data/theses"
import { traineePrograms } from "@/lib/data/trainee-programs"
import { blogPosts } from "@/lib/data/blog-posts"
import { testimonials } from "@/lib/data/testimonials"
import {
  Users,
  BookOpen,
  Briefcase,
  FileText,
  MessageSquare,
  ArrowRight,
  Clock,
  CheckCircle2,
  GraduationCap,
  Building2,
  Shield,
} from "lucide-react"

export default function AdminOverviewPage() {
  const students = users.filter((u) => u.type === "student")
  const universities = users.filter((u) => u.type === "university")
  const companies = users.filter((u) => u.type === "company")

  const approvedTheses = theses.filter((t) => t.status === "approved")
  const pendingTheses = theses.filter((t) => t.status === "pending")

  const approvedPrograms = traineePrograms.filter((p) => p.status === "approved")
  const pendingPrograms = traineePrograms.filter((p) => p.status === "pending")

  const approvedBlogs = blogPosts.filter((b) => b.status === "approved")
  const pendingBlogs = blogPosts.filter((b) => b.status === "pending")

  const approvedTestimonials = testimonials.filter((t) => t.status === "approved")

  const totalPending = pendingTheses.length + pendingPrograms.length + pendingBlogs.length

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">Admin Overview</h1>
        <p className="text-sm text-muted-foreground">
          Platform statistics and pending actions at a glance
        </p>
      </div>

      {/* Pending Alert */}
      {totalPending > 0 && (
        <div className="mb-6 flex flex-col gap-3 rounded-lg border border-amber-200/60 bg-amber-50/50 p-4 sm:flex-row sm:items-center dark:border-amber-900/30 dark:bg-amber-950/20">
          <Clock className="h-5 w-5 shrink-0 text-amber-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">
              {totalPending} item{totalPending > 1 ? "s" : ""} waiting for approval
            </p>
            <p className="text-xs text-muted-foreground">
              {pendingTheses.length} theses, {pendingPrograms.length} programs, {pendingBlogs.length} blogs
            </p>
          </div>
          <Link href="/n_admin/dashboard/theses">
            <Button size="sm" variant="outline" className="gap-1 text-xs">
              Review <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      )}

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        <Link href="/n_admin/dashboard/users">
          <Card className="cursor-pointer transition-colors hover:bg-secondary/30">
            <CardContent className="flex flex-col items-center p-4 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <span className="text-2xl font-bold text-foreground">{users.filter(u => u.type !== "admin").length}</span>
              <span className="text-xs text-muted-foreground">Total Users</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/n_admin/dashboard/theses">
          <Card className="cursor-pointer transition-colors hover:bg-secondary/30">
            <CardContent className="flex flex-col items-center p-4 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                <BookOpen className="h-4 w-4 text-accent" />
              </div>
              <span className="text-2xl font-bold text-foreground">{theses.length}</span>
              <span className="text-xs text-muted-foreground">Theses</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/n_admin/dashboard/trainee-programs">
          <Card className="cursor-pointer transition-colors hover:bg-secondary/30">
            <CardContent className="flex flex-col items-center p-4 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
                <Briefcase className="h-4 w-4 text-emerald-600" />
              </div>
              <span className="text-2xl font-bold text-foreground">{traineePrograms.length}</span>
              <span className="text-xs text-muted-foreground">Programs</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/n_admin/dashboard/blogs">
          <Card className="cursor-pointer transition-colors hover:bg-secondary/30">
            <CardContent className="flex flex-col items-center p-4 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10">
                <FileText className="h-4 w-4 text-violet-600" />
              </div>
              <span className="text-2xl font-bold text-foreground">{blogPosts.length}</span>
              <span className="text-xs text-muted-foreground">Blog Posts</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/n_admin/dashboard/testimonials">
          <Card className="cursor-pointer transition-colors hover:bg-secondary/30">
            <CardContent className="flex flex-col items-center p-4 text-center">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
                <MessageSquare className="h-4 w-4 text-amber-600" />
              </div>
              <span className="text-2xl font-bold text-foreground">{testimonials.length}</span>
              <span className="text-xs text-muted-foreground">Testimonials</span>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Two-column breakdown */}
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        {/* Users Breakdown */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Users Breakdown</h2>
            <Link href="/n_admin/dashboard/users">
              <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-primary">
                View All <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
          <div className="flex flex-col gap-2.5">
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <GraduationCap className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Students</p>
                  <p className="text-xs text-muted-foreground">{students.length} registered</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <Building2 className="h-4 w-4 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Universities</p>
                  <p className="text-xs text-muted-foreground">{universities.length} registered</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <Briefcase className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Companies</p>
                  <p className="text-xs text-muted-foreground">{companies.length} registered</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Content Status */}
        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">Content Status</h2>
          <div className="flex flex-col gap-2.5">
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Approved Content</p>
                  <p className="text-xs text-muted-foreground">
                    {approvedTheses.length} theses · {approvedPrograms.length} programs · {approvedBlogs.length} blogs · {approvedTestimonials.length} testimonials
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className={totalPending > 0 ? "border-amber-200/50 bg-amber-50/20" : ""}>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                  <Clock className="h-4 w-4 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Pending Approval</p>
                  <p className="text-xs text-muted-foreground">
                    {pendingTheses.length} theses · {pendingPrograms.length} programs · {pendingBlogs.length} blogs
                  </p>
                </div>
                {totalPending > 0 && (
                  <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                    {totalPending}
                  </span>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

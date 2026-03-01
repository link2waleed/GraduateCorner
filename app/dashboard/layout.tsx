"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Briefcase,
  MessageSquare,
  LogOut,
  Home,
  Plus,
  PenLine,
  FileText,
} from "lucide-react"

const sidebarLinks = {
  student: [
    { href: "/dashboard/student", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/student/blogs", label: "My Blogs", icon: FileText },
    { href: "/dashboard/student/blogs/new", label: "Write Blog", icon: PenLine },
    { href: "/dashboard/student/testimonials", label: "My Feedback", icon: MessageSquare },
  ],
  university: [
    { href: "/dashboard/university", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/university/theses", label: "My Theses", icon: BookOpen },
    { href: "/dashboard/university/theses/new", label: "Post Thesis", icon: Plus },
    { href: "/dashboard/university/blogs", label: "My Blogs", icon: FileText },
    { href: "/dashboard/university/blogs/new", label: "Write Blog", icon: PenLine },
    { href: "/dashboard/university/testimonials", label: "My Feedback", icon: MessageSquare },
  ],
  company: [
    { href: "/dashboard/company", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/company/trainee-programs", label: "My Programs", icon: Briefcase },
    { href: "/dashboard/company/trainee-programs/new", label: "Post Program", icon: Plus },
    { href: "/dashboard/company/theses", label: "My Theses", icon: BookOpen },
    { href: "/dashboard/company/theses/new", label: "Post Thesis", icon: Plus },
    { href: "/dashboard/company/blogs", label: "My Blogs", icon: FileText },
    { href: "/dashboard/company/blogs/new", label: "Write Blog", icon: PenLine },
    { href: "/dashboard/company/testimonials", label: "My Feedback", icon: MessageSquare },
  ],
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoggedIn, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Redirecting to login...</p>
      </div>
    )
  }

  const userType = user.type as "student" | "university" | "company"
  const links = sidebarLinks[userType] || sidebarLinks.student

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <GraduationCap className="h-6 w-6 text-sidebar-primary" />
          <span className="font-bold">Graduate Corner</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-4">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            )
          })}
        </nav>
        <div className="border-t border-sidebar-border p-4">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-2 w-full justify-start gap-2 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            >
              <Home className="h-4 w-4" /> Back to Site
            </Button>
          </Link>
          <Button
            variant="ghost"
            onClick={() => {
              logout()
              router.push("/")
            }}
            className="w-full justify-start gap-2 text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          >
            <LogOut className="h-4 w-4" /> Log Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <div className="flex items-center gap-2 lg:hidden">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-bold text-foreground">Dashboard</span>
          </div>
          <div className="hidden lg:block">
            <h2 className="text-sm font-medium text-muted-foreground">
              {user.type === "student" ? "Student" : user.organization || user.name} Dashboard
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {user.name}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Mobile navigation */}
        <nav className="flex overflow-x-auto border-b border-border bg-card px-4 lg:hidden">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <link.icon className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <main className="flex-1 bg-background p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}

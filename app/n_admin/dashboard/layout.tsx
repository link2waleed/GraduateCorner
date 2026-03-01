"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  Briefcase,
  MessageSquare,
  FileText,
  PenLine,
  Plus,
  LogOut,
  Home,
  Shield,
} from "lucide-react"

const sidebarLinks = [
  { href: "/n_admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/n_admin/dashboard/users", label: "Users", icon: Users },
  { href: "/n_admin/dashboard/theses", label: "Theses", icon: BookOpen },
  { href: "/n_admin/dashboard/theses/new", label: "Post Thesis", icon: Plus },
  { href: "/n_admin/dashboard/trainee-programs", label: "Programs", icon: Briefcase },
  { href: "/n_admin/dashboard/trainee-programs/new", label: "Post Program", icon: Plus },
  { href: "/n_admin/dashboard/blogs", label: "Blog Posts", icon: FileText },
  { href: "/n_admin/dashboard/blogs/new", label: "Write Blog", icon: PenLine },
  { href: "/n_admin/dashboard/testimonials", label: "Testimonials", icon: MessageSquare },
]

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoggedIn, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoggedIn || user?.type !== "admin") {
      router.push("/n_admin")
    }
  }, [isLoggedIn, user, router])

  if (!isLoggedIn || !user || user.type !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Redirecting to admin login...</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
          <GraduationCap className="h-6 w-6 text-sidebar-primary" />
          <span className="font-bold">Graduate Corner</span>
          <span className="ml-auto rounded-full bg-sidebar-primary/10 px-2 py-0.5 text-[9px] font-semibold text-sidebar-primary">
            ADMIN
          </span>
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-4">
          {sidebarLinks.map((link) => {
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
              router.push("/n_admin")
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
            <span className="font-bold text-foreground">Admin</span>
          </div>
          <div className="hidden items-center gap-2 lg:flex">
            <Shield className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-medium text-muted-foreground">Admin Dashboard</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user.name}</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              A
            </div>
          </div>
        </header>

        {/* Mobile navigation */}
        <nav className="flex overflow-x-auto border-b border-border bg-card px-4 lg:hidden">
          {sidebarLinks.map((link) => {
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

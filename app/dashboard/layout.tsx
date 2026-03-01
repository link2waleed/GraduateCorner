"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
    { href: "/dashboard/student", label: "Overview", mobileLabel: "Home", icon: LayoutDashboard, mobileHidden: false },
    { href: "/dashboard/student/blogs", label: "My Blogs", mobileLabel: "Blogs", icon: FileText, mobileHidden: false },
    { href: "/dashboard/student/blogs/new", label: "Write Blog", mobileLabel: "Write", icon: PenLine, mobileHidden: true },
    { href: "/dashboard/student/testimonials", label: "My Feedback", mobileLabel: "Feedback", icon: MessageSquare, mobileHidden: false },
  ],
  university: [
    { href: "/dashboard/university", label: "Overview", mobileLabel: "Home", icon: LayoutDashboard, mobileHidden: false },
    { href: "/dashboard/university/theses", label: "My Theses", mobileLabel: "Theses", icon: BookOpen, mobileHidden: false },
    { href: "/dashboard/university/theses/new", label: "Post Thesis", mobileLabel: "Post", icon: Plus, mobileHidden: true },
    { href: "/dashboard/university/blogs", label: "My Blogs", mobileLabel: "Blogs", icon: FileText, mobileHidden: false },
    { href: "/dashboard/university/blogs/new", label: "Write Blog", mobileLabel: "Write", icon: PenLine, mobileHidden: true },
    { href: "/dashboard/university/testimonials", label: "My Feedback", mobileLabel: "Feedback", icon: MessageSquare, mobileHidden: false },
  ],
  company: [
    { href: "/dashboard/company", label: "Overview", mobileLabel: "Home", icon: LayoutDashboard, mobileHidden: false },
    { href: "/dashboard/company/trainee-programs", label: "My Programs", mobileLabel: "Programs", icon: Briefcase, mobileHidden: false },
    { href: "/dashboard/company/trainee-programs/new", label: "Post Program", mobileLabel: "Post", icon: Plus, mobileHidden: true },
    { href: "/dashboard/company/theses", label: "My Theses", mobileLabel: "Theses", icon: BookOpen, mobileHidden: false },
    { href: "/dashboard/company/theses/new", label: "Post Thesis", mobileLabel: "Post", icon: Plus, mobileHidden: true },
    { href: "/dashboard/company/blogs", label: "My Blogs", mobileLabel: "Blogs", icon: FileText, mobileHidden: false },
    { href: "/dashboard/company/blogs/new", label: "Write Blog", mobileLabel: "Write", icon: PenLine, mobileHidden: true },
    { href: "/dashboard/company/testimonials", label: "My Feedback", mobileLabel: "Feedback", icon: MessageSquare, mobileHidden: false },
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
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4 sm:h-16 sm:px-6">
          <div className="flex items-center gap-2 lg:hidden">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="text-sm font-bold text-foreground">Dashboard</span>
          </div>
          <div className="hidden lg:block">
            <h2 className="text-sm font-medium text-muted-foreground">
              {user.type === "student" ? "Student" : user.organization || user.name} Dashboard
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:block">
              {user.name}
            </span>
            {/* Desktop avatar */}
            <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground lg:flex">
              {user.name.charAt(0)}
            </div>
            {/* Mobile avatar with dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild className="lg:hidden">
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground outline-none">
                  {user.name.charAt(0)}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user.type}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/" className="flex cursor-pointer items-center gap-2">
                    <Home className="h-4 w-4" />
                    Back to Site
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    logout()
                    router.push("/")
                  }}
                  className="flex cursor-pointer items-center gap-2 text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Mobile navigation */}
        <nav className="flex items-center justify-around border-b border-border bg-card sm:justify-start sm:overflow-x-auto sm:px-2 sm:scrollbar-none lg:hidden">
          {links.filter((link) => !link.mobileHidden).map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex shrink-0 flex-col items-center gap-0.5 border-b-2 px-2 py-2 text-[9px] font-medium transition-colors sm:flex-row sm:gap-1.5 sm:px-3 sm:py-3 sm:text-xs ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <link.icon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                <span className="truncate sm:hidden">{link.mobileLabel}</span>
                <span className="hidden truncate sm:inline">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <main className="flex-1 overflow-x-hidden bg-background p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}

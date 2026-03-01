"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { users } from "@/lib/data/users"
import {
  Users,
  GraduationCap,
  Building2,
  Briefcase,
  Mail,
  CalendarDays,
} from "lucide-react"

type FilterTab = "all" | "student" | "university" | "company"

export default function AdminUsersPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all")

  const nonAdminUsers = users.filter((u) => u.type !== "admin")
  const filtered =
    activeTab === "all" ? nonAdminUsers : nonAdminUsers.filter((u) => u.type === activeTab)

  const counts = {
    all: nonAdminUsers.length,
    student: nonAdminUsers.filter((u) => u.type === "student").length,
    university: nonAdminUsers.filter((u) => u.type === "university").length,
    company: nonAdminUsers.filter((u) => u.type === "company").length,
  }

  const tabs: { key: FilterTab; label: string; icon: typeof Users }[] = [
    { key: "all", label: "All Users", icon: Users },
    { key: "student", label: "Students", icon: GraduationCap },
    { key: "university", label: "Universities", icon: Building2 },
    { key: "company", label: "Companies", icon: Briefcase },
  ]

  const roleConfig = {
    student: { label: "Student", color: "bg-primary/10 text-primary" },
    university: { label: "University", color: "bg-accent/10 text-accent" },
    company: { label: "Company", color: "bg-emerald-500/10 text-emerald-700" },
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">Registered Users</h1>
        <p className="text-sm text-muted-foreground">
          All registered students, universities, and companies
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg border border-border bg-muted/30 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
            <span
              className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                activeTab === tab.key
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* User List */}
      <div className="flex flex-col gap-3">
        {filtered.map((u) => {
          const config = roleConfig[u.type as keyof typeof roleConfig]
          return (
            <Card key={u.id} className="transition-colors hover:bg-secondary/30">
              <CardContent className="p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {u.organization
                        ? u.organization.split(" ").map((n) => n[0]).join("").slice(0, 2)
                        : u.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {u.organization || u.name}
                      </p>
                      {u.bio && (
                        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                          {u.bio}
                        </p>
                      )}
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {u.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarDays className="h-3 w-3" />
                          Joined{" "}
                          {new Date(u.createdAt).toLocaleDateString("en-GB", {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`shrink-0 text-[10px] ${config?.color || ""}`}
                  >
                    {config?.label || u.type}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Users className="mb-3 h-12 w-12 text-muted-foreground/30" />
            <h3 className="mb-1 text-base font-semibold text-foreground">No users found</h3>
            <p className="text-sm text-muted-foreground">
              No {activeTab === "all" ? "" : activeTab} users registered yet
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

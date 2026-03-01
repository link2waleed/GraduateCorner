"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { traineePrograms } from "@/lib/data/trainee-programs"
import {
  Plus,
  Briefcase,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  FileText,
} from "lucide-react"
import type { ApprovalStatus } from "@/lib/data/types"

type FilterTab = "all" | ApprovalStatus

export default function CompanyTraineeProgramsPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<FilterTab>("all")

  const myPrograms = useMemo(
    () =>
      traineePrograms.filter(
        (p) => p.postedByUserId === user?.id || p.company === user?.organization
      ),
    [user]
  )

  const filtered =
    activeTab === "all" ? myPrograms : myPrograms.filter((p) => p.status === activeTab)

  const counts = {
    all: myPrograms.length,
    approved: myPrograms.filter((p) => p.status === "approved").length,
    pending: myPrograms.filter((p) => p.status === "pending").length,
    rejected: myPrograms.filter((p) => p.status === "rejected").length,
  }

  const tabs: { key: FilterTab; label: string; icon: typeof FileText }[] = [
    { key: "all", label: "All", icon: Briefcase },
    { key: "approved", label: "Approved", icon: CheckCircle2 },
    { key: "pending", label: "Pending", icon: Clock },
    { key: "rejected", label: "Rejected", icon: XCircle },
  ]

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">My Trainee Programs</h1>
          <p className="text-sm text-muted-foreground">
            Manage and track your graduate trainee programs
          </p>
        </div>
        <Link href="/dashboard/company/trainee-programs/new">
          <Button className="gap-1.5">
            <Plus className="h-4 w-4" />
            Post Program
          </Button>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex gap-1 overflow-x-auto rounded-lg border border-border bg-muted/30 p-1 scrollbar-none">
        {tabs
          .filter((t) => t.key !== "rejected" || counts.rejected > 0)
          .map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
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

      {/* Program List */}
      {filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((program) => (
            <Card key={program.id} className="transition-colors hover:bg-secondary/30">
              <CardContent className="p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground leading-snug">
                      {program.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {program.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-[10px] font-normal">
                        {program.field}
                      </Badge>
                      <span>{program.duration}</span>
                      <span className="text-border">·</span>
                      <span>{program.location}</span>
                      <span className="text-border">·</span>
                      <span>
                        Deadline:{" "}
                        {new Date(program.deadline).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end sm:gap-2">
                    <Badge
                      variant={
                        program.status === "approved"
                          ? "default"
                          : program.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                      className={`text-[10px] ${
                        program.status === "approved"
                          ? "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10"
                          : program.status === "pending"
                            ? "bg-amber-500/10 text-amber-700 hover:bg-amber-500/10"
                            : ""
                      }`}
                    >
                      {program.status === "approved"
                        ? "Approved"
                        : program.status === "pending"
                          ? "Pending Review"
                          : "Rejected"}
                    </Badge>
                    {program.status === "approved" && (
                      <Link href={`/trainee-programs/${program.id}`}>
                        <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-primary">
                          <Eye className="h-3 w-3" />
                          View
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Briefcase className="mb-3 h-12 w-12 text-muted-foreground/30" />
            <h3 className="mb-1 text-base font-semibold text-foreground">
              {activeTab === "all" ? "No trainee programs yet" : `No ${activeTab} programs`}
            </h3>
            <p className="mb-5 text-sm text-muted-foreground">
              {activeTab === "all"
                ? "Start by posting your first graduate trainee program"
                : `You don't have any ${activeTab} trainee programs`}
            </p>
            {activeTab === "all" && (
              <Link href="/dashboard/company/trainee-programs/new">
                <Button className="gap-1.5">
                  <Plus className="h-4 w-4" />
                  Post Your First Program
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

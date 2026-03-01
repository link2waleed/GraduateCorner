"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { theses } from "@/lib/data/theses"
import {
  Plus,
  BookOpen,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  FileText,
} from "lucide-react"
import type { ApprovalStatus } from "@/lib/data/types"

type FilterTab = "all" | ApprovalStatus

export default function UniversityThesesPage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<FilterTab>("all")

  const myTheses = useMemo(
    () =>
      theses.filter(
        (t) =>
          t.organizationType === "university" &&
          (t.postedByUserId === user?.id || t.organization === user?.organization)
      ),
    [user]
  )

  const filtered =
    activeTab === "all" ? myTheses : myTheses.filter((t) => t.status === activeTab)

  const counts = {
    all: myTheses.length,
    approved: myTheses.filter((t) => t.status === "approved").length,
    pending: myTheses.filter((t) => t.status === "pending").length,
    rejected: myTheses.filter((t) => t.status === "rejected").length,
  }

  const tabs: { key: FilterTab; label: string; icon: typeof FileText }[] = [
    { key: "all", label: "All", icon: BookOpen },
    { key: "approved", label: "Approved", icon: CheckCircle2 },
    { key: "pending", label: "Pending", icon: Clock },
    { key: "rejected", label: "Rejected", icon: XCircle },
  ]

  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-foreground sm:text-xl">My Theses</h1>
          <p className="text-sm text-muted-foreground">
            Manage and track your thesis postings
          </p>
        </div>
        <Link href="/dashboard/university/theses/new">
          <Button className="gap-1.5">
            <Plus className="h-4 w-4" />
            Post Thesis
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

      {/* Thesis List */}
      {filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((thesis) => (
            <Card key={thesis.id} className="transition-colors hover:bg-secondary/30">
              <CardContent className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground leading-snug">
                      {thesis.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {thesis.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-[10px] font-normal">
                        {thesis.type === "phd" ? "PhD" : "Master"}
                      </Badge>
                      <span>{thesis.subject}</span>
                      <span className="hidden text-border sm:inline">·</span>
                      <span className="hidden sm:inline">{thesis.location}</span>
                      <span className="hidden text-border sm:inline">·</span>
                      <span className="hidden sm:inline">
                        Deadline:{" "}
                        {new Date(thesis.deadline).toLocaleDateString("en-GB", {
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
                        thesis.status === "approved"
                          ? "default"
                          : thesis.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                      className={`text-[10px] ${
                        thesis.status === "approved"
                          ? "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10"
                          : thesis.status === "pending"
                            ? "bg-amber-500/10 text-amber-700 hover:bg-amber-500/10"
                            : ""
                      }`}
                    >
                      {thesis.status === "approved"
                        ? "Approved"
                        : thesis.status === "pending"
                          ? <><span className="hidden sm:inline">Pending Review</span><span className="sm:hidden">Pending</span></>
                          : "Rejected"}
                    </Badge>
                    {thesis.status === "approved" && (
                      <Link href={`/theses/${thesis.id}`}>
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
          <CardContent className="flex flex-col items-center justify-center py-10 text-center sm:py-16">
            <BookOpen className="mb-3 h-12 w-12 text-muted-foreground/30" />
            <h3 className="mb-1 text-base font-semibold text-foreground">
              {activeTab === "all" ? "No theses posted yet" : `No ${activeTab} theses`}
            </h3>
            <p className="mb-5 text-sm text-muted-foreground">
              {activeTab === "all"
                ? "Start by posting your first thesis position"
                : `You don't have any ${activeTab} thesis postings`}
            </p>
            {activeTab === "all" && (
              <Link href="/dashboard/university/theses/new">
                <Button className="gap-1.5">
                  <Plus className="h-4 w-4" />
                  Post Your First Thesis
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

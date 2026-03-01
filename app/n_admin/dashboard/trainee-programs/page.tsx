"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { traineePrograms as initialPrograms } from "@/lib/data/trainee-programs"
import type { TraineeProgram } from "@/lib/data/types"
import {
  Plus,
  Briefcase,
  CheckCircle2,
  Clock,
  Trash2,
  Eye,
  XCircle,
} from "lucide-react"
import { toast } from "sonner"

export default function AdminTraineeProgramsPage() {
  const [localPrograms, setLocalPrograms] = useState<TraineeProgram[]>(initialPrograms)
  const [activeTab, setActiveTab] = useState<"approved" | "pending">("approved")

  const approved = localPrograms.filter((p) => p.status === "approved")
  const pending = localPrograms.filter((p) => p.status === "pending")

  const handleApprove = (id: string) => {
    setLocalPrograms((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "approved" as const } : p))
    )
    toast.success("Program approved and published!")
  }

  const handleReject = (id: string) => {
    setLocalPrograms((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "rejected" as const } : p))
    )
    toast.success("Program rejected")
  }

  const handleDelete = (id: string) => {
    setLocalPrograms((prev) => prev.filter((p) => p.id !== id))
    toast.success("Program deleted")
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-foreground sm:text-xl">Manage Trainee Programs</h1>
          <p className="text-sm text-muted-foreground">
            Approve, reject, or remove graduate trainee programs
          </p>
        </div>
        <Link href="/n_admin/dashboard/trainee-programs/new">
          <Button className="gap-1.5">
            <Plus className="h-4 w-4" />
            Post Program
          </Button>
        </Link>
      </div>

      {/* Tab Switcher */}
      <div className="mb-5 flex items-center gap-1 overflow-x-auto rounded-lg border border-border bg-muted/40 p-1 scrollbar-none">
        <button
          onClick={() => setActiveTab("approved")}
          className={`flex shrink-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-all ${
            activeTab === "approved"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          Approved
          <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
            activeTab === "approved"
              ? "bg-emerald-500/10 text-emerald-700"
              : "bg-muted text-muted-foreground"
          }`}>
            {approved.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("pending")}
          className={`flex shrink-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-all ${
            activeTab === "pending"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Waiting for Approval</span>
          <span className="sm:hidden">Pending</span>
          {pending.length > 0 && (
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
              activeTab === "pending"
                ? "bg-amber-500/10 text-amber-700"
                : "bg-amber-500/10 text-amber-700"
            }`}>
              {pending.length}
            </span>
          )}
        </button>
      </div>

      {/* Approved View */}
      {activeTab === "approved" && (
        <div>
          {approved.length > 0 ? (
            <div className="flex flex-col gap-3">
              {approved.map((program) => (
                <Card key={program.id} className="transition-colors hover:bg-secondary/30">
                  <CardContent className="p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground leading-snug">
                          {program.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-[10px] font-normal">
                            {program.field}
                          </Badge>
                          <span>{program.company}</span>
                          <span className="text-border">·</span>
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
                      <div className="flex shrink-0 items-center gap-1.5">
                        <Link href={`/trainee-programs/${program.id}`}>
                          <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-primary">
                            <Eye className="h-3 w-3" />
                            View
                          </Button>
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 gap-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => handleDelete(program.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Briefcase className="mb-3 h-10 w-10 text-muted-foreground/30" />
                <p className="text-sm font-medium text-foreground">No approved programs</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Pending View */}
      {activeTab === "pending" && (
        <div>
          {pending.length > 0 ? (
            <div className="flex flex-col gap-3">
              {pending.map((program) => (
                <Card key={program.id} className="border-amber-200/50 bg-amber-50/10">
                  <CardContent className="p-4">
                    <div className="flex flex-col gap-3">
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
                          <span>{program.company}</span>
                          <span className="text-border">·</span>
                          <span>{program.duration}</span>
                          <span className="text-border">·</span>
                          <span>{program.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 border-t border-border/50 pt-3">
                        <Button
                          size="sm"
                          className="h-7 gap-1 bg-emerald-600 text-xs text-white hover:bg-emerald-700"
                          onClick={() => handleApprove(program.id)}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 gap-1 text-xs text-destructive hover:bg-destructive/10"
                          onClick={() => handleReject(program.id)}
                        >
                          <XCircle className="h-3 w-3" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="mb-3 h-10 w-10 text-emerald-500/30" />
                <p className="text-sm font-medium text-foreground">All caught up!</p>
                <p className="mt-1 text-xs text-muted-foreground">No programs waiting for approval</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}

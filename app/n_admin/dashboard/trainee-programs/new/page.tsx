"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowLeft, Send, Info } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

const fields = [
  "Engineering",
  "Data Science",
  "Technology",
  "Business & Management",
  "Finance",
  "Marketing",
  "Energy & Sustainability",
  "Healthcare",
  "Research & Development",
  "Supply Chain & Logistics",
]

const durations = [
  "6 months",
  "12 months",
  "18 months",
  "24 months",
  "36 months",
]

export default function AdminNewProgramPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success("Program published successfully!", {
      description: "It is now visible on the public trainee programs page.",
    })
    setIsSubmitting(false)
    router.push("/n_admin/dashboard/trainee-programs")
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <Link
          href="/n_admin/dashboard/trainee-programs"
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to Programs
        </Link>
        <h1 className="text-xl font-bold text-foreground">Post a Trainee Program</h1>
        <p className="text-sm text-muted-foreground">
          Admin-posted programs are published immediately
        </p>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-lg border border-emerald-200/60 bg-emerald-50/30 p-4 dark:border-emerald-900/30 dark:bg-emerald-950/20">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
        <div className="text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">Admin posting</p>
          <p className="mt-1">
            Programs posted by admin are automatically approved and published immediately.
            No review required.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="flex flex-col gap-5 p-6">
            <div className="flex flex-col gap-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Program Title <span className="text-destructive">*</span>
              </Label>
              <Input id="title" placeholder="e.g., Graduate Engineering Trainee Program" required maxLength={150} />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="company" className="text-sm font-medium">
                Company Name <span className="text-destructive">*</span>
              </Label>
              <Input id="company" placeholder="e.g., Siemens AG" required />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium">Field <span className="text-destructive">*</span></Label>
              <Select required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a field" />
                </SelectTrigger>
                <SelectContent>
                  {fields.map((f) => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="description" className="text-sm font-medium">
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea id="description" placeholder="Describe the trainee program, rotations, and requirements..." rows={6} required />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium">Duration <span className="text-destructive">*</span></Label>
                <Select required>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="location" className="text-sm font-medium">Location <span className="text-destructive">*</span></Label>
                <Input id="location" placeholder="e.g., Munich, Germany" required />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium">Compensation <span className="text-destructive">*</span></Label>
                <Select required>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select compensation type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="stipend">Stipend</SelectItem>
                    <SelectItem value="unpaid">Unpaid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="deadline" className="text-sm font-medium">Application Deadline <span className="text-destructive">*</span></Label>
                <Input id="deadline" type="date" required />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="url" className="text-sm font-medium">External Application URL <span className="text-destructive">*</span></Label>
              <Input id="url" type="url" placeholder="https://example.com/apply" required />
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-between">
          <Link href="/n_admin/dashboard/trainee-programs">
            <Button type="button" variant="outline">Cancel</Button>
          </Link>
          <Button type="submit" disabled={isSubmitting} className="gap-1.5">
            {isSubmitting ? (
              <>
                <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Publishing...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Publish Program
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}

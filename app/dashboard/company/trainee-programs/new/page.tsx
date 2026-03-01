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

export default function NewTraineeProgramPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success("Trainee program submitted for review!", {
      description: "You'll be notified once it's approved by an admin.",
    })
    setIsSubmitting(false)
    router.push("/dashboard/company/trainee-programs")
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/dashboard/company/trainee-programs"
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to My Programs
        </Link>
        <h1 className="text-xl font-bold text-foreground">Post a Trainee Program</h1>
        <p className="text-sm text-muted-foreground">
          Create a new graduate trainee program for candidates to discover
        </p>
      </div>

      {/* Info Banner */}
      <div className="mb-6 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/[0.03] p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <div className="text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">How program posting works</p>
          <p className="mt-1">
            Your trainee program will be reviewed by our admin team before publishing.
            Once approved, it will appear on the public trainee programs page for candidates to browse.
            You can track the status of your submissions in the My Programs section.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="flex flex-col gap-5 p-6">
            {/* Title */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Program Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., Graduate Engineering Trainee Program"
                required
                maxLength={150}
              />
            </div>

            {/* Field */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="field" className="text-sm font-medium">
                Field <span className="text-destructive">*</span>
              </Label>
              <Select required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a field" />
                </SelectTrigger>
                <SelectContent>
                  {fields.map((f) => (
                    <SelectItem key={f} value={f}>
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="description" className="text-sm font-medium">
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="description"
                placeholder="Describe the trainee program, rotations, learning opportunities, and candidate requirements..."
                rows={6}
                required
              />
            </div>

            {/* Duration + Location */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="duration" className="text-sm font-medium">
                  Duration <span className="text-destructive">*</span>
                </Label>
                <Select required>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="location" className="text-sm font-medium">
                  Location <span className="text-destructive">*</span>
                </Label>
                <Input id="location" placeholder="e.g., Munich, Germany" required />
              </div>
            </div>

            {/* Compensation + Deadline */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label className="text-sm font-medium">
                  Compensation <span className="text-destructive">*</span>
                </Label>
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
                <Label htmlFor="deadline" className="text-sm font-medium">
                  Application Deadline <span className="text-destructive">*</span>
                </Label>
                <Input id="deadline" type="date" required />
              </div>
            </div>

            {/* External URL */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="url" className="text-sm font-medium">
                External Application URL <span className="text-destructive">*</span>
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://your-company.com/apply"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between">
          <Link href="/dashboard/company/trainee-programs">
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Link>
          <Button type="submit" disabled={isSubmitting} className="gap-1.5">
            {isSubmitting ? (
              <>
                <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Submit for Review
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}

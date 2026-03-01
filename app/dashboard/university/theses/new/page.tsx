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

const subjects = [
  "Computer Science",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Industrial Engineering",
  "Physics",
  "Energy Engineering",
  "Information Systems",
  "Business Administration",
  "Mathematics",
  "Biology",
  "Chemistry",
]

export default function NewThesisPage() {
  const router = useRouter()
  const [thesisType, setThesisType] = useState<"master" | "phd">("master")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success("Thesis submitted for review!", {
      description: "You'll be notified once it's approved by an admin.",
    })
    setIsSubmitting(false)
    router.push("/dashboard/university/theses")
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/dashboard/university/theses"
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" />
          Back to My Theses
        </Link>
        <h1 className="text-lg font-bold text-foreground sm:text-xl">Post a Thesis</h1>
        <p className="text-sm text-muted-foreground">
          Create a new thesis position for students to discover
        </p>
      </div>

      {/* Info Banner */}
      <div className="mb-6 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/[0.03] p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <div className="text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">How thesis posting works</p>
          <p className="mt-1">
            Your thesis will be reviewed by our admin team before publishing.
            Once approved, it will appear on the public theses page for students to browse.
            You can track the status of your submissions in the My Theses section.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="flex flex-col gap-5 p-4 sm:p-6">
            {/* Title */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Thesis Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., Deep Learning for Climate Modeling"
                required
                maxLength={150}
              />
            </div>

            {/* Thesis Type */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium">
                Thesis Type <span className="text-destructive">*</span>
              </Label>
              <div className="flex gap-3">
                {(["master", "phd"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setThesisType(type)}
                    className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                      thesisType === type
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {type === "phd" ? "PhD Thesis" : "Master Thesis"}
                  </button>
                ))}
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="subject" className="text-sm font-medium">
                Subject Area <span className="text-destructive">*</span>
              </Label>
              <Select required>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a subject area" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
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
                placeholder="Describe the thesis topic, requirements, expected outcomes, and candidate qualifications..."
                rows={6}
                required
              />
            </div>

            {/* Location + Deadline */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="location" className="text-sm font-medium">
                  Location <span className="text-destructive">*</span>
                </Label>
                <Input id="location" placeholder="e.g., Munich, Germany" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="deadline" className="text-sm font-medium">
                  Application Deadline <span className="text-destructive">*</span>
                </Label>
                <Input id="deadline" type="date" required />
              </div>
            </div>

            {/* Compensation */}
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

            {/* External URL */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="url" className="text-sm font-medium">
                External Application URL <span className="text-destructive">*</span>
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://your-university.edu/apply"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between">
          <Link href="/dashboard/university/theses">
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

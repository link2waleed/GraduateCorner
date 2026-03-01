"use client"

import { useState } from "react"
import { PublicLayout } from "@/components/layout/public-layout"
import { TestimonialCard } from "@/components/shared/testimonial-card"
import { Button } from "@/components/ui/button"
import { testimonials } from "@/lib/data/testimonials"
import Link from "next/link"
import { GraduationCap } from "lucide-react"

const roles = ["all", "student", "university", "company"] as const

export default function TestimonialsPage() {
  const [roleFilter, setRoleFilter] = useState<(typeof roles)[number]>("all")

  const approved = testimonials.filter((t) => t.status === "approved")
  const filtered =
    roleFilter === "all" ? approved : approved.filter((t) => t.role === roleFilter)

  return (
    <PublicLayout>
      <section className="border-b border-border bg-primary px-4 py-12 text-primary-foreground lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-3 text-3xl font-bold lg:text-4xl">Testimonials</h1>
          <p className="text-lg text-primary-foreground/80">
            Hear from students, universities, and companies who use Graduate Corner
          </p>
        </div>
      </section>

      <section className="px-4 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap gap-2">
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  roleFilter === role
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
                }`}
              >
                {role === "all" ? "All" : `${role}s`}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-xl border border-border bg-secondary/50 p-8 text-center">
            <GraduationCap className="mx-auto mb-4 h-10 w-10 text-primary" />
            <h2 className="mb-2 text-xl font-semibold text-foreground">Share Your Experience</h2>
            <p className="mb-6 text-muted-foreground">
              Have you used Graduate Corner? Log in to share your story with the community.
            </p>
            <Link href="/login">
              <Button>Log In to Submit a Testimonial</Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}

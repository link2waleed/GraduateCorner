"use client"

import Link from "next/link"
import { PublicLayout } from "@/components/layout/public-layout"
import { ThesisCard } from "@/components/shared/thesis-card"
import { ProgramCard } from "@/components/shared/program-card"
import { BlogCard } from "@/components/shared/blog-card"
import { TestimonialCard } from "@/components/shared/testimonial-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { theses } from "@/lib/data/theses"
import { traineePrograms } from "@/lib/data/trainee-programs"
import { blogPosts } from "@/lib/data/blog-posts"
import { testimonials } from "@/lib/data/testimonials"
import {
  Search,
  ArrowRight,
  BookOpen,
  Briefcase,
  GraduationCap,
  Building2,
  Users,
  FileText,
} from "lucide-react"

const stats = [
  { label: "Thesis Positions", value: "850+", icon: FileText },
  { label: "Trainee Programs", value: "320+", icon: Briefcase },
  { label: "Partner Universities", value: "120+", icon: GraduationCap },
  { label: "Active Students", value: "15,000+", icon: Users },
]

export default function HomePage() {
  const featuredMasterTheses = theses
    .filter((t) => t.status === "approved" && t.type === "master")
    .slice(0, 3)
  const featuredPhDPositions = theses
    .filter((t) => t.status === "approved" && t.type === "phd")
    .slice(0, 3)
  const featuredPrograms = traineePrograms.filter((p) => p.status === "approved").slice(0, 3)
  const latestPosts = blogPosts.filter((p) => p.status === "approved").slice(0, 3)
  const approvedTestimonials = testimonials.filter((t) => t.status === "approved").slice(0, 3)

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary px-4 py-20 text-primary-foreground lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-6 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/20">
              Trusted by 120+ Universities & Companies
            </Badge>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight lg:text-5xl xl:text-6xl">
              Find Your Perfect Academic Opportunity
            </h1>
            <p className="mb-8 text-pretty text-lg leading-relaxed text-primary-foreground/80 lg:text-xl">
              Discover master theses, PhD positions, and graduate trainee programs from top
              universities and leading companies across Europe and beyond.
            </p>
            <div className="mx-auto flex max-w-xl items-center gap-2 rounded-lg bg-primary-foreground/10 p-2 backdrop-blur-sm">
              <div className="flex flex-1 items-center gap-2 rounded-md bg-card px-4 py-2.5">
                <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search theses, programs, topics..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <Button className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">
                Search
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/master-thesis">
                <Button
                  variant="outline"
                  className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <BookOpen className="h-4 w-4" />
                  Master's Theses
                </Button>
              </Link>
              <Link href="/phd-positions">
                <Button
                  variant="outline"
                  className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <GraduationCap className="h-4 w-4" />
                  PhD Positions
                </Button>
              </Link>
              <Link href="/trainee-programs">
                <Button
                  variant="outline"
                  className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Briefcase className="h-4 w-4" />
                  Trainee Programs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-card px-4 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2 text-center">
              <stat.icon className="h-8 w-8 text-primary" />
              <span className="text-3xl font-bold text-foreground">{stat.value}</span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PhD Positions */}
      <section className="px-4 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">
                PhD Positions
              </h2>
              <p className="text-muted-foreground">
                Find PhD positions and doctoral opportunities from top institutions
              </p>
            </div>
            <Link href="/phd-positions" className="hidden md:block">
              <Button variant="ghost" className="gap-2 text-primary">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPhDPositions.map((thesis) => (
              <ThesisCard key={thesis.id} thesis={thesis} />
            ))}
          </div>
          <div className="mt-6 text-center md:hidden">
            <Link href="/phd-positions">
              <Button variant="outline" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Master's Theses Positions */}
      <section className="bg-secondary/50 px-4 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">
                Master's Theses Positions
              </h2>
              <p className="text-muted-foreground">
                Discover master's theses opportunities from leading universities
              </p>
            </div>
            <Link href="/master-thesis" className="hidden md:block">
              <Button variant="ghost" className="gap-2 text-primary">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredMasterTheses.map((thesis) => (
              <ThesisCard key={thesis.id} thesis={thesis} />
            ))}
          </div>
          <div className="mt-6 text-center md:hidden">
            <Link href="/master-thesis">
              <Button variant="outline" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Trainee Programs */}
      <section className="px-4 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">
                Graduate Trainee Programs
              </h2>
              <p className="text-muted-foreground">
                Launch your career with leading companies
              </p>
            </div>
            <Link href="/trainee-programs" className="hidden md:block">
              <Button variant="ghost" className="gap-2 text-primary">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
          <div className="mt-6 text-center md:hidden">
            <Link href="/trainee-programs">
              <Button variant="outline" className="gap-2">
                View All Programs <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section className="bg-secondary/50 px-4 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">From Our Blog</h2>
              <p className="text-muted-foreground">
                Career tips, academic insights, and success stories
              </p>
            </div>
            <Link href="/blog" className="hidden md:block">
              <Button variant="ghost" className="gap-2 text-primary">
                Read More <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">
              What Our Community Says
            </h2>
            <p className="text-muted-foreground">
              Hear from students, universities, and companies who use Graduate Corner
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approvedTestimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl bg-primary px-8 py-12 text-center text-primary-foreground lg:px-16 lg:py-16">
            <h2 className="mb-4 text-balance text-3xl font-bold lg:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-primary-foreground/80">
              Whether you are a student looking for opportunities, a university posting positions, or a
              company seeking fresh talent — Graduate Corner connects you with the right people.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/register">
                <Button
                  size="lg"
                  className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <GraduationCap className="h-5 w-5" />
                  Create Free Account
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Building2 className="h-5 w-5" />
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}

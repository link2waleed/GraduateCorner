"use client"

import { useState, useMemo } from "react"
import { PublicLayout } from "@/components/layout/public-layout"
import { ThesisCard } from "@/components/shared/thesis-card"
import { FilterPanel, type FilterSection } from "@/components/shared/filter-panel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { theses } from "@/lib/data/theses"
import { locations } from "@/lib/data/locations"
import { Search, SlidersHorizontal, X } from "lucide-react"

/* Comprehensive academic subjects */
const allSubjects = [
  "Aerospace Engineering",
  "Agricultural Science",
  "Architecture",
  "Artificial Intelligence",
  "Biochemistry",
  "Biology",
  "Biomedical Engineering",
  "Biotechnology",
  "Business Administration",
  "Chemical Engineering",
  "Chemistry",
  "Civil Engineering",
  "Computer Science",
  "Data Science",
  "Economics",
  "Education",
  "Electrical Engineering",
  "Energy Engineering",
  "Environmental Engineering",
  "Environmental Science",
  "Finance",
  "Food Science",
  "Geology",
  "Industrial Engineering",
  "Information Systems",
  "Law",
  "Linguistics",
  "Materials Science",
  "Mathematics",
  "Mechanical Engineering",
  "Medicine",
  "Neuroscience",
  "Philosophy",
  "Physics",
  "Political Science",
  "Psychology",
  "Robotics",
  "Sociology",
  "Urban Planning",
]

export default function ThesesPage() {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<"master" | "phd">("master")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<Record<string, string[]>>({
    field: [],
    location: [],
    compensation: [],
  })

  /* Toggle a filter value */
  const handleToggle = (sectionId: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [sectionId]: prev[sectionId].includes(value)
        ? prev[sectionId].filter((v) => v !== value)
        : [...prev[sectionId], value],
    }))
  }

  const handleClearAll = () => {
    setFilters({ field: [], location: [], compensation: [] })
  }

  const activeFilterCount = Object.values(filters).reduce(
    (acc, arr) => acc + arr.length,
    0
  )

  /* All approved theses (for computing counts) */
  const approved = useMemo(
    () => theses.filter((t) => t.status === "approved"),
    []
  )

  /* Build filter sections with counts based on current type */
  const filterSections: FilterSection[] = useMemo(() => {
    const typeFiltered = approved.filter((t) => t.type === typeFilter)

    /* Field counts */
    const fieldCounts: Record<string, number> = {}
    typeFiltered.forEach((t) => {
      fieldCounts[t.subject] = (fieldCounts[t.subject] || 0) + 1
    })

    /* Location tree from data */
    const locTree: Record<string, Record<string, number>> = {}
    typeFiltered.forEach((t) => {
      const parts = t.location.split(", ")
      const country = parts[parts.length - 1]
      const city = parts.slice(0, -1).join(", ") || parts[0]
      if (!locTree[country]) locTree[country] = {}
      locTree[country][city] = (locTree[country][city] || 0) + 1
    })

    /* Merge data locations with comprehensive location list */
    const dataCountries = new Set(Object.keys(locTree))
    const locationOptions = [
      /* Countries with data first, sorted by count */
      ...Object.entries(locTree)
        .sort((a, b) => {
          const countA = Object.values(a[1]).reduce((s, c) => s + c, 0)
          const countB = Object.values(b[1]).reduce((s, c) => s + c, 0)
          return countB - countA
        })
        .map(([country, cities]) => {
          const refLoc = locations.find((l) => l.country === country)
          const allCities = new Set([
            ...Object.keys(cities),
            ...(refLoc?.cities || []),
          ])
          return {
            value: country,
            label: country,
            count: Object.values(cities).reduce((s, c) => s + c, 0),
            children: Array.from(allCities).map((city) => ({
              value: `${city}, ${country}`,
              label: city,
              count: cities[city] || 0,
            })),
          }
        }),
      /* Remaining countries from the comprehensive list */
      ...locations
        .filter((l) => !dataCountries.has(l.country))
        .map((l) => ({
          value: l.country,
          label: l.country,
          count: 0,
          children: l.cities.map((city) => ({
            value: `${city}, ${l.country}`,
            label: city,
            count: 0,
          })),
        })),
    ]

    /* Compensation counts */
    const compCounts: Record<string, number> = {}
    typeFiltered.forEach((t) => {
      compCounts[t.compensation] = (compCounts[t.compensation] || 0) + 1
    })

    return [
      {
        id: "field",
        label: "Field",
        type: "checkbox" as const,
        options: allSubjects.map((s) => ({
          value: s,
          label: s,
          count: fieldCounts[s] || 0,
        })),
        maxVisible: 6,
      },
      {
        id: "location",
        label: "Location",
        type: "location" as const,
        options: locationOptions,
        maxVisible: 6,
      },
      {
        id: "compensation",
        label: "Compensation",
        type: "checkbox" as const,
        options: [
          { value: "paid", label: "Paid", count: compCounts["paid"] || 0 },
          {
            value: "unpaid",
            label: "Unpaid",
            count: compCounts["unpaid"] || 0,
          },
          {
            value: "stipend",
            label: "Stipend",
            count: compCounts["stipend"] || 0,
          },
        ],
      },
    ]
  }, [approved, typeFilter])

  /* Filtered results */
  const filtered = useMemo(() => {
    return approved
      .filter((t) => {
        if (search) {
          const q = search.toLowerCase()
          return (
            t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            t.organization.toLowerCase().includes(q) ||
            t.subject.toLowerCase().includes(q)
          )
        }
        return true
      })
      .filter((t) => t.type === typeFilter)
      .filter((t) => {
        if (filters.field.length === 0) return true
        return filters.field.includes(t.subject)
      })
      .filter((t) => {
        if (filters.location.length === 0) return true
        return filters.location.some((loc) => {
          if (loc.includes(",")) {
            return t.location === loc
          }
          return (
            t.location.endsWith(`, ${loc}`) || t.location === loc
          )
        })
      })
      .filter((t) => {
        if (filters.compensation.length === 0) return true
        return filters.compensation.includes(t.compensation)
      })
  }, [approved, search, typeFilter, filters])

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="border-b border-border bg-primary px-4 py-12 text-primary-foreground lg:py-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-3 text-3xl font-bold lg:text-4xl">Browse Theses</h1>
          <p className="mb-6 text-lg text-primary-foreground/80">
            Find master and PhD thesis positions from universities and companies worldwide
          </p>
          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-lg bg-card px-4 py-2.5">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by title, subject, organization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {search && (
                <button onClick={() => setSearch("")}>
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground lg:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              {activeFilterCount > 0 && (
                <span className="text-xs">{activeFilterCount}</span>
              )}
            </Button>
          </div>
        </div>
      </section>

      <section className="px-4 py-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          {/* Type toggle */}
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center rounded-md border border-border bg-muted/50 p-[3px]">
              {(["master", "phd"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`relative rounded-[5px] px-5 py-2 text-[13px] font-medium transition-all duration-200 ${
                    typeFilter === type
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {type === "phd" ? "PhD Thesis" : "Master Thesis"}
                </button>
              ))}
            </div>
          </div>

          {/* Results summary */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "thesis" : "theses"}
            </p>
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {Object.entries(filters).flatMap(([sectionId, values]) =>
                  values.map((v) => (
                    <Badge
                      key={`${sectionId}-${v}`}
                      variant="secondary"
                      className="cursor-pointer gap-1 text-xs"
                      onClick={() => handleToggle(sectionId, v)}
                    >
                      {v}
                      <X className="h-3 w-3" />
                    </Badge>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Filter sidebar */}
            <aside
              className={`w-full shrink-0 lg:block lg:w-[280px] ${
                showFilters ? "block" : "hidden"
              }`}
            >
              <div className="lg:sticky lg:top-24">
                <FilterPanel
                  sections={filterSections}
                  selected={filters}
                  onToggle={handleToggle}
                  onClearAll={handleClearAll}
                  activeCount={activeFilterCount}
                />
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1">
              {filtered.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {filtered.map((thesis) => (
                    <ThesisCard key={thesis.id} thesis={thesis} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
                  <Search className="mb-4 h-12 w-12 text-muted-foreground/40" />
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    No theses found
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Try adjusting your filters or search terms
                  </p>
                  {activeFilterCount > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleClearAll}
                    >
                      Clear all filters
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}

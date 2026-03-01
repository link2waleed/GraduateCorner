import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Building2, GraduationCap, BookOpen } from "lucide-react"
import type { Thesis } from "@/lib/data/types"

export function ThesisCard({ thesis }: { thesis: Thesis }) {
  const isPhD = thesis.type === "phd"

  return (
    <Card className={`flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
      isPhD ? "ring-1 ring-accent/15" : ""
    }`}>
      <CardHeader className="pb-3">
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Type badge */}
            <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-[5px] text-[11px] font-semibold tracking-wide ${
              isPhD
                ? "bg-accent/10 text-accent ring-1 ring-accent/20"
                : "bg-primary/8 text-primary ring-1 ring-primary/15"
            }`}>
              <BookOpen className="h-3 w-3" />
              {isPhD ? "PhD Position" : "Master's Thesis"}
            </span>
          </div>

          {/* Colored dot indicator */}
          {/* <span className={`h-2 w-2 rounded-full ${isPhD ? "bg-accent" : "bg-primary"}`} /> */}
        </div>

        <Link href={`/theses/${thesis.id}`}>
          <h3 className="text-balance text-lg font-semibold leading-tight text-foreground transition-colors hover:text-primary">
            {thesis.title}
          </h3>
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 pb-3">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {thesis.description}
        </p>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {thesis.organizationType === "university" ? (
              <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
            ) : (
              <Building2 className="h-4 w-4 shrink-0 text-primary" />
            )}
            <span className="truncate">{thesis.organization}</span>
            {thesis.postedBy === "admin" && (
              <span className="shrink-0 text-[11px] text-muted-foreground/50">· by Graduate Corner</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span>{thesis.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 shrink-0 text-primary" />
            <span>Deadline: {new Date(thesis.deadline).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <div className="flex w-full items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {thesis.subject}
          </Badge>
          <Link href={`/theses/${thesis.id}`}>
            <Button variant="ghost" size="sm" className="text-primary">
              View Details
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}

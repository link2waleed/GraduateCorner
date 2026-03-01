import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Building2, Clock, GraduationCap } from "lucide-react"
import type { TraineeProgram } from "@/lib/data/types"

export function ProgramCard({ program }: { program: TraineeProgram }) {
  return (
    <Card className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="mb-1 flex items-center gap-2">
          <Badge className="bg-accent text-accent-foreground hover:bg-accent/90">
            Trainee Program
          </Badge>
        </div>
        <Link href={`/trainee-programs/${program.id}`}>
          <h3 className="text-balance text-lg font-semibold leading-tight text-foreground transition-colors hover:text-primary">
            {program.title}
          </h3>
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 pb-3">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {program.description}
        </p>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4 shrink-0 text-primary" />
            <span className="truncate">{program.company}</span>
            {program.postedBy === "admin" && (
              <span className="shrink-0 text-[11px] text-muted-foreground/50">· by Graduate Corner</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span>{program.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 shrink-0 text-primary" />
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 shrink-0 text-primary" />
            <span>Deadline: {new Date(program.deadline).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <div className="flex w-full items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {program.field}
          </Badge>
          <Link href={`/trainee-programs/${program.id}`}>
            <Button variant="ghost" size="sm" className="text-primary">
              View Details
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}

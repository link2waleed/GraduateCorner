import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Testimonial } from "@/lib/data/types"

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-md">
      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < testimonial.rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
            />
          ))}
        </div>
        <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
          &ldquo;{testimonial.content}&rdquo;
        </blockquote>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">{testimonial.author}</p>
            {testimonial.organization && (
              <p className="text-xs text-muted-foreground">{testimonial.organization}</p>
            )}
          </div>
          <Badge variant="outline" className="text-xs capitalize">
            {testimonial.role}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

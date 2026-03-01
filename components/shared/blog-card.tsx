import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User } from "lucide-react"
import type { BlogPost } from "@/lib/data/types"

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  if (featured) {
    return (
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="grid md:grid-cols-2">
          <div className="flex aspect-video items-center justify-center bg-secondary md:aspect-auto md:min-h-[280px]">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <BookIcon className="h-12 w-12" />
              <span className="text-sm">Featured Article</span>
            </div>
          </div>
          <div className="flex flex-col justify-center p-6">
            <Badge variant="outline" className="mb-3 w-fit">{post.category}</Badge>
            <Link href={`/blog/${post.slug}`}>
              <h2 className="mb-3 text-balance text-2xl font-bold text-foreground transition-colors hover:text-primary">
                {post.title}
              </h2>
            </Link>
            <p className="mb-4 leading-relaxed text-muted-foreground">{post.excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="flex aspect-video items-center justify-center bg-secondary">
        <BookIcon className="h-10 w-10 text-muted-foreground" />
      </div>
      <CardHeader className="pb-2">
        <Badge variant="outline" className="w-fit text-xs">{post.category}</Badge>
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-balance text-lg font-semibold leading-tight text-foreground transition-colors hover:text-primary">
            {post.title}
          </h3>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-0 text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {post.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {new Date(post.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </span>
        </div>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {post.readTime}
        </span>
      </CardFooter>
    </Card>
  )
}

function BookIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  )
}

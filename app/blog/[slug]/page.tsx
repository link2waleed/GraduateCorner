"use client"

import { use } from "react"
import Link from "next/link"
import { PublicLayout } from "@/components/layout/public-layout"
import { BlogCard } from "@/components/shared/blog-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { blogPosts } from "@/lib/data/blog-posts"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <PublicLayout>
        <div className="flex min-h-[50vh] flex-col items-center justify-center px-4">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Article Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            The blog post you are looking for does not exist.
          </p>
          <Link href="/blog">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Button>
          </Link>
        </div>
      </PublicLayout>
    )
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3)

  return (
    <PublicLayout>
      <article>
        <section className="border-b border-border bg-primary px-4 py-10 text-primary-foreground lg:py-14">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="mb-4 inline-flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <h1 className="text-balance text-3xl font-bold lg:text-4xl">{post.title}</h1>
              <Badge
                variant="secondary"
                className="shrink-0 bg-primary-foreground/15 text-primary-foreground"
              >
                {post.category}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" /> {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />{" "}
                {new Date(post.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {post.readTime}
              </span>
            </div>
          </div>
        </section>

        <section className="px-4 py-10 lg:py-14">
          <div className="mx-auto max-w-3xl">
            <div className="prose prose-lg max-w-none">
              {post.content.split("\n").map((line, i) => {
                if (line.startsWith("## ")) {
                  return (
                    <h2 key={i} className="mb-4 mt-8 text-xl font-bold text-foreground">
                      {line.replace("## ", "")}
                    </h2>
                  )
                }
                if (line.trim() === "") return null
                return (
                  <p key={i} className="mb-4 leading-relaxed text-muted-foreground">
                    {line}
                  </p>
                )
              })}
            </div>
          </div>
        </section>
      </article>

      {relatedPosts.length > 0 && (
        <section className="border-t border-border bg-secondary/50 px-4 py-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 text-xl font-semibold text-foreground">Related Articles</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicLayout>
  )
}

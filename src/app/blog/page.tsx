import Link from "next/link";
import type { Metadata } from "next";
import { Waves, ArrowRight, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { BreadcrumbSchema } from "@/components/structured-data";
import { CTABanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Pool Care Blog | Tips & Guides for Riverside CA Pool Owners",
  description: `Expert pool care tips, maintenance guides and cost breakdowns for Riverside CA homeowners. From ${siteConfig.brand}, serving ${siteConfig.city} and all of Riverside County.`,
  alternates: { canonical: `https://${siteConfig.domain}/blog` },
};

const postDates: Record<string, { date: string; readTime: string }> = {
  "pool-cleaning-cost-riverside-ca": { date: "January 8, 2025", readTime: "6 min read" },
  "why-is-my-pool-green-riverside": { date: "January 15, 2025", readTime: "6 min read" },
  "how-often-pool-cleaning-riverside": { date: "January 24, 2025", readTime: "5 min read" },
  "pool-maintenance-tips-riverside": { date: "February 3, 2025", readTime: "7 min read" },
  "diy-vs-professional-pool-service-riverside": { date: "February 12, 2025", readTime: "5 min read" },
  "best-pool-service-riverside-ca": { date: "February 20, 2025", readTime: "5 min read" },
  "pool-pump-repair-riverside": { date: "February 28, 2025", readTime: "5 min read" },
  "green-pool-treatment-riverside": { date: "March 7, 2025", readTime: "5 min read" },
  "pool-chemicals-riverside-ca": { date: "March 14, 2025", readTime: "5 min read" },
  "pool-service-frequency-riverside": { date: "March 22, 2025", readTime: "5 min read" },
};

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-pool-900 via-pool-800 to-pool-700 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Pool Care Blog for Riverside CA Homeowners
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-white/90">
            Expert tips, cost guides and seasonal advice to help you keep your
            Riverside pool crystal clear all year long. Written by the{" "}
            {siteConfig.brand} team.
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav className="mx-auto max-w-7xl px-4 py-4 text-sm text-muted-foreground sm:px-6 lg:px-8">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-pool-700">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="font-medium text-foreground">Blog</li>
        </ol>
      </nav>

      {/* Blog Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.blogPosts.map((post) => {
            const meta = postDates[post.slug];
            return (
              <Card
                key={post.slug}
                className="group overflow-hidden border transition-shadow hover:shadow-lg"
              >
                {/* Thumbnail placeholder */}
                <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-pool-600 to-pool-800">
                  <Waves className="h-16 w-16 text-white/30" />
                  <div className="absolute bottom-3 left-3">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      Pool Care
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <time>{meta?.date}</time>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {meta?.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold leading-tight text-foreground group-hover:text-pool-700">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                    {post.description}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pool-700 hover:text-pool-900"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <CTABanner
        title="Need Professional Pool Service in Riverside?"
        subtitle="Our expert team is ready to keep your pool sparkling clean. Get a free, no-obligation quote today."
      />
    </>
  );
}

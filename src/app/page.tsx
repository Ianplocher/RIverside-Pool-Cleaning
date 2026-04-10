import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  CheckCircle,
  Star,
  Calendar,
  Waves,
  ArrowRight,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site.config";
import { ServiceIcon } from "@/components/service-icon";
import { CTABanner } from "@/components/cta-banner";

const blogImages = [
  "/images/pool-clear.jpg",
  "/images/pool-service.jpg",
  "/images/pool-sunset.jpg",
];

export const metadata: Metadata = {
  title: `Pool Cleaning Service Riverside CA | ${siteConfig.brand}`,
  description: `Professional pool cleaning service in Riverside, CA. Weekly cleaning, green pool cleanup, equipment repair & maintenance. Licensed & insured. Call ${siteConfig.phone}`,
  alternates: { canonical: `https://${siteConfig.domain}` },
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative py-20 text-white sm:py-28">
        <Image
          src="/images/hero-pool.jpg"
          alt="Beautiful crystal clear swimming pool in Riverside California backyard"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-pool-950/85 via-pool-900/80 to-pool-800/75" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Pool Cleaning Service in
            <br />
            Riverside, CA
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90 sm:text-xl">
            Licensed pool technicians serving all of Riverside CA. Weekly
            cleaning, green pool rescue, equipment repair and full maintenance
            service. Get a free quote today.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-cta px-8 text-lg font-bold text-white hover:bg-cta-hover"
            >
              <Link href="/free-quote">Get My Free Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 px-8 text-lg font-bold text-white hover:bg-white/20"
            >
              <a href={`tel:${siteConfig.phoneRaw}`}>
                Call {siteConfig.phone}
              </a>
            </Button>
          </div>

          {/* Trust Bar */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              "Licensed & Insured in California",
              "Same Day Response Available",
              "Same Week Service Available",
              `${siteConfig.poolsCleaned} Riverside Pools Serviced`,
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium"
              >
                <CheckCircle className="h-5 w-5 shrink-0 text-green-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pool Cleaning &amp; Maintenance Services in Riverside, CA
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Complete pool care for every Riverside homeowner. From weekly
              maintenance to emergency green pool rescue.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group"
              >
                <Card className="h-full transition-all duration-200 hover:border-pool-300 hover:shadow-lg">
                  <CardContent className="p-6">
                    <ServiceIcon
                      name={service.icon}
                      className="h-8 w-8 text-pool-600"
                    />
                    <h3 className="mt-4 text-lg font-semibold">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {service.shortDesc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-pool-700 group-hover:text-pool-600">
                      Learn More{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Why Riverside Homeowners Choose Us
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Shield,
                title: "Licensed by California State Contractors Board",
                desc: "Fully licensed and insured for your protection.",
              },
              {
                icon: Calendar,
                title: "Proudly Serving All of Riverside County",
                desc: "Trusted pool service throughout the entire Riverside community.",
              },
              {
                icon: Waves,
                title: `${siteConfig.poolsCleaned} Riverside Pools Cleaned and Maintained`,
                desc: "Trusted by over a thousand Riverside homeowners and growing.",
              },
              {
                icon: Star,
                title: `${siteConfig.rating} Star Average Rating Across ${siteConfig.reviewCount} Reviews`,
                desc: "Consistently rated among the top pool service providers in Riverside.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pool-100 text-pool-700">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            How Our Riverside Pool Service Works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Request Your Free Quote",
                desc: "Fill out our quick form or call us directly. Tell us about your Riverside pool and we'll get back to you within 2 hours.",
              },
              {
                step: "2",
                title: "We Come To Your Riverside Pool",
                desc: "A licensed pool technician visits your property at a time that works for you. We assess your pool and get started immediately.",
              },
              {
                step: "3",
                title: "Enjoy a Perfect Pool All Year",
                desc: "Sit back and enjoy your pool while we handle everything. Weekly service, chemical balancing, equipment checks — all taken care of.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pool-600 text-xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GREEN POOL URGENCY BANNER */}
      <section className="relative py-14 text-white">
        <Image
          src="/images/pool-green.jpg"
          alt="Green pool water that needs professional cleaning service"
          fill
          className="object-cover"
          quality={75}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/85 via-green-800/80 to-pool-800/80" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Is Your Riverside Pool Green?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Riverside&apos;s intense heat and sunlight can turn a pool green
            fast. Our emergency green pool cleanup service restores your water to
            crystal clear in as little as 3 days.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-cta px-8 text-lg font-bold text-white hover:bg-cta-hover"
          >
            <Link href="/services/green-pool-cleanup">
              Get Emergency Pool Service{" "}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            What Riverside Pool Owners Are Saying
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.reviews.map((review, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="mt-4 border-t pt-3">
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.neighborhood}, Riverside
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Serving All of Riverside CA
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground">
            Our licensed pool cleaning technicians serve every neighborhood in
            Riverside CA including {siteConfig.neighborhoods.join(", ")}. We also
            serve nearby communities including{" "}
            {siteConfig.nearbyAreas.join(", ")}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {siteConfig.neighborhoods.map((n) => (
              <Link
                key={n}
                href={`/service-areas/${n.toLowerCase().replace(/\s+/g, "-")}`}
                className="rounded-full border bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-pool-300 hover:bg-pool-50"
              >
                {n}
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Button asChild variant="outline">
              <Link href="/service-areas">View All Service Areas</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Pool Care Tips for Riverside Homeowners
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.blogPosts.slice(0, 3).map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <Card className="h-full transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="relative mb-4 h-40 overflow-hidden rounded-lg">
                      <Image
                        src={blogImages[i]}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-lg font-semibold leading-tight group-hover:text-pool-700">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {post.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-pool-700">
                      Read More{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/blog">View All Pool Care Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="relative py-12 text-white">
        <Image
          src="/images/pool-sunset.jpg"
          alt="Pool at sunset in Riverside California"
          fill
          className="object-cover"
          quality={75}
        />
        <div className="absolute inset-0 bg-navy-900/85" />
        <div className="relative mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 text-center sm:grid-cols-4">
          {[
            { number: "278", label: "Sunny Days/Year", sub: "in Riverside" },
            {
              number: siteConfig.poolsCleaned,
              label: "Pools Cleaned",
              sub: "and counting",
            },
            {
              number: `${siteConfig.rating}\u2605`,
              label: "Rating",
              sub: `(${siteConfig.reviewCount} Reviews)`,
            },
            {
              number: "100%",
              label: "Satisfaction",
              sub: "Guaranteed",
            },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-extrabold text-cta sm:text-4xl">
                {stat.number}
              </div>
              <div className="mt-1 text-sm font-medium">{stat.label}</div>
              <div className="text-xs text-white/60">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <CTABanner />
    </>
  );
}

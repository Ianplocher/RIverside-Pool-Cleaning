import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";

export function CTABanner({
  title = "Ready for a Crystal Clear Pool in Riverside?",
  subtitle,
  image = "/images/pool-luxury.jpg",
}: {
  title?: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative py-16 text-white">
      <Image
        src={image}
        alt="Beautiful pool in Riverside CA"
        fill
        className="object-cover"
        quality={75}
      />
      <div className="absolute inset-0 bg-navy-900/80" />
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
          {subtitle ||
            `Join over ${siteConfig.poolsCleaned} Riverside homeowners who trust us with their pool. Serving Arlington Heights, Canyon Crest, La Sierra, Orangecrest and all of ${siteConfig.county}.`}
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="bg-cta px-8 text-lg font-bold text-white hover:bg-cta-hover"
          >
            <Link href="/free-quote">Get Your Free Pool Service Quote</Link>
          </Button>
        </div>
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className="mt-4 inline-flex items-center gap-2 text-white/70 hover:text-white"
        >
          <Phone className="h-4 w-4" />
          Or call us directly: {siteConfig.phone}
        </a>
      </div>
    </section>
  );
}

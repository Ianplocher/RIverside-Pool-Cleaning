import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BreadcrumbSchema } from "@/components/structured-data";
import { CTABanner } from "@/components/cta-banner";
import { LeadForm } from "@/components/lead-form";

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export const metadata: Metadata = {
  title: `Pool Cleaning Service Areas in Riverside CA | ${siteConfig.brand}`,
  description: `Professional pool cleaning and maintenance across all Riverside CA neighborhoods. Serving Arlington Heights, Canyon Crest, La Sierra, Orangecrest, Wood Streets and 10+ more areas. Call ${siteConfig.phone} for a free quote.`,
  alternates: {
    canonical: `https://${siteConfig.domain}/service-areas`,
  },
};

export default function ServiceAreasPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/service-areas" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-pool-900 via-pool-800 to-pool-700 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Pool Cleaning Service Areas in Riverside, CA
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/90">
            {siteConfig.brand} provides professional pool cleaning, maintenance
            and repair services to homeowners throughout all of Riverside,
            California. With over {siteConfig.poolsCleaned} pools serviced, our
            licensed technicians know every
            neighborhood and the unique pool care challenges each area presents.
          </p>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Riverside Neighborhoods We Serve
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600">
            Click on your neighborhood below to learn about pool cleaning
            services specific to your area. Every neighborhood in Riverside has
            unique pool care needs, and we tailor our service accordingly.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {siteConfig.neighborhoods.map((name) => (
              <Link
                key={name}
                href={`/service-areas/${toSlug(name)}`}
                className="group flex items-center gap-3 rounded-lg border bg-white p-4 shadow-sm transition hover:border-pool-500 hover:shadow-md"
              >
                <MapPin className="h-5 w-5 shrink-0 text-pool-600" />
                <span className="font-medium text-gray-900 group-hover:text-pool-700">
                  {name}
                </span>
                <ArrowRight className="ml-auto h-4 w-4 text-gray-400 transition group-hover:text-pool-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Our Coverage */}
      <section className="border-t bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Serving All of Riverside, CA
              </h2>
              <p className="mt-4 text-gray-600">
                Whether you live in the hillside homes of Canyon Crest, the
                family-friendly streets of La Sierra, the established
                neighborhoods of Arlington Heights, or the newer developments in
                Orangecrest, our pool technicians service every corner of
                Riverside. We understand that Riverside&apos;s inland climate
                with summer temperatures regularly exceeding 100 degrees means
                your pool needs consistent, professional care to stay safe and
                swimmable year-round.
              </p>
              <p className="mt-4 text-gray-600">
                Our service radius extends {siteConfig.serviceRadius} from
                central Riverside, ensuring full coverage of every neighborhood
                within the city. Each of our routes is optimized so your
                scheduled service day stays consistent week after week.
              </p>

              <h3 className="mt-8 text-xl font-semibold text-gray-900">
                Nearby Cities We Also Serve
              </h3>
              <p className="mt-2 text-gray-600">
                In addition to all Riverside neighborhoods, we provide pool
                cleaning services to homeowners in these nearby communities:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.nearbyAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Get a Free Quote for Your Area
              </h2>
              <p className="mb-6 mt-2 text-gray-600">
                Tell us your address and we will confirm service availability and
                provide a no-obligation quote within 2 hours.
              </p>
              <LeadForm source="service-areas" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Local */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            Why Choose a Local Riverside Pool Service
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                We Know Riverside Water
              </h3>
              <p className="mt-2 text-gray-600">
                Riverside&apos;s water supply has specific mineral content and
                hardness levels that affect pool chemistry. Our technicians
                adjust chemical treatments based on local water conditions, not
                generic formulas.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Climate-Adapted Service
              </h3>
              <p className="mt-2 text-gray-600">
                With Riverside&apos;s intense summer heat and Santa Ana wind
                events, pools here face challenges different from coastal cities.
                We adjust service frequency and chemical dosing seasonally.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Consistent Route Scheduling
              </h3>
              <p className="mt-2 text-gray-600">
                Because we focus exclusively on Riverside and nearby areas, our
                route drivers are in your neighborhood every week on the same
                day. No missed visits, no surprises.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Fast Emergency Response
              </h3>
              <p className="mt-2 text-gray-600">
                Green pool emergency or pump failure? Because our entire team is
                based in Riverside, we can often respond the same day or next day
                for urgent pool issues.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready for Professional Pool Service in Riverside?"
        subtitle="Request your free, no-obligation quote and we will confirm service availability for your neighborhood within 2 hours."
      />
    </>
  );
}

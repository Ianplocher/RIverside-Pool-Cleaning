import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { BreadcrumbSchema } from "@/components/structured-data";
import { CTABanner } from "@/components/cta-banner";
import { ServiceIcon } from "@/components/service-icon";

export const metadata: Metadata = {
  title: `Pool Cleaning Services in Riverside CA | ${siteConfig.brand}`,
  description: `Professional pool cleaning and maintenance services in Riverside CA. Weekly cleaning, green pool cleanup, equipment repair, chemical balancing and more. Serving all of ${siteConfig.county}.`,
  alternates: {
    canonical: `https://${siteConfig.domain}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
      />

      <section className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Pool Cleaning Services in Riverside, CA
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              From weekly maintenance to emergency green pool recovery,{" "}
              {siteConfig.brand} provides comprehensive pool care for homeowners
              across Riverside and {siteConfig.county}. Licensed, insured and
              trusted by {siteConfig.poolsCleaned} local pool owners.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-blue-300"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                  {service.name}
                </h2>
                <p className="mt-2 text-gray-600">{service.shortDesc}</p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-blue-600">
                  Learn more
                  <svg
                    className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Why Riverside Pool Owners Choose Us
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div>
              <div className="text-4xl font-bold text-blue-600">
                {siteConfig.poolsCleaned}
              </div>
              <p className="mt-2 text-gray-600">Pools serviced in Riverside</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">
                {siteConfig.rating}/5
              </div>
              <p className="mt-2 text-gray-600">
                Average rating from {siteConfig.reviewCount} reviews
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600">
                100%
              </div>
              <p className="mt-2 text-gray-600">
                Satisfaction Guaranteed
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

import type { Metadata } from "next";

import { Phone, ShieldCheck, CalendarCheck, Star, Users } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { FAQSchema, BreadcrumbSchema } from "@/components/structured-data";
import { LeadForm } from "@/components/lead-form";

const quoteFaqs = [
  {
    question: "Is the quote really free with no obligation?",
    answer:
      "Yes. Our quotes are 100% free with absolutely no obligation. We will assess your pool needs and provide a detailed quote. There is no pressure to sign up and no hidden fees.",
  },
  {
    question: "How quickly will I hear back after requesting a quote?",
    answer:
      "A pool service specialist will contact you within 2 hours during business hours (Monday through Saturday, 7 AM to 6 PM). Requests submitted outside business hours will receive a response first thing the next business day.",
  },
  {
    question: "What information do you need to provide an accurate quote?",
    answer:
      "We just need your name, phone number and pool address to get started. Knowing the approximate pool size, current condition and the service you are interested in helps us provide the most accurate quote possible.",
  },
  {
    question: "Do you offer service outside of Riverside?",
    answer: `We serve all of ${siteConfig.city} and surrounding areas within ${siteConfig.serviceRadius} including ${siteConfig.nearbyAreas.slice(0, 5).join(", ")} and more. Submit a quote request and we will confirm if your location is in our service area.`,
  },
];

export const metadata: Metadata = {
  title: `Free Pool Cleaning Quote in Riverside CA | ${siteConfig.brand}`,
  description: `Get a free no-obligation pool cleaning quote in Riverside CA. Same week service available. ${siteConfig.poolsCleaned} pools serviced, ${siteConfig.rating}-star rating. Call ${siteConfig.phone} or submit your request online.`,
  alternates: {
    canonical: `https://${siteConfig.domain}/free-quote`,
  },
};

export default function FreeQuotePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Free Quote", href: "/free-quote" },
        ]}
      />
      <FAQSchema faqs={quoteFaqs} />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column - Copy */}
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                Get Your Free Pool Service Quote in Riverside, CA
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-gray-600">
                Whether you need weekly pool cleaning, a one-time deep clean or
                emergency green pool treatment, we provide fast and honest quotes
                for homeowners across Riverside. Fill out the form and a pool
                service specialist will contact you within 2 hours with a
                customized quote — no obligation, no pressure.
              </p>

              {/* Trust Signals */}
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      Licensed &amp; Insured
                    </p>
                    <p className="text-sm text-gray-500">
                      Full California coverage
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarCheck className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      Same Week Service
                    </p>
                    <p className="text-sm text-gray-500">
                      Fast scheduling available
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {siteConfig.poolsCleaned} Pools Serviced
                    </p>
                    <p className="text-sm text-gray-500">
                      Trusted across Riverside County
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Star className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {siteConfig.rating}-Star Rating
                    </p>
                    <p className="text-sm text-gray-500">
                      {siteConfig.reviewCount} verified reviews
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone CTA */}
              <div className="mt-10 rounded-lg border border-blue-100 bg-blue-50 p-6">
                <p className="font-semibold text-gray-900">
                  Prefer to call? Speak with a pool specialist now.
                </p>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="mt-2 inline-flex items-center gap-2 text-2xl font-bold text-blue-700 hover:text-blue-900"
                >
                  <Phone className="h-6 w-6" />
                  {siteConfig.phone}
                </a>
                <p className="mt-1 text-sm text-gray-500">
                  Monday &ndash; Saturday, 7 AM &ndash; 6 PM
                </p>
              </div>
            </div>

            {/* Right Column - Form */}
            <div>
              <LeadForm source="free-quote" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t bg-gray-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            Common Questions About Getting a Quote
          </h2>
          <div className="mt-10 space-y-6">
            {quoteFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-lg border bg-white p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>
                <p className="mt-2 leading-relaxed text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

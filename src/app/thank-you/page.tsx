import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: `Thank You | ${siteConfig.brand}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-2xl px-4 text-center">
        {/* Confirmation Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-gray-900">
          Thank You! We&apos;ll Be in Touch Soon
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-600">
          Your quote request has been received. A pool service specialist will
          contact you within 2 hours during business hours to discuss your pool
          needs and provide a free customized quote.
        </p>

        {/* What to Expect */}
        <div className="mt-12 rounded-xl border bg-gray-50 p-8 text-left">
          <h2 className="text-xl font-bold text-gray-900">
            What Happens Next
          </h2>
          <ul className="mt-6 space-y-5">
            <li className="flex items-start gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  We review your request
                </p>
                <p className="text-gray-600">
                  A pool specialist reviews the details you submitted and
                  prepares a personalized quote for your pool.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  We contact you within 2 hours
                </p>
                <p className="text-gray-600">
                  Expect a call or text from our team to discuss your pool
                  service needs and answer any questions.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Service starts same week
                </p>
                <p className="text-gray-600">
                  Once you approve the quote, we can typically begin service the
                  same week for most Riverside locations.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Call Sooner */}
        <div className="mt-10 rounded-lg border border-blue-100 bg-blue-50 p-6">
          <div className="flex items-center justify-center gap-2 text-gray-700">
            <Clock className="h-5 w-5" />
            <p className="font-medium">
              Need help sooner? Call us directly.
            </p>
          </div>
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

        {/* Navigation Links */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/services" className="inline-flex items-center gap-2">
              View Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/blog" className="inline-flex items-center gap-2">
              Read Our Pool Care Blog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

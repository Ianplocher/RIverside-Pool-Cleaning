import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { FAQSchema, BreadcrumbSchema } from "@/components/structured-data";
import { LeadForm } from "@/components/lead-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: `Pool Cleaning FAQ - Riverside CA | ${siteConfig.brand}`,
  description: `Answers to the most common pool cleaning and maintenance questions for Riverside CA homeowners. Costs, service frequency, green pool fixes, chemical care and more.`,
  alternates: {
    canonical: `https://${siteConfig.domain}/faq`,
  },
};

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "FAQ", href: "/faq" },
        ]}
      />
      <FAQSchema faqs={[...siteConfig.faqs]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Pool Cleaning FAQ &mdash; Riverside, CA
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Get answers to the questions Riverside pool owners ask most. From
            pricing and service frequency to green pool treatment and equipment
            repair, we cover everything you need to know about keeping your pool
            in top shape.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <Accordion type="single" collapsible className="w-full">
            {siteConfig.faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA + Lead Form */}
      <section className="border-t bg-gray-50 py-16">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
            Still Have Questions? Get a Free Quote
          </h2>
          <p className="mt-4 text-center text-lg text-gray-600">
            Submit your information below and a Riverside pool specialist will
            answer any questions and provide a free no-obligation quote.
          </p>
          <div className="mt-8">
            <LeadForm source="faq" />
          </div>
        </div>
      </section>
    </>
  );
}

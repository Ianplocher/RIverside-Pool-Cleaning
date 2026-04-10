import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { BreadcrumbSchema } from "@/components/structured-data";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brand}`,
  description: `Privacy policy for ${siteConfig.brand}. Learn how we collect, use and protect your personal information when you use our website and services.`,
  alternates: {
    canonical: `https://${siteConfig.domain}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Last updated: April 9, 2026
          </p>

          <div className="prose prose-gray mt-10 max-w-none">
            <p>
              {siteConfig.brand} (&quot;we,&quot; &quot;us,&quot; or
              &quot;our&quot;) operates the website{" "}
              <strong>{siteConfig.domain}</strong> (the &quot;Site&quot;). This
              Privacy Policy explains how we collect, use, disclose and
              safeguard your information when you visit our Site or submit
              information through our contact and quote request forms. Please
              read this policy carefully. By using the Site you agree to the
              practices described in this Privacy Policy.
            </p>

            <h2>Information We Collect</h2>
            <p>
              We collect personal information that you voluntarily provide to us
              when you request a free quote or otherwise contact us through the
              Site. This information may include:
            </p>
            <ul>
              <li>
                <strong>Name</strong> &mdash; so we can address you personally
                and associate the quote with your account.
              </li>
              <li>
                <strong>Phone number</strong> &mdash; so our pool service
                specialists can contact you to discuss your quote and schedule
                service.
              </li>
              <li>
                <strong>Email address</strong> &mdash; so we can send your quote
                details and follow up on your service request.
              </li>
              <li>
                <strong>Pool or property address</strong> &mdash; so we can
                confirm your location is within our service area and provide an
                accurate quote.
              </li>
              <li>
                <strong>Service details and messages</strong> &mdash; any
                additional information you provide about your pool condition or
                service needs.
              </li>
            </ul>
            <p>
              We do not collect sensitive personal information such as Social
              Security numbers, financial account numbers or payment card
              details through our website forms.
            </p>

            <h2>How We Use Your Information</h2>
            <p>
              We use the personal information we collect for the following
              purposes:
            </p>
            <ul>
              <li>
                To respond to your quote request and provide you with pool
                service pricing and information.
              </li>
              <li>
                To contact you by phone, text message or email regarding your
                service inquiry.
              </li>
              <li>
                To schedule and deliver pool cleaning and maintenance services.
              </li>
              <li>
                To send occasional service reminders or follow-ups related to
                your inquiry. We do not send unsolicited marketing email.
              </li>
              <li>
                To improve our website and customer experience.
              </li>
            </ul>

            <h2>Form Processing</h2>
            <p>
              Quote request forms on this Site are processed through Formspree,
              a third-party form handling service. When you submit a form,
              your information is transmitted securely to Formspree and then
              forwarded to us via email. Formspree processes data in accordance
              with their own privacy policy. We encourage you to review{" "}
              <a
                href="https://formspree.io/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline"
              >
                Formspree&apos;s privacy policy
              </a>{" "}
              for additional information on how they handle submitted data.
            </p>

            <h2>Information Sharing and Disclosure</h2>
            <p>
              We do not sell, trade, rent or otherwise share your personal
              information with third parties for their marketing purposes. We
              may share your information only in the following limited
              circumstances:
            </p>
            <ul>
              <li>
                <strong>Service providers</strong> &mdash; We may share
                information with trusted service providers who assist us in
                operating our website and delivering services (such as Formspree
                for form processing). These providers are contractually
                obligated to keep your information confidential.
              </li>
              <li>
                <strong>Legal requirements</strong> &mdash; We may disclose your
                information if required to do so by law or in response to valid
                legal process such as a court order or subpoena.
              </li>
              <li>
                <strong>Business transfers</strong> &mdash; In the event of a
                merger, acquisition or sale of business assets, your information
                may be transferred as part of that transaction.
              </li>
            </ul>

            <h2>Cookies and Analytics</h2>
            <p>
              Our Site may use cookies and similar tracking technologies for
              analytics purposes only. These cookies help us understand how
              visitors use our Site so we can improve the user experience. We
              use analytics tools (such as Google Analytics) that may collect
              anonymized data about your browsing behavior including pages
              visited, time on site and referral sources. These analytics tools
              use cookies to collect information in an anonymous form and do not
              identify individual visitors.
            </p>
            <p>
              You can control cookie settings through your browser preferences.
              Disabling cookies may affect certain Site functionality but will
              not prevent you from using the Site.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement reasonable administrative, technical and physical
              security measures to protect your personal information against
              unauthorized access, alteration, disclosure or destruction.
              However, no method of transmission over the internet or electronic
              storage is completely secure and we cannot guarantee absolute
              security.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary
              to fulfill the purposes for which it was collected, including to
              provide you with pool services, comply with our legal obligations
              and resolve any disputes.
            </p>

            <h2>California Privacy Rights (CCPA)</h2>
            <p>
              If you are a California resident, the California Consumer Privacy
              Act (CCPA) provides you with specific rights regarding your
              personal information:
            </p>
            <ul>
              <li>
                <strong>Right to know</strong> &mdash; You have the right to
                request that we disclose the categories and specific pieces of
                personal information we have collected about you.
              </li>
              <li>
                <strong>Right to delete</strong> &mdash; You have the right to
                request that we delete the personal information we have
                collected from you, subject to certain exceptions.
              </li>
              <li>
                <strong>Right to opt out of sale</strong> &mdash; We do not sell
                personal information. No opt-out action is required on your
                part.
              </li>
              <li>
                <strong>Right to non-discrimination</strong> &mdash; We will not
                discriminate against you for exercising any of your CCPA rights.
              </li>
            </ul>
            <p>
              To exercise any of these rights please contact us using the
              information provided below. We will respond to verifiable requests
              within 45 days as required by law.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites. We are not
              responsible for the privacy practices or content of those sites.
              We encourage you to review the privacy policy of any third-party
              site you visit.
            </p>

            <h2>Children&apos;s Privacy</h2>
            <p>
              Our Site is not directed to individuals under the age of 18. We do
              not knowingly collect personal information from children. If you
              believe we have inadvertently collected information from a child
              please contact us and we will promptly delete it.
            </p>

            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated &quot;Last
              updated&quot; date. Your continued use of the Site after changes
              are posted constitutes your acceptance of the revised policy.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or wish to
              exercise your California privacy rights, please contact us:
            </p>
            <ul>
              <li>
                <strong>Business:</strong> {siteConfig.brand}
              </li>
              <li>
                <strong>Email:</strong>{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-blue-700 underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="text-blue-700 underline"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <strong>Location:</strong> {siteConfig.city},{" "}
                {siteConfig.state} {siteConfig.zip}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

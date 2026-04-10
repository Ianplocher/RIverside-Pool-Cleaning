import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Col 1 - Brand */}
          <div>
            <h3 className="text-xl font-bold">{siteConfig.brand}</h3>
            <p className="mt-2 text-sm text-white/70">{siteConfig.tagline}</p>
            <div className="mt-4 space-y-2 text-sm text-white/80">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {siteConfig.city}, {siteConfig.state} {siteConfig.zip}
              </p>
            </div>
          </div>

          {/* Col 2 - Services */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              {siteConfig.services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-white"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - Quick Links + Neighborhoods */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/free-quote" className="hover:text-white">
                  Free Quote
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-white">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Pool Care Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
            <h4 className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wider text-white/60">
              Neighborhoods
            </h4>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/60">
              {siteConfig.neighborhoods.map((n) => (
                <Link
                  key={n}
                  href={`/service-areas/${n.toLowerCase().replace(/\s+/g, "-")}`}
                  className="hover:text-white/90"
                >
                  {n}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          <p>
            Licensed and Insured | Serving {siteConfig.city}, {siteConfig.state}{" "}
            and Surrounding Areas
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} {siteConfig.brand}. All Rights
            Reserved. |{" "}
            <Link href="/privacy-policy" className="underline hover:text-white">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

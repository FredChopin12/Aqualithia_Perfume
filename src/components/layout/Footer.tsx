import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy text-silver/70">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <h3 className="font-serif text-2xl text-pearl mb-4 tracking-wider">
              AQUALITHIA
            </h3>
            <p className="text-sm leading-relaxed max-w-xs">
              {siteConfig.brandDescription}
            </p>
          </div>

          <div>
            <h4 className="text-gold text-xs tracking-[0.25em] uppercase mb-5 font-medium">
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs tracking-[0.25em] uppercase mb-5 font-medium">
              Contact
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`https://wa.me/${siteConfig.whatsapp.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Instagram
              </a>
              <a
                href={`mailto:${siteConfig.social.email}`}
                className="hover:text-gold transition-colors"
              >
                {siteConfig.social.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-silver/10 text-center text-xs text-silver/40">
          <p>
            &copy; {new Date().getFullYear()} AQUALITHIA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

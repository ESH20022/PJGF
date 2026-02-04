import Link from "next/link";
import { Phone, MapPin, Printer } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="font-serif text-lg font-semibold text-slate-100 mb-4">
              Phelps, Jenkins, Gibson & Fowler, L.L.P.
            </h3>
            <p className="text-sm leading-relaxed">
              One of West Alabama&apos;s largest and oldest law firms, provides a broad range of legal services to individual, corporate, and institutional clients statewide.
            </p>
            <p className="text-sm mt-4">
              The firm is large enough to offer diverse legal expertise yet small enough to be hands-on, with senior partners directly involved in a high percentage of cases.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-slate-100 mb-4">
              Office Hours
            </h3>
            <p className="text-sm">Monday – Friday</p>
            <p className="text-sm">8:00 AM – 5:00 PM</p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold text-slate-100 mb-4">
              Contact Us
            </h3>
            <address className="not-italic space-y-3">
              <p className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-gold" />
                <span>1201 Greensboro Avenue<br />Tuscaloosa, AL 35401</span>
              </p>
              <p className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 text-gold" />
                <a href="tel:2053455100" className="hover:text-gold transition-colors">
                  Phone: 205-345-5100
                </a>
              </p>
              <p className="flex items-start gap-2 text-sm">
                <Printer className="w-4 h-4 flex-shrink-0 mt-0.5 text-gold" />
                <span>Fax: 205-758-4394<br />Fax: 205-391-6663 [Title Services of Tuscaloosa]</span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2013-2026 Phelps, Jenkins, Gibson & Fowler - All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/disclaimer" className="hover:text-gold transition-colors">
              Disclaimer
            </Link>
            <Link href="/about-the-firm" className="hover:text-gold transition-colors">
              About the Firm
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

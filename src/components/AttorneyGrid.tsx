import Link from "next/link";
import { User } from "lucide-react";

const ATTORNEYS = [
  { name: "James J. Jenkins", href: "/james-j-jenkins" },
  { name: "J. Russell Gibson, III", href: "/j-russell-gibson-iii" },
  { name: "Randolph M. Fowler", href: "/randolph-m-fowler" },
  { name: "Farley A. Poellnitz", href: "/farley-a-poellnitz" },
  { name: "A. Courtney Crowder", href: "/a-courtney-crowder" },
  { name: "Bruce H. Henderson", href: "/bruce-h-henderson" },
  { name: "Stephen E. Snow", href: "/stephen-e-snow" },
  { name: "Betsy Ann Shields", href: "/betsy-ann-shields" },
  { name: "Krista B. Roach", href: "/krista-b-roach" },
];

export default function AttorneyGrid() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy mb-4">
            Our Counsel
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            The firm is comprised of experienced attorneys who have substantial expertise and legal experience in the areas of banking, business, industrial development, commercial, securities, real estate, health care law, employment, environment law and more.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ATTORNEYS.map((attorney) => (
            <Link
              key={attorney.name}
              href={attorney.href}
              className="group flex items-center gap-4 p-6 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-navy hover:border-navy transition-all duration-300"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-navy/10 flex items-center justify-center text-navy group-hover:bg-gold/20 group-hover:text-gold transition-colors duration-300">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-slate-100 transition-colors">
                  {attorney.name}
                </h3>
                <span className="text-sm text-slate-600 group-hover:text-slate-300 transition-colors">
                  View Profile →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

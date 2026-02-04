import Link from "next/link";
import { Scale } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Building background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-building.png')" }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-navy/60" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold/20 text-gold mb-6 md:mb-8">
          <Scale className="w-8 h-8 md:w-10 md:h-10" />
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-100 leading-tight mb-6">
          One of West Alabama&apos;s largest, and most experienced law firms.
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-8 md:mb-10 leading-relaxed">
          Phelps, Jenkins, Gibson & Fowler, L.L.P. represents clients in individual, corporate, and institutional cases statewide in issues concerning healthcare, employment discrimination, medical malpractice defense, automobile accidents, product liability, workers compensation, school law, family law, insurance law, real estate, local government law, and business, tax, and corporate-related litigation.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-navy bg-gold hover:bg-gold/90 transition-colors duration-200 rounded-lg shadow-lg hover:shadow-xl"
        >
          Schedule a Consultation
        </Link>
      </div>
    </section>
  );
}

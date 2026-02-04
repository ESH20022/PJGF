import Footer from "@/components/Footer";
import { Phone, MapPin, Printer } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-navy mb-8">
            Schedule a Consultation
          </h1>
          <p className="text-lg text-slate-600 mb-8">
            Contact Phelps, Jenkins, Gibson & Fowler, L.L.P. to schedule a consultation. Our experienced attorneys are ready to assist you with your legal needs.
          </p>
          <div className="space-y-4">
            <p className="flex items-center gap-3 text-slate-700">
              <MapPin className="w-5 h-5 text-gold" />
              1201 Greensboro Avenue, Tuscaloosa, AL 35401
            </p>
            <p className="flex items-center gap-3 text-slate-700">
              <Phone className="w-5 h-5 text-gold" />
              <a href="tel:2053455100" className="hover:text-gold">
                Phone: 205-345-5100
              </a>
            </p>
            <p className="flex items-start gap-3 text-slate-700">
              <Printer className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <span>Fax: 205-758-4394<br />Fax: 205-391-6663 [Title Services of Tuscaloosa]</span>
            </p>
            <p className="text-sm text-slate-500 mt-4">
              Office Hours: Monday – Friday, 8:00 AM – 5:00 PM
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

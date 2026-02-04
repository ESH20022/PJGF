import { Home, Shield, Search, RefreshCw } from "lucide-react";

export default function TitleServices() {
  return (
    <section className="py-16 md:py-24 bg-amber-50/80 border-y border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy mb-4">
              Real Estate & Title Services
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Phelps Jenkins Gibson Fowler provides real estate and title services through its company, Title Services of Tuscaloosa, Inc., assisting owners and mortgagees with real property interests, closings, and insurance.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Established in 1992, Title Services of Tuscaloosa has a reputation for honest, thorough and accurate service.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex gap-4 p-4 rounded-lg bg-white/80 border border-amber-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-navy">Insurance Policies</h3>
                <p className="text-sm text-slate-600">
                  For owners and mortgagees for real property interests
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-lg bg-white/80 border border-amber-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-navy">Real Estate Closings</h3>
                <p className="text-sm text-slate-600">
                  Throughout West Alabama including Tuscaloosa, Pickens, Greene, Bibb, Hale, Walker, Fayette, Dallas, Sumter and Perry Counties
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-lg bg-white/80 border border-amber-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-navy">1031 Tax Deferred Exchange</h3>
                <p className="text-sm text-slate-600">
                  Tax relief from capital gains for real estate investors and business property owners
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4 rounded-lg bg-white/80 border border-amber-100">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-navy">O&E Reports & Lien Searches</h3>
                <p className="text-sm text-slate-600">
                  Ownership and encumbrance reports; lien searches for current owner record title information
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

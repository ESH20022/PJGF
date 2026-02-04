import {
  Briefcase,
  Car,
  Building2,
  Shield,
  Home,
  Landmark,
  Heart,
  Factory,
  FileText,
} from "lucide-react";

const PRACTICE_AREAS = [
  {
    title: "Employment Discrimination",
    icon: Briefcase,
    description: "Protecting your rights in the workplace.",
  },
  {
    title: "Medical Malpractice Defense",
    icon: Shield,
    description: "Comprehensive defense representation.",
  },
  {
    title: "Motor Vehicle Accidents",
    icon: Car,
    description: "Automobile accident litigation.",
  },
  {
    title: "Product Liability",
    icon: Factory,
    description: "Product defect and liability matters.",
  },
  {
    title: "Workers Compensation",
    icon: Briefcase,
    description: "Workplace injury claims.",
  },
  {
    title: "School Law",
    icon: Building2,
    description: "Education law and institutional matters.",
  },
  {
    title: "Family Law",
    icon: Heart,
    description: "Family and domestic relations.",
  },
  {
    title: "Insurance Law",
    icon: Shield,
    description: "Insurance coverage and claims.",
  },
  {
    title: "Real Estate",
    icon: Home,
    description: "Real property transactions and disputes.",
  },
  {
    title: "Local Government Law",
    icon: Landmark,
    description: "Municipal and governmental affairs.",
  },
  {
    title: "Business, Tax & Corporate Litigation",
    icon: FileText,
    description: "Corporate and tax-related litigation.",
  },
];

export default function PracticeAreas() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-navy mb-4">
            Legal Expertise
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Phelps Jenkins Gibson & Fowler provides legal expertise in many different areas including employment discrimination, medical malpractice defense, motor vehicle accidents, product liability, workers compensation, school law, family law, insurance law, real estate, local government law, and business, tax, and corporate-related litigation matters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRACTICE_AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-gold/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-navy/5 flex items-center justify-center text-navy group-hover:bg-gold/20 group-hover:text-gold transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-navy transition-colors">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{area.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

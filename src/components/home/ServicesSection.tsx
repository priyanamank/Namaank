import { Link } from "react-router-dom";
import { ArrowRight, PencilLine, Baby, Gem, CalendarDays, CaseSensitive } from "lucide-react";
import { pricing, formatINR } from "@/config/pricing";
import SectionHeading from "./SectionHeading";

const services = [
  { icon: CaseSensitive, title: "Name Check", text: "Know if your current name aligns with numerology.", price: pricing.nameCorrection.nameCheck, to: "/services/name-correction" },
  { icon: PencilLine, title: "Name Correction", text: "Get suitable spelling suggestions.", price: pricing.nameCorrection.standard, to: "/services/name-correction" },
  { icon: Baby, title: "Perfect Baby Name", text: "Find meaningful names for your child.", price: pricing.baby.perfectName, to: "/services/baby-name" },
  { icon: Gem, title: "Complete Baby Blueprint", text: "Get a detailed report with multiple options.", price: pricing.baby.blueprint, to: "/services/baby-name#plans" },
  { icon: CalendarDays, title: "C-Section Date Guidance", text: "Explore numerology-based date and time options.", price: pricing.baby.cSectionComplete, to: "/services/csection-dates" },
];

const ServicesSection = () => (
  <section id="services" className="pt-6 pb-14 scroll-mt-24">
    <div className="section-container">
      <SectionHeading title="Our Services" subtitle="Choose from our expert numerology services" icon />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {services.map(({ icon: Icon, title, text, price, to }) => (
          <Link key={title} to={to} className="group flex flex-col overflow-hidden rounded-xl border border-accent/50 bg-secondary text-center text-white shadow-lg transition-transform hover:-translate-y-1">
            <div className="flex h-36 items-center justify-center bg-[radial-gradient(circle_at_50%_60%,#8A62B8,#2B155C_70%)]">
              <Icon className="h-16 w-16 text-amber-light" strokeWidth={1.2} />
            </div>
            <div className="flex flex-1 flex-col items-center px-4 py-5">
              <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 flex-1 text-sm text-white/80">{text}</p>
              <span className="mt-3 text-sm text-amber-light">Starting at {formatINR(price)}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber px-4 py-1.5 text-xs font-semibold group-hover:bg-amber group-hover:text-accent-foreground">
                Explore Service <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;

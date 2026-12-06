import Layout from "@/components/layout/Layout";
import SEOHead from "@/components/SEOHead";
import { Link } from "react-router-dom";
import { ArrowRight, ScrollText, Baby, CalendarDays, Heart, Sparkles, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import teamIcon from "@/assets/namank-icon.png";
import { brand } from "@/config/brand";

const services = [
  { icon: ScrollText, title: "Name Check & Correction", text: "Find out whether your name aligns with your birth numbers, and get suitable spelling options if a change helps.", to: "/services/name-correction" },
  { icon: Baby, title: "Baby Name Reports", text: "Meaningful baby name options matched to your child's birth details, explained clearly.", to: "/services/baby-name" },
  { icon: CalendarDays, title: "C-Section Date Guidance", text: "Numerology-based date and time options to discuss with your doctor.", to: "/services/csection-dates" },
];

const values = [
  { icon: Heart, title: "Personalised", desc: "Every report is based on your own name and date of birth, never a generic template." },
  { icon: Sparkles, title: "Clear & Simple", desc: "We explain what the numbers mean in everyday language you can act on." },
  { icon: ShieldCheck, title: "Private & Secure", desc: "Your details are used only to prepare your report, and payments are handled securely by Razorpay." },
];

const About = () => (
  <Layout>
    <SEOHead title="About Namaank" description="Namaank is a numerology guidance service for names, babies and important dates, explained in clear, simple language." canonical="/about" />

    <section className="bg-gradient-to-br from-[#EDE6FA] via-[#F6F1FC] to-[#FBF8F3] py-14 md:py-20">
      <div className="section-container grid gap-8 md:grid-cols-[1.3fr_1fr] items-center">
        <div className="text-center md:text-left">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">Our Story</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary leading-tight">About {brand.name}</h1>
          <p className="mt-4 text-base md:text-lg text-foreground/80 max-w-xl mx-auto md:mx-0">
            {brand.name} brings numerology guidance together with simple, easy-to-follow reports &mdash; for your name, your baby and your important dates.
          </p>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
            Explore Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex justify-center">
          <img src={teamIcon} alt={`${brand.name} logo`} className="w-48 md:w-64 drop-shadow-[0_12px_24px_rgba(53,42,148,0.25)]" />
        </div>
      </div>
    </section>

    <section className="py-14 md:py-16">
      <div className="section-container">
        <SectionHeading title="What We Do" subtitle="Three focused services, each delivered as a clear PDF report on your email." />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text, to }) => (
            <Link key={title} to={to} className="group rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
              <Icon className="w-8 h-8 text-primary mb-3" strokeWidth={1.6} />
              <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">Know More <ArrowRight className="w-4 h-4" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="py-14 md:py-16 bg-muted/60">
      <div className="section-container">
        <SectionHeading title="How We Work" />
        <div className="grid gap-5 md:grid-cols-3 max-w-5xl mx-auto">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6 text-center">
              <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10"><Icon className="w-6 h-6 text-primary" /></span>
              <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-14 md:py-16">
      <div className="section-container">
        <div className="rounded-3xl bg-gradient-to-r from-secondary via-primary to-secondary px-6 py-10 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">Ready to begin?</h2>
          <p className="mt-2 text-sm text-primary-foreground/80">Start with a Name Check, or talk to us first.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/services/name-correction" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/90 transition-colors">Check Your Name <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/contact" className="inline-flex items-center px-6 py-2.5 rounded-full border border-accent text-primary-foreground text-sm font-semibold hover:bg-accent/15 transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;

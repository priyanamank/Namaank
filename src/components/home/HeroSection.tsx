import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const btn = "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold transition-colors";

/** Numbers 1–9 on a wheel around a lotus. */
const Wheel = () => (
  <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-[460px]" aria-hidden="true">
    <defs>
      <radialGradient id="glow"><stop offset="0" stopColor="#FFD38A" stopOpacity=".75" /><stop offset="1" stopColor="#FFD38A" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx="200" cy="220" r="130" fill="url(#glow)" />
    <g fill="none" stroke="#E9BC73" strokeOpacity=".45">
      <circle cx="200" cy="200" r="190" /><circle cx="200" cy="200" r="132" /><circle cx="200" cy="200" r="124" strokeDasharray="2 7" />
    </g>
    <g fill="#F2CB85" fontSize="38" textAnchor="middle" dominantBaseline="central" className="font-display">
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i * 40 * Math.PI) / 180;
        return <text key={i} x={200 + 161 * Math.sin(a)} y={200 - 161 * Math.cos(a)}>{i + 1}</text>;
      })}
    </g>
    <path d="M200 90V250" stroke="#FFE4B0" strokeWidth="1.5" />
    <g fill="#E7C6E8" fillOpacity=".85" stroke="#FFDDA0" strokeWidth="1.5">
      {[-75, 75, -50, 50, -25, 25, 0].map((r) => (
        <path key={r} d="M200 285C168 250 172 215 200 180C228 215 232 250 200 285Z" transform={`rotate(${r} 200 285)`} />
      ))}
    </g>
  </svg>
);

const HeroSection = () => (
  <section className="relative overflow-hidden gradient-hero text-white">
    <div className="section-container grid items-center gap-8 pt-12 pb-24 lg:grid-cols-2 md:pb-28">
      <div className="text-center lg:text-left">
        <p className="text-sm font-medium text-amber">Discover the power of your name</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.12] text-white">
          Your Name.<br />Your Numbers.<br />Your Destiny.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-white/85 lg:mx-0">
          Discover the power of numerology and find a name that aligns with your identity, aspirations and life's journey.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <a href="#services" className={`${btn} bg-amber text-accent-foreground hover:bg-amber-light`}>Explore Our Services <ArrowRight className="h-4 w-4" /></a>
          <Link to="/contact" className={`${btn} border border-amber text-white hover:bg-white/10`}>Book a Consultation</Link>
        </div>
      </div>
      <Wheel />
    </div>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-12 w-full text-background md:h-16" aria-hidden="true">
      <path d="M0 80V20Q330 85 760 45T1440 10V80Z" fill="currentColor" />
    </svg>
  </section>
);

export default HeroSection;

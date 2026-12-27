const PageBanner = ({ title, subtitle, mark = "❁" }: { title: string; subtitle: string; mark?: string }) => (
  <section className="relative overflow-hidden gradient-hero text-white">
    <div className="section-container flex items-center justify-between gap-6 pt-12 pb-16 md:pt-16 md:pb-20">
      <div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-white">{title}</h1>
        <p className="mt-3 max-w-xl text-white/85">{subtitle}</p>
      </div>
      <span aria-hidden="true" className="hidden sm:block font-display text-8xl md:text-9xl text-amber drop-shadow-[0_0_30px_hsl(var(--amber))]">{mark}</span>
    </div>
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-8 w-full text-background" aria-hidden="true">
      <path d="M0 60V15Q360 65 760 35T1440 5V60Z" fill="currentColor" />
    </svg>
  </section>
);

export default PageBanner;

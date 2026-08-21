import BookingForm from "@/components/BookingForm";

const SERVICES = [
  {
    title: "Roof repair",
    detail: "Leaks, storm damage, and missing shingles fixed fast, with a clear diagnosis before we touch anything.",
  },
  {
    title: "Full replacement",
    detail: "Tear-off and re-roof for aging or failing roofs, with materials matched to your home and climate.",
  },
  {
    title: "New fitting",
    detail: "New builds, extensions, and outbuildings — roofing fitted to spec from the first course to the ridge.",
  },
  {
    title: "Gutters & fascia",
    detail: "Drainage that actually keeps water off your foundation, plus fascia and soffit repair.",
  },
];

const PROCESS = [
  { step: "01", title: "Inspection", detail: "We walk the roof and attic, photograph findings, and explain what we see in plain terms." },
  { step: "02", title: "Quote", detail: "A written estimate broken out by material and labor — no vague line items." },
  { step: "03", title: "Tear-off & prep", detail: "Old material removed, deck inspected and repaired, site protected." },
  { step: "04", title: "Install", detail: "Underlayment, flashing, and roofing material installed to manufacturer spec." },
  { step: "05", title: "Walkthrough", detail: "Final inspection with you present, plus warranty paperwork." },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-display text-lg font-semibold tracking-tight">
            Ridgeline <span className="text-copper">Roofing</span> &amp; Fitting
          </span>
          <nav className="hidden gap-8 font-mono text-xs uppercase tracking-wide text-slate sm:flex">
            <a href="#services" className="hover:text-ink">Services</a>
            <a href="#process" className="hover:text-ink">Process</a>
            <a href="#book" className="hover:text-ink">Book</a>
          </nav>
          <a
            href="#book"
            className="rounded-md bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wide text-paper hover:bg-copper"
          >
            Book inspection
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="shingle-texture-light pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="font-mono text-xs uppercase tracking-widest text-copper-bright">
            Licensed &amp; insured · Serving the local area
          </p>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            Roofs fitted and repaired by people who climb up and check.
          </h1>
          <p className="mt-6 max-w-xl text-base text-parchment/90 sm:text-lg">
            Ridgeline handles inspections, repairs, full replacements, and new-build fitting.
            Straight answers, written quotes, and a crew that shows up when they say they will.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#book"
              className="rounded-md bg-copper px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper hover:bg-copper-bright"
            >
              Book a free inspection
            </a>
            <a
              href="#services"
              className="rounded-md border border-paper/30 px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper hover:border-paper"
            >
              See services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-copper">What we do</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Four jobs. Done properly.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-lg border border-ink/10 bg-white/60 p-6">
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="border-y border-ink/10 bg-parchment/60">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-copper">How a job runs</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The same five steps, every time.
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-5">
            {PROCESS.map((p) => (
              <li key={p.step}>
                <span className="font-mono text-sm text-copper">{p.step}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate">{p.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="mx-auto max-w-3xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-copper">Book an appointment</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Tell us about the roof.
        </h2>
        <p className="mt-3 text-slate">
          Submit your details and we&apos;ll call to confirm a time. No obligation.
        </p>
        <div className="mt-10">
          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-ink/10 bg-ink text-parchment/80">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-base font-semibold text-paper">
              Ridgeline Roofing &amp; Fitting
            </span>
            <span className="font-mono text-xs uppercase tracking-wide">
              (555) 010-2938 · info@ridgelineroofing.example
            </span>
          </div>
          <p className="mt-6 text-xs text-parchment/50">
            Sample site for testing — replace placeholder name, contact details, and copy before going live.
          </p>
        </div>
      </footer>
    </div>
  );
}

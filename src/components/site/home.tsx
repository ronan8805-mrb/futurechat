import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";
import { HeroCanvas } from "@/components/site/hero-canvas";
import {
  industries,
  labelParts,
  languages,
  laundryFacts,
  laundryStack,
  plans,
  sampleCall,
  sampleScans,
  services,
  steps,
  trades,
} from "@/components/site/content";
import { cn } from "@/lib/cn";
import { useFocus, type StudioFocus } from "@/lib/focus";

const tap = "transition-transform duration-150 ease-out active:not-disabled:scale-[0.96]";

const primaryBtn = cn(
  tap,
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-signal px-5 text-sm font-semibold text-signal-ink",
);

const ghostBtn = cn(
  tap,
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-fg hover:border-muted",
);

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7 text-fg", className)} aria-hidden>
      <circle cx="16" cy="16" r="11.25" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="16" cy="16" r="2.3" className="fill-signal" />
      <path d="M16 3.2v3.2M16 25.6V28.8" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function DublinClock() {
  const [label, setLabel] = useState("DUB —:—");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IE", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Europe/Dublin",
      }).format(new Date());
    const tick = () => setLabel(`DUB ${format()}`);
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{label}</span>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#studio", label: "Studio" },
    { href: "#ansr", label: "ANSR" },
    { href: "#laundry", label: "LaundryTrack" },
    { href: "#brief", label: "Brief" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <Mark />
          <span className="font-display text-sm font-semibold tracking-tight">FUTURECHAT</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Page">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted hover:text-fg">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <p className="hidden text-xs tracking-widest text-muted uppercase sm:block">
            <DublinClock />
          </p>
          <a className={cn(primaryBtn, "hidden sm:inline-flex")} href="#brief">
            Write a brief
          </a>
          <button
            type="button"
            className={cn(tap, "grid size-11 place-items-center rounded-full border border-line md:hidden")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="relative grid size-5 place-items-center">
              <Menu
                className={cn(
                  "col-start-1 row-start-1 size-5 transition-[opacity,filter,scale] duration-300 ease-out",
                  open ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none",
                )}
              />
              <X
                className={cn(
                  "col-start-1 row-start-1 size-5 transition-[opacity,filter,scale] duration-300 ease-out",
                  open ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]",
                )}
              />
            </span>
          </button>
        </div>
      </div>
      <div
        id="mobile-nav"
        className={cn(
          "border-line transition-all duration-200 ease-out md:hidden",
          open ? "max-h-96 overflow-hidden border-t" : "max-h-0 overflow-hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-3" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center text-base text-fg"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a className={cn(primaryBtn, "mt-2")} href="#brief">
              Write a brief
            </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <HeroCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent lg:bg-gradient-to-r lg:from-bg lg:via-bg/75 lg:to-transparent" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pt-28 pb-14 sm:px-8 lg:justify-center lg:pb-24">
        <div className="max-w-xl">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-medium tracking-widest text-muted uppercase">
            <span className="size-1.5 rounded-full bg-signal motion-safe:animate-pulse" />
            Irish software · Dublin
          </p>
          <h1 className="font-display text-5xl leading-none font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            The phone, and the floor.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted">
            Futurechat builds the software a business actually runs on. ANSR picks up the call.
            LaundryTrack follows every garment from the laundry to the factory and back.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className={primaryBtn} href="#studio">
              See the work
            </a>
            <a className={ghostBtn} href="#laundry">
              LaundryTrack
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Languages() {
  const [active, setActive] = useState(0);
  const current = languages[active] ?? languages[0];

  return (
    <section className="border-y border-line" aria-labelledby="languages-heading">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="languages-heading" className="font-display text-3xl font-semibold tracking-tight text-balance">
              {current.word}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {current.tongue} · a few of the twenty-five. ANSR picks up in the language they rang in.
            </p>
          </div>
          <ul className="flex max-w-xl flex-wrap gap-2">
            {languages.map((language, index) => {
              const selected = index === active;
              return (
                <li key={language.word}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                    className={cn(
                      tap,
                      "min-h-11 rounded-full border px-3 text-sm",
                      selected
                        ? "border-signal bg-signal text-signal-ink"
                        : "border-line text-muted hover:text-fg",
                    )}
                  >
                    {language.word}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Studio() {
  const setFocus = useFocus((s) => s.setFocus);

  return (
    <section id="studio" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-medium tracking-widest text-signal uppercase">01 — Studio</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl lg:col-span-7">
            Two systems in the field. The studio still building.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted lg:col-span-5 lg:pt-2">
            Futurechat is an Irish software company. ANSR is the voice on the phone. LaundryTrack
            is the count on any laundry floor that sends garments out and needs them back. If the work doesn’t fit
            either, we build the one that does.
          </p>
        </div>
        <ul className="mt-14 grid gap-px bg-line sm:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="bg-bg">
              <a
                href={service.href}
                target={service.external ? "_blank" : undefined}
                rel={service.external ? "noreferrer" : undefined}
                className="group flex h-full flex-col p-6 transition-colors hover:bg-surface sm:p-8"
                onMouseEnter={() => setFocus(service.id)}
                onMouseLeave={() => setFocus("idle")}
                onFocus={() => setFocus(service.id)}
                onBlur={() => setFocus("idle")}
              >
                <p className="text-xs tracking-widest text-muted uppercase">{service.kicker}</p>
                <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight">{service.name}</h3>
                <p className="mt-3 text-fg">{service.line}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.body}</p>
                <p className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-signal">
                  {service.meta}
                  <ArrowUpRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PlayGlyph({ playing }: { playing: boolean }) {
  return (
    <span className="relative grid size-4 place-items-center">
      <Play
        className={cn(
          "col-start-1 row-start-1 size-4 transition-[opacity,filter,scale] duration-300 ease-out",
          playing ? "scale-[0.25] opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-none",
        )}
        aria-hidden
      />
      <Pause
        className={cn(
          "col-start-1 row-start-1 size-4 transition-[opacity,filter,scale] duration-300 ease-out",
          playing ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]",
        )}
        aria-hidden
      />
    </span>
  );
}

function CallDemo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const done = step >= sampleCall.length - 1;

  useEffect(() => {
    if (!playing) return;
    if (done) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((value) => value + 1), 2200);
    return () => window.clearTimeout(id);
  }, [playing, step, done]);

  const visible = sampleCall.slice(0, step + 1);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Sample · not a live line</p>
          <p className="mt-1 text-sm font-medium">Marion Square Dental</p>
        </div>
        <div className="flex items-end gap-1" aria-hidden>
          {Array.from({ length: 9 }, (_, index) => (
            <span
              key={index}
              className={cn(
                "w-1 origin-bottom rounded-full bg-signal",
                playing ? "eq-bar h-5" : "h-1.5",
              )}
            />
          ))}
        </div>
      </div>
      <div className="flex min-h-80 flex-col gap-3 px-4 py-5 sm:px-5" aria-live="polite">
        {visible.map((line, index) => (
          <div key={`${line.name}-${index}`} className={cn("max-w-[34rem]", line.who === "ansr" ? "self-start" : "self-end")}>
            <p className="mb-1 text-xs tracking-wide text-muted uppercase">{line.name}</p>
            <p
              className={cn(
                "rounded-2xl px-4 py-3 text-sm leading-relaxed",
                line.who === "ansr" ? "bg-bg text-fg" : "bg-signal text-signal-ink",
              )}
            >
              {line.text}
            </p>
          </div>
        ))}
        {done && !playing ? (
          <div className="mt-2 border border-line bg-bg p-4">
            <p className="text-xs tracking-widest text-signal uppercase">Brief</p>
            <p className="mt-2 font-medium">Aoife K. · emergency check-up</p>
            <p className="mt-1 text-sm text-muted">Today 16:40 · Dr Byrne · upper left · started after dinner</p>
            <p className="mt-3 text-sm text-fg">Sent to the desk. You keep working.</p>
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-line px-4 py-3 sm:px-5">
        <button
          type="button"
          className={ghostBtn}
          onClick={() => {
            if (done && !playing) {
              setStep(0);
              setPlaying(true);
              return;
            }
            setPlaying((value) => !value);
          }}
        >
          <PlayGlyph playing={playing && !done} />
          {playing && !done ? "Pause" : done ? "Replay the call" : "Play the call"}
        </button>
        <p className="text-xs text-muted">They rang. You were with a patient. Voicemail doesn’t book work.</p>
      </div>
    </div>
  );
}

function Ansr() {
  return (
    <section id="ansr" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-widest text-signal uppercase">02 — ANSR</p>
          <h2 className="mt-4 font-display text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">
            Missed calls leave. We don’t.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-muted">
            Built for desks that actually ring. It answers in 25 languages, books the job, and
            emails you the brief. A person on the phone costs a salary. This costs a night out.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            €99. €149. Minutes on top — about 6 cents once it picks up. No seats. No per user. The
            receptionist is the plan.
          </p>
          <ul className="mt-8 grid gap-px bg-line">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className={cn("p-5", plan.featured ? "bg-signal text-signal-ink" : "bg-bg text-fg")}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
                  <p className="tabular-nums">
                    <span className="font-display text-2xl font-semibold">{plan.price}</span>
                    <span className={cn("text-sm", plan.featured ? "text-signal-ink/80" : "text-muted")}>
                      {plan.period}
                    </span>
                  </p>
                </div>
                <p className={cn("mt-1 text-sm", plan.featured ? "text-signal-ink/80" : "text-muted")}>
                  {plan.note}
                </p>
                <ul className="mt-4 grid gap-1.5 text-sm">
                  {plan.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a className={primaryBtn} href="https://www.ansrmycall.com/trial" target="_blank" rel="noreferrer">
              Start the free night shift
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a className={ghostBtn} href="https://www.ansrmycall.com/pricing" target="_blank" rel="noreferrer">
              Full prices
            </a>
          </div>
        </div>
        <div className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start">
          <CallDemo />
        </div>
      </div>
    </section>
  );
}

function ScanDemo() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [outbound, setOutbound] = useState(false);
  const done = step >= sampleScans.length - 1;
  const visible = sampleScans.slice(0, step + 1);
  const counted = visible.filter((line) => line.tone === "ok").length;

  useEffect(() => {
    if (!playing) return;
    if (done) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((value) => value + 1), 1600);
    return () => window.clearTimeout(id);
  }, [playing, step, done]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div>
          <p className="text-xs tracking-widest text-muted uppercase">Sample batch · not the live floor</p>
          <p className="mt-1 text-sm font-medium">{outbound ? "Sending (OUT)" : "Receiving (IN)"}</p>
        </div>
        <div className="flex rounded-full border border-line p-1">
          <button
            type="button"
            aria-pressed={!outbound}
            className={cn(
              tap,
              "min-h-11 rounded-full px-3 text-sm",
              outbound ? "text-muted" : "bg-signal font-semibold text-signal-ink",
            )}
            onClick={() => setOutbound(false)}
          >
            In
          </button>
          <button
            type="button"
            aria-pressed={outbound}
            className={cn(
              tap,
              "min-h-11 rounded-full px-3 text-sm",
              outbound ? "bg-signal font-semibold text-signal-ink" : "text-muted",
            )}
            onClick={() => setOutbound(true)}
          >
            Out
          </button>
        </div>
      </div>
      <ul className="flex min-h-80 flex-col gap-2 px-4 py-5 sm:px-5" aria-live="polite">
        {visible.map((line, index) => (
          <li
            key={`${line.code}-${index}`}
            className={cn(
              "rounded-xl px-4 py-3",
              line.tone === "bad" ? "bg-fg text-bg" : line.tone === "warn" ? "bg-surface-2" : "bg-bg",
            )}
          >
            <p className="font-display text-sm font-semibold tracking-tight break-all">{line.code}</p>
            <p className={cn("mt-1 text-sm leading-relaxed", line.tone === "bad" ? "text-bg/80" : "text-muted")}>
              {line.tone === "ok"
                ? `Scanned ${outbound ? "OUT" : "IN"} at the laundry. ${line.text}`
                : line.text}
            </p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3 border-t border-line px-4 py-3 sm:px-5">
        <button
          type="button"
          className={ghostBtn}
          onClick={() => {
            if (done && !playing) {
              setStep(0);
              setPlaying(true);
              return;
            }
            setPlaying((value) => !value);
          }}
        >
          <PlayGlyph playing={playing && !done} />
          {playing && !done ? "Pause" : done ? "Scan again" : "Scan the load"}
        </button>
        <p className="text-xs text-muted">
          {done && !playing
            ? `${counted} counted. Complete the batch before the van leaves.`
            : "Direction first. Then the garment. Yellow and red get dealt with now."}
        </p>
      </div>
    </div>
  );
}

function Laundry() {
  return (
    <section id="laundry" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-medium tracking-widest text-signal uppercase">03 — LaundryTrack</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <h2 className="font-display text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl lg:col-span-7">
            One number. One garment. Counted once.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted lg:col-span-5">
            LaundryTrack follows every garment between a laundry and the factories it serves. Any
            company can run it. A heat-pressed label. A scan when it arrives. A scan when it leaves.
            The batch is what gets invoiced.
          </p>
        </div>

        <ol className="mt-10 flex flex-wrap gap-2" aria-label="How a label number is built">
          {labelParts.map((part) => (
            <li key={part.mean} className="min-w-28 flex-1 border border-line bg-surface px-4 py-3">
              <p className="font-display text-lg font-semibold tracking-tight">{part.code}</p>
              <p className="mt-1 text-xs tracking-widest text-muted uppercase">{part.mean}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">
          Jacket is JA. Coverall is CO. Sizes run XS to 5XL. White, red, green, grey. The same
          number is on the barcode, the QR code, and the print.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ul className="grid gap-px bg-line">
              {laundryFacts.map((fact) => (
                <li key={fact.title} className="bg-bg p-5">
                  <h3 className="font-display text-xl font-semibold">{fact.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{fact.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ScanDemo />
          </div>
        </div>

        <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {laundryStack.map((item) => (
            <li key={item.name} className="bg-bg p-5">
              <h3 className="font-medium">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.line}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-6 border border-line bg-surface p-6 sm:grid-cols-3 sm:p-8">
          <div>
            <p className="text-xs tracking-widest text-muted uppercase">Reports</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              By date, by batch, by garment. Received and sent, split by colour, type and size.
              Tap a box and every label number is there.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-widest text-muted uppercase">If it goes quiet</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Missing lists garments in use with no scan for 28 days. Find it and scan it, mark it
              found, or write it off. A later scan brings it back.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-widest text-muted uppercase">The copy</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              While the Windows app is open and signed in, a full backup lands on the PC every
              three hours. Once a week, that copy goes to a stick or a drive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section id="practice" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-medium tracking-widest text-signal uppercase">04 — Practice</p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">
          The shift decides the software.
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n}>
              <p className="font-display text-4xl font-semibold text-signal">{step.n}</p>
              <h3 className="mt-4 font-display text-2xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16">
          <h3 className="text-xs font-medium tracking-widest text-muted uppercase">Where ANSR picks up</h3>
          <ul className="mt-6 grid grid-cols-2 gap-px bg-line md:grid-cols-5">
            {industries.map((industry) => (
              <li key={industry.name} className="bg-bg p-4 sm:p-5">
                <p className="font-medium">{industry.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{industry.line}</p>
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="mt-16 max-w-3xl">
          <p className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            “They rang while you were on a roof. A jacket left without a scan. The work still has to be counted.”
          </p>
          <footer className="mt-4 text-sm text-muted">Futurechat · ANSR and LaundryTrack</footer>
        </blockquote>
      </div>
    </section>
  );
}

function Brief() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [trade, setTrade] = useState<(typeof trades)[number]>("Salon");
  const [need, setNeed] = useState<Exclude<StudioFocus, "idle">>("ansr");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const field =
    "min-h-11 w-full rounded-xl border border-line bg-bg px-3 text-base text-fg outline-none placeholder:text-muted";

  const composed = [
    "Futurechat brief",
    `Name: ${name.trim() || "—"}`,
    `Business: ${business.trim() || "—"}`,
    `Work: ${trade}`,
    `Need: ${need === "ansr" ? "ANSR" : need === "laundry" ? "LaundryTrack" : "Something for our floor"}`,
    `Note: ${note.trim() || "—"}`,
  ].join("\n");

  async function copyBrief() {
    if (!name.trim() || !business.trim()) {
      setError("Add a name and a business before copying.");
      setCopied(false);
      return;
    }
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      setError("");
    } catch {
      setCopied(false);
      setError("Couldn’t use the clipboard. Select the brief below and copy it.");
    }
  }

  return (
    <section id="brief" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-widest text-signal uppercase">05 — Brief</p>
          <h2 className="mt-4 font-display text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">
            Tell us which shift is slipping.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-muted">
            The phone, the laundry floor, or a job that is neither. ANSR has a live night-shift
            trial. LaundryTrack is the garment system we offer to any company. This page only helps
            you write the brief — nothing is sent.
          </p>
          <a
            className={cn(primaryBtn, "mt-8")}
            href="https://www.ansrmycall.com/trial"
            target="_blank"
            rel="noreferrer"
          >
            Start the free night shift
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
        <form
          className="grid gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-7 lg:col-span-7"
          onSubmit={(event) => {
            event.preventDefault();
            void copyBrief();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs tracking-widest text-muted uppercase">
              Name
              <input className={field} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            </label>
            <label className="grid gap-2 text-xs tracking-widest text-muted uppercase">
              Business
              <input
                className={field}
                value={business}
                onChange={(event) => setBusiness(event.target.value)}
                autoComplete="organization"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs tracking-widest text-muted uppercase">
              Work
              <select className={field} value={trade} onChange={(event) => setTrade(event.target.value as (typeof trades)[number])}>
                {trades.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-xs tracking-widest text-muted uppercase">
              Need
              <select
                className={field}
                value={need}
                onChange={(event) => setNeed(event.target.value as Exclude<StudioFocus, "idle">)}
              >
                <option value="ansr">ANSR — the phone</option>
                <option value="laundry">LaundryTrack — garments</option>
                <option value="bespoke">Something for our floor</option>
              </select>
            </label>
          </div>
          <label className="grid gap-2 text-xs tracking-widest text-muted uppercase">
            Note
            <textarea
              className={cn(field, "min-h-28 resize-y py-3")}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Hours, languages, or how a garment should move."
            />
          </label>
          <pre className="overflow-x-auto rounded-xl border border-line bg-bg p-4 text-sm leading-relaxed break-words whitespace-pre-wrap text-fg">
            {composed}
          </pre>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className={primaryBtn}>
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {copied ? "Copied" : "Copy brief"}
            </button>
            <p className="text-sm text-muted" role={error ? "alert" : undefined}>
              {error || "Paste it into your own mail. This demonstration does not send it."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <Mark />
            <span className="font-display text-sm font-semibold tracking-tight">FUTURECHAT</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Irish software. ANSR on the phone. LaundryTrack on the laundry floor.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a className="inline-flex min-h-11 items-center gap-1 hover:text-signal" href="https://www.ansrmycall.com" target="_blank" rel="noreferrer">
            ansrmycall.com
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a className="inline-flex min-h-11 items-center" href="#laundry">
            LaundryTrack
          </a>
          <p className="text-xs tracking-widest text-muted uppercase">Dublin · GDPR-minded</p>
        </div>
      </div>
    </footer>
  );
}

export function Home() {
  return (
    <main>
      <a
        href="#studio"
        className="absolute top-4 left-4 z-50 -translate-y-24 rounded-full bg-signal px-4 py-2 text-sm font-semibold text-signal-ink focus:translate-y-0"
      >
        Skip to the studio
      </a>
      <Nav />
      <Hero />
      <Languages />
      <Studio />
      <Ansr />
      <Laundry />
      <Practice />
      <Brief />
      <Footer />
    </main>
  );
}

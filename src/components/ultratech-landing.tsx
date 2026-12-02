import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import bridgeImage from "@/assets/ultratech-bridge.png";

const navigation = [
  { href: "#approach", label: "Our approach" },
  { href: "#cement", label: "Our cement" },
  { href: "#responsibility", label: "Responsibility" },
];

const cementFamilies = [
  {
    code: "OPC",
    name: "Ordinary Portland Cement",
    description: "A dependable foundation for structural work and ambitious builds.",
    number: "01",
  },
  {
    code: "PPC",
    name: "Portland Pozzolana Cement",
    description: "A versatile choice for homes, commercial spaces and everyday projects.",
    number: "02",
  },
  {
    code: "PSC",
    name: "Portland Slag Cement",
    description: "A considered option for demanding environments and large-scale work.",
    number: "03",
  },
];

function BrandMark() {
  return (
    <a href="#top" aria-label="UltraTech Cement home" className="flex shrink-0 items-center gap-3">
      <span className="grid size-10 place-items-center bg-primary font-display text-2xl font-bold leading-none text-primary-foreground">
        U
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.65rem] font-bold text-foreground">ULTRATECH</span>
        <span className="mt-1 text-[0.58rem] font-semibold uppercase">Cement</span>
      </span>
    </a>
  );
}

export function UltratechLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only z-50 bg-background p-3 text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="relative z-20 border-b border-border bg-background">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
          <BrandMark />

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-sm px-5 sm:inline-flex">
              <a href="#cement">
                Explore cement <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="md:hidden"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-4 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col items-start gap-4">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 text-base font-medium text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="mt-1 rounded-sm">
                <a href="#cement" onClick={() => setMenuOpen(false)}>
                  Explore cement <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        <section
          aria-labelledby="hero-title"
          className="relative isolate flex min-h-[570px] overflow-hidden bg-brand-ink text-primary-foreground sm:min-h-[610px] md:min-h-[680px]"
        >
          <img
            src={bridgeImage}
            alt="A concrete bridge taking shape over a wide river at sunrise"
            className="absolute inset-0 size-full object-cover object-[64%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-ink/95 via-brand-ink/75 to-brand-ink/15"
          />
          <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-center px-5 py-20 md:px-8 md:py-24">
            <div className="max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/85">
                <span aria-hidden="true" className="h-px w-10 bg-primary" />
                Built for what’s next
              </p>
              <h1
                id="hero-title"
                className="max-w-[11ch] font-display text-6xl font-semibold leading-[0.9] text-primary-foreground sm:text-7xl md:text-8xl"
              >
                Strength behind every tomorrow.
              </h1>
              <p className="mt-7 max-w-[48ch] text-base leading-7 text-primary-foreground/85 sm:text-lg">
                From the first foundation to the next landmark, UltraTech Cement helps builders
                shape the places where life moves forward.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 rounded-sm px-6">
                  <a href="#cement">
                    Discover our cement <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-sm border-primary-foreground/40 bg-background/5 px-6 text-primary-foreground hover:bg-primary-foreground hover:text-brand-ink"
                >
                  <a href="#approach">The UltraTech approach</a>
                </Button>
              </div>
            </div>
            <a
              href="#approach"
              className="mt-14 flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/80"
            >
              <ArrowDown aria-hidden="true" className="size-4" />
              Scroll to discover
            </a>
          </div>
          <div className="absolute bottom-6 right-5 hidden text-right text-xs font-medium uppercase text-primary-foreground/75 md:block md:right-8">
            <span className="block">Made to move us forward</span>
            <span className="mt-1 block">UltraTech Cement</span>
          </div>
        </section>

        <section aria-label="Where we build" className="border-b border-border bg-background">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-5 py-7 sm:grid-cols-4 md:px-8">
            {[
              ["01", "Homes"],
              ["02", "Cities"],
              ["03", "Infrastructure"],
              ["04", "Industry"],
            ].map(([number, label]) => (
              <div key={number} className="flex items-center gap-3">
                <span className="font-display text-xl font-semibold text-primary">{number}</span>
                <span className="text-sm font-medium text-foreground/70">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="approach" aria-labelledby="approach-title" className="scroll-mt-20 bg-background">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-end md:gap-16">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  The UltraTech approach
                </p>
                <h2
                  id="approach-title"
                  className="max-w-[12ch] font-display text-5xl font-semibold leading-[0.95] sm:text-6xl"
                >
                  Stronger starts here.
                </h2>
              </div>
              <p className="max-w-[54ch] text-base leading-7 text-foreground/70 md:pb-1 md:text-lg">
                Every project is a promise to the people who will live, work and gather there. We
                bring focus to the material at the heart of that promise—so builders can move
                forward with confidence.
              </p>
            </div>

            <div className="mt-14 grid border-y border-border sm:grid-cols-3">
              {[
                ["Built with purpose", "Thoughtful cement solutions for every stage of a build."],
                ["Ready for scale", "From the everyday home to infrastructure that connects us."],
                ["Made to last", "Durability matters when communities depend on what we build."],
              ].map(([title, detail], index) => (
                <article
                  key={title}
                  className="border-b border-border py-7 sm:border-b-0 sm:px-7 sm:py-8 sm:first:pl-0 sm:last:pr-0 sm:not-last:border-r sm:not-first:border-l"
                >
                  <span className="font-display text-lg font-semibold text-primary">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 max-w-[34ch] text-sm leading-6 text-foreground/70">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="cement" aria-labelledby="cement-title" className="scroll-mt-20 bg-muted/50">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Our cement
                </p>
                <h2
                  id="cement-title"
                  className="max-w-[15ch] font-display text-5xl font-semibold leading-[0.95] sm:text-6xl"
                >
                  The right mix for what you’re building.
                </h2>
              </div>
              <p className="max-w-[44ch] text-base leading-7 text-foreground/70">
                Explore the cement families that help turn plans into places people can count on.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {cementFamilies.map((family) => (
                <article
                  key={family.code}
                  className="group flex min-h-[270px] flex-col border border-border bg-card p-6 transition-colors hover:border-primary md:p-8"
                >
                  <div className="flex items-center justify-between border-b border-border pb-5">
                    <span className="text-xs font-semibold uppercase text-foreground/70">
                      Cement family
                    </span>
                    <span className="font-display text-lg font-semibold text-primary">
                      {family.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-5xl font-semibold">{family.code}</h3>
                  <p className="mt-1 text-sm font-medium text-foreground/70">{family.name}</p>
                  <p className="mt-5 max-w-[34ch] text-sm leading-6 text-foreground/70">
                    {family.description}
                  </p>
                  <a
                    href="#reach"
                    className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-foreground transition-colors group-hover:text-primary"
                  >
                    Find your fit <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </article>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-xs leading-5 text-foreground/70">
              Product availability and specifications may vary by location. Contact your local
              UltraTech representative for project-specific guidance.
            </p>
          </div>
        </section>

        <section
          id="responsibility"
          aria-labelledby="responsibility-title"
          className="scroll-mt-20 bg-background"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:gap-20 md:px-8 md:py-28">
            <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-brand-green p-7 text-primary-foreground md:min-h-[380px] md:p-10">
              <Leaf aria-hidden="true" className="size-8" />
              <div>
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/80">
                  Looking ahead
                </span>
                <p className="max-w-[11ch] font-display text-5xl font-semibold leading-[0.94] sm:text-6xl">
                  Build for the long run.
                </p>
              </div>
              <span className="absolute bottom-8 right-8 font-display text-8xl font-semibold text-primary-foreground/10 md:text-9xl">
                04
              </span>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-green">
                Responsibility in every build
              </p>
              <h2
                id="responsibility-title"
                className="max-w-[12ch] font-display text-5xl font-semibold leading-[0.95] sm:text-6xl"
              >
                Progress should last.
              </h2>
              <p className="mt-6 max-w-[50ch] text-base leading-7 text-foreground/70">
                Building for tomorrow starts with the choices we make today. We believe progress
                should be durable, considered and made with future generations in mind.
              </p>
              <a
                href="#reach"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
              >
                Explore our cement <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="reach" aria-labelledby="reach-title" className="scroll-mt-20 bg-brand-ink text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:flex-row sm:items-end sm:justify-between md:px-8 md:py-20">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
                Your next chapter starts here
              </p>
              <h2
                id="reach-title"
                className="max-w-[14ch] font-display text-5xl font-semibold leading-[0.95] sm:text-6xl"
              >
                Ready to build something lasting?
              </h2>
            </div>
            <Button asChild size="lg" className="h-12 w-fit rounded-sm px-6">
              <a href="#cement">
                Explore our cement <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <BrandMark />
          <p className="text-sm text-foreground/70">The strength behind every tomorrow.</p>
          <a href="#top" className="text-sm font-medium text-foreground hover:text-primary">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
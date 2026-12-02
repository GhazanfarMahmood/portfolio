import { about } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "@/components/ui/CountUp";
import { AboutBackdrop } from "./AboutBackdrop";

export function About() {
  return (
    <section id="about" className="relative z-10 -mt-[50vh] px-6 pt-6 pb-16 md:pb-24">
      {/* The page rises over the hero's portal — soft edge, no hard line and no empty screen */}
      <AboutBackdrop />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Full stack by trade,
              <br />
              <span className="text-gradient">front-end at heart.</span>
            </>
          }
        />

        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-display text-2xl leading-snug font-medium tracking-tight text-ink sm:text-3xl">
                {about.lead}
              </p>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * (i + 1)}>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{p}</p>
              </Reveal>
            ))}

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-10">
              {about.stats.map((s, i) => (
                <Reveal key={s.label} delay={0.08 * i}>
                  <p className="font-display text-4xl font-semibold tracking-tight text-accent sm:text-5xl">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-2 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15} className="md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-7 backdrop-blur">
              <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
              <p className="mb-6 font-mono text-[11px] tracking-[0.3em] text-muted uppercase">Core expertise</p>
              <ul className="divide-y divide-line">
                {about.expertise.map((e, i) => (
                  <li
                    key={e}
                    className="group flex items-center gap-4 py-3.5 text-[15px] text-ink/90 transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{e}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/0 transition-all group-hover:bg-accent group-hover:shadow-[0_0_12px_#C6F36A]" />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

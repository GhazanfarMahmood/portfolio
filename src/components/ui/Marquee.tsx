import { skillGroups } from "@/data/portfolio";

/** Endless strip of the tech stack. Pure CSS animation; paused on hover and for reduced motion. */
export function Marquee() {
  const items = skillGroups.flatMap((g) => g.skills);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <li key={s} className="flex items-center gap-10 font-display text-3xl font-semibold tracking-tight whitespace-nowrap text-ink/25 transition-colors hover:text-accent sm:text-5xl">
          {s}
          <span className="h-2 w-2 rotate-45 bg-accent/60" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee group relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

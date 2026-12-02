import Image from "next/image";
import type { PreviewKind, Project } from "@/data/portfolio";

const tint = {
  lime: "from-accent/25 via-accent-2/10",
  green: "from-accent-2/25 via-accent-2/5",
  mint: "from-[#8ff0c0]/20 via-accent-2/10",
};

/**
 * Project preview. Uses the real screenshot when `project.image` is set;
 * otherwise renders a stylised mock UI so the card never looks empty.
 */
export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-bg">
      <div className={`absolute inset-0 bg-gradient-to-br ${tint[project.accent]} to-transparent`} />

      {/* Browser chrome */}
      <div className="relative flex items-center gap-1.5 border-b border-line bg-bg-2/80 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-3 h-4 flex-1 max-w-[50%] rounded-full bg-ink/5" />
      </div>

      <div className="relative h-[calc(100%-33px)] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        {project.image ? (
          <Image src={project.image} alt={`${project.title} preview`} fill className="object-cover object-top" sizes="(min-width: 768px) 50vw, 100vw" />
        ) : (
          <MockUI kind={project.preview} />
        )}
      </div>
    </div>
  );
}

export function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full bg-ink/10 ${className}`} style={{ width: w }} />;
}

export function MockUI({ kind }: { kind: PreviewKind }) {
  switch (kind) {
    case "blog":
      return (
        <div className="flex h-full">
          <aside className="hidden w-1/4 flex-col gap-3 border-r border-line p-4 sm:flex">
            <span className="h-5 w-16 rounded bg-accent/80" />
            {[60, 75, 50, 68].map((w, i) => (
              <Bar key={i} w={`${w}%`} className={i === 1 ? "bg-accent/40" : ""} />
            ))}
          </aside>
          <div className="flex-1 space-y-3 p-4 sm:p-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex gap-3 rounded-xl border border-line bg-surface/70 p-3">
                <span className="h-12 w-16 shrink-0 rounded-lg bg-gradient-to-br from-accent-2/40 to-bg-2" />
                <div className="flex-1 space-y-2 pt-1">
                  <Bar w="70%" className="bg-ink/25" />
                  <Bar w="90%" />
                  <Bar w="45%" />
                </div>
                <span className="h-5 self-start rounded-full bg-accent/20 px-2 text-[8px] leading-5 text-accent">
                  {i === 0 ? "LIVE" : "DRAFT"}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "ai tool": // AI studio: tool sidebar + prompt + waveform output
      return (
        <div className="flex h-full">
          <aside className="hidden w-1/4 space-y-2 border-r border-line p-3 sm:block">
            {["Voice", "Image", "Video"].map((t, i) => (
              <div key={t} className={`flex items-center gap-2 rounded-lg p-2 ${i === 0 ? "bg-accent/10" : ""}`}>
                <span className={`h-5 w-5 rounded-md ${i === 0 ? "bg-accent/70" : "bg-accent-2/30"}`} />
                <span className="font-mono text-[9px] text-muted">{t}</span>
              </div>
            ))}
          </aside>
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="rounded-xl border border-line bg-surface/70 p-3">
              <Bar w="85%" />
              <Bar w="60%" className="mt-1.5" />
            </div>
            <div className="flex flex-1 items-center gap-[3px] rounded-xl border border-accent/30 bg-accent/5 px-3">
              {[30, 55, 80, 45, 90, 60, 35, 75, 50, 85, 40, 65, 30, 70, 55, 45, 80, 35].map((h, i) => (
                <span key={i} className="flex-1 rounded-full bg-accent/70" style={{ height: `${h}%` }} />
              ))}
            </div>
            <span className="ml-auto h-6 w-20 rounded-full bg-accent" />
          </div>
        </div>
      );

    case "booking":
      return (
        <div className="grid h-full grid-cols-5 gap-3 p-4 sm:p-5">
          <div className="col-span-3 grid grid-cols-7 content-start gap-1.5">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-md ${
                  i === 11 ? "bg-accent" : [3, 9, 16, 18, 23].includes(i) ? "bg-accent-2/35" : "bg-ink/5"
                }`}
              />
            ))}
          </div>
          <div className="col-span-2 space-y-2">
            {["09:00", "11:30", "15:00"].map((t, i) => (
              <div key={t} className={`rounded-lg border p-2 ${i === 1 ? "border-accent bg-accent/10" : "border-line bg-surface/70"}`}>
                <p className="font-mono text-[9px] text-accent">{t}</p>
                <Bar w="80%" className="mt-1.5" />
              </div>
            ))}
          </div>
        </div>
      );

    case "crypto data": // price list + line chart
      return (
        <div className="grid h-full grid-cols-5 gap-3 p-4 sm:p-5">
          <div className="col-span-2 space-y-2">
            {["+4.2%", "-1.8%", "+2.6%", "+0.9%"].map((v, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg border border-line bg-surface/70 p-2">
                <span className="h-4 w-4 rounded-full bg-accent-2/50" />
                <Bar w="40%" className="bg-ink/20" />
                <span className={`ml-auto font-mono text-[9px] ${v.startsWith("-") ? "text-red-300/80" : "text-accent"}`}>{v}</span>
              </div>
            ))}
          </div>
          <div className="col-span-3 rounded-lg border border-line bg-surface/70 p-3">
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="h-full w-full">
              <path d="M0 40 L12 34 L24 37 L36 24 L48 28 L60 15 L72 20 L84 8 L100 12" fill="none" stroke="#C6F36A" strokeWidth="1.5" />
              <path d="M0 40 L12 34 L24 37 L36 24 L48 28 L60 15 L72 20 L84 8 L100 12 L100 50 L0 50 Z" fill="rgba(198,243,106,0.12)" />
            </svg>
          </div>
        </div>
      );

    case "dashboard":
    case "marketing": // ad/marketing platform: KPI tiles + bar chart
      return (
        <div className="space-y-3 p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2">
            {(kind === "marketing" ? ["20M+", "$15M", "100%"] : ["12.4k", "98%", "+24%"]).map((v) => (
              <div key={v} className="rounded-lg border border-line bg-surface/70 p-2.5">
                <Bar w="50%" />
                <p className="mt-1.5 font-display text-sm font-semibold text-ink">{v}</p>
              </div>
            ))}
          </div>
          <div className="flex h-24 items-end gap-1.5 rounded-lg border border-line bg-surface/70 p-3 sm:h-28">
            {[35, 50, 42, 66, 58, 80, 72, 92, 70, 86].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm ${i === 7 ? "bg-accent" : "bg-accent-2/40"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      );

    case "shop":
      return (
        <div className="grid h-full grid-cols-3 content-start gap-2.5 p-4 sm:p-5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-lg border border-line bg-surface/70 p-2">
              <span className={`block aspect-[4/3] rounded-md ${i === 1 ? "bg-accent/50" : "bg-gradient-to-br from-accent-2/35 to-bg-2"}`} />
              <Bar w="70%" className="mt-2 bg-ink/20" />
              <div className="mt-1.5 flex items-center justify-between">
                <Bar w="35%" className="bg-accent/50" />
                <span className="h-3 w-3 rounded-full bg-accent/70" />
              </div>
            </div>
          ))}
        </div>
      );

    case "corporate": // hero + grid of division/brand tiles
      return (
        <div className="flex h-full flex-col">
          <div className="space-y-2 p-5">
            <span className="block h-4 w-2/3 rounded bg-ink/30" />
            <span className="block h-4 w-2/5 rounded bg-accent/70" />
            <Bar w="55%" className="mt-2" />
          </div>
          <div className="grid flex-1 grid-cols-4 gap-2 border-t border-line p-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className={`rounded-md ${i === 2 ? "bg-accent/40" : "bg-surface/80"}`} />
            ))}
          </div>
        </div>
      );

    case "healthcare": // calm hero + service cards + appointment button
      return (
        <div className="flex h-full flex-col">
          <div className="flex flex-1 items-center gap-4 p-5">
            <div className="flex-1 space-y-2">
              <span className="block h-3 w-1/3 rounded-full bg-accent-2/50" />
              <span className="block h-4 w-4/5 rounded bg-ink/30" />
              <Bar w="65%" className="mt-2" />
              <span className="mt-3 block h-5 w-24 rounded-full bg-accent" />
            </div>
            <span className="grid aspect-square w-1/4 place-items-center rounded-2xl bg-accent-2/15">
              <span className="h-1/2 w-1/6 rounded-sm bg-accent/70" />
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-line p-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1.5 rounded-md bg-surface/80 p-2">
                <span className="block h-3 w-3 rounded-full bg-accent-2/60" />
                <Bar w="70%" />
              </div>
            ))}
          </div>
        </div>
      );

    case "landing":
      return (
        <div className="flex h-full flex-col">
          <div className="relative flex flex-1 items-center gap-4 bg-gradient-to-r from-bg/80 to-transparent p-5">
            <div className="flex-1 space-y-2">
              <span className="block h-3 w-1/2 rounded bg-accent/70" />
              <span className="block h-4 w-4/5 rounded bg-ink/30" />
              <Bar w="70%" className="mt-2" />
              <span className="mt-3 block h-5 w-16 rounded-full bg-accent" />
            </div>
            <span className="aspect-square w-1/3 rounded-full bg-gradient-to-br from-accent/50 via-accent-2/25 to-transparent" />
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-line p-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-8 rounded-md bg-surface/80" />
            ))}
          </div>
        </div>
      );

    case "website":
    default:
      return (
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="h-3 w-14 rounded bg-ink/25" />
            <div className="flex gap-2">{[0, 1, 2].map((i) => <Bar key={i} w="28px" />)}</div>
          </div>
          <div className="mt-auto mb-auto space-y-2.5">
            <span className="block h-4 w-3/4 rounded bg-ink/30" />
            <span className="block h-4 w-1/2 rounded bg-accent/70" />
            <Bar w="60%" className="mt-3" />
            <span className="mt-3 block h-6 w-20 rounded-full bg-accent" />
          </div>
        </div>
      );
  }
}
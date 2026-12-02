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
    case "chat":
      return (
        <div className="flex h-full">
          <aside className="hidden w-1/3 space-y-2 border-r border-line p-3 sm:block">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`flex items-center gap-2 rounded-lg p-2 ${i === 0 ? "bg-accent/10" : ""}`}>
                <span className="h-6 w-6 rounded-full bg-accent-2/40" />
                <div className="flex-1 space-y-1.5">
                  <Bar w="60%" className="bg-ink/20" />
                  <Bar w="85%" />
                </div>
              </div>
            ))}
          </aside>
          <div className="flex flex-1 flex-col justify-end gap-2.5 p-4">
            <span className="w-2/3 rounded-2xl rounded-bl-sm bg-surface p-3"><Bar w="90%" /><Bar w="50%" className="mt-1.5" /></span>
            <span className="ml-auto w-1/2 rounded-2xl rounded-br-sm bg-accent/85 p-3"><Bar w="80%" className="bg-bg/30" /></span>
            <span className="w-3/5 rounded-2xl rounded-bl-sm bg-surface p-3"><Bar w="70%" /></span>
            <span className="flex w-16 gap-1 rounded-full bg-surface px-3 py-2">
              {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" style={{ animationDelay: `${d * 0.2}s` }} />)}
            </span>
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
    case "dashboard":
      return (
        <div className="space-y-3 p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2">
            {["12.4k", "98%", "+24%"].map((v) => (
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
    case "kanban":
      return (
        <div className="grid h-full grid-cols-3 gap-2.5 p-4 sm:p-5">
          {[3, 2, 1].map((cards, c) => (
            <div key={c} className="space-y-2 rounded-lg bg-surface/50 p-2">
              <Bar w="50%" className={c === 1 ? "bg-accent/60" : "bg-ink/25"} />
              {Array.from({ length: cards }).map((_, i) => (
                <div
                  key={i}
                  className={`space-y-1.5 rounded-md border p-2 ${c === 1 && i === 0 ? "-rotate-3 border-accent bg-accent/10" : "border-line bg-bg/60"}`}
                >
                  <Bar w="85%" />
                  <Bar w="55%" />
                </div>
              ))}
            </div>
          ))}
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
    default: // website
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

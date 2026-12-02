/**
 * Pure-CSS stand-in for the 3D object. Shown while the WebGL scene is
 * loading and permanently when WebGL is unavailable.
 */
export function StaticOrb({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="absolute top-[28%] left-1/2 aspect-square w-[70vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2 md:top-1/2 md:left-[68%] md:w-[38vw]">
        {/* Halo */}
        <div className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(198,243,106,0.22)_0%,rgba(101,217,138,0.08)_35%,transparent_65%)]" />
        {/* Orbit rings */}
        <div className="absolute inset-[-12%] rotate-[-18deg] rounded-full border border-accent/40 [transform:rotateX(68deg)]" />
        <div className="absolute inset-[-20%] rotate-[24deg] rounded-full border border-accent-2/25 [transform:rotateX(72deg)]" />
        {/* Metallic body */}
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_32%_28%,#3e6b4c_0%,#14251a_38%,#07110b_72%)] shadow-[inset_-20px_-30px_60px_rgba(0,0,0,0.6),inset_10px_14px_40px_rgba(198,243,106,0.18),0_0_80px_-10px_rgba(101,217,138,0.35)]" />
        {/* Core glint */}
        <div className="absolute top-[22%] left-[26%] h-[14%] w-[14%] rounded-full bg-accent/40 blur-xl" />
      </div>
    </div>
  );
}

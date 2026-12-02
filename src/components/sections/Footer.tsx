import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-line px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js & React Three Fiber.
        </p>
        <a href="#home" className="font-mono text-xs tracking-[0.25em] uppercase transition-colors hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

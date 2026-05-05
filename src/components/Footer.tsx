import { profile } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-page py-8 pb-safe sm:py-10">
      <div className="mx-auto flex max-w-6xl min-w-0 flex-col items-center justify-between gap-4 text-center text-xs leading-relaxed text-white/40 sm:flex-row sm:text-left">
        <p className="max-w-prose text-pretty">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &
          Tailwind.
        </p>
        <p className="max-w-xs text-pretty text-white/30 sm:max-w-none">
          Eluru, India · Cloud · AI · Full stack
        </p>
      </div>
    </footer>
  );
}

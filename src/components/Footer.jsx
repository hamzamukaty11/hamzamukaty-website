export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-display text-sm font-semibold tracking-tight">
          HAMZA MUKATY<span className="text-amber">.</span>
        </p>
        <div className="flex gap-6 eyebrow text-xs text-paper/50">
          <a href="mailto:hamzamukaty11@gmail.com" className="hover:text-teal">
            hamzamukaty11@gmail.com
          </a>
        </div>
        <p className="text-xs text-paper/40">© 2026 Hamza Mukaty. All rights reserved.</p>
      </div>
    </footer>
  )
}

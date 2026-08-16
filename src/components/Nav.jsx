export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/60 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#main" className="font-display text-lg font-semibold tracking-tight">
          HAMZA MUKATY<span className="text-amber">.</span>
        </a>
        <nav className="hidden gap-8 eyebrow text-xs text-paper/70 md:flex">
          <a href="#services" className="hover:text-teal transition-colors">Services</a>
          <a href="#work" className="hover:text-teal transition-colors">Work</a>
          <a href="#pricing" className="hover:text-teal transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-teal transition-colors">FAQ</a>
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-amber px-4 py-2 text-xs font-semibold text-ink transition-transform hover:scale-105"
        >
          Book a Call
        </a>
      </div>
    </header>
  )
}

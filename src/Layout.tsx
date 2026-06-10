import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-svh flex flex-col">
      <header className="border-b border-forge-border">
        <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="font-mono text-forge-heading font-semibold tracking-tight"
          >
            dev<span className="text-forge-accent">Forge</span>
          </Link>
          <a
            href="https://github.com/AlamKhanAk/devforge"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-forge-muted hover:text-forge-text transition-colors"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-forge-border">
        <div className="mx-auto max-w-5xl px-6 h-12 flex items-center text-xs text-forge-muted">
          100% client-side · works offline · no tracking
        </div>
      </footer>
    </div>
  )
}

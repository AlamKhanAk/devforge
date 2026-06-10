import { Link } from 'react-router-dom'

const tools = [
  {
    to: '/cron',
    name: 'Cron Expression Builder',
    desc: 'Build cron expressions visually, read them in plain English, and preview the next runs.',
    status: 'Coming soon',
  },
  {
    to: '/json-to-ts',
    name: 'JSON → TypeScript Types',
    desc: 'Paste JSON and get clean interface and type definitions, with options for optional and readonly fields.',
    status: 'Coming soon',
  },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-forge-heading">
        dev<span className="text-forge-accent">Forge</span>
      </h1>
      <p className="mt-4 max-w-xl text-lg text-forge-muted">
        Small, fast developer tools that run entirely in your browser. No
        accounts, no servers, no tracking — and they keep working offline.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.to}
            to={tool.to}
            className="group rounded-xl border border-forge-border bg-forge-surface p-6 transition-colors hover:border-forge-accent"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-forge-heading">
                {tool.name}
              </h2>
              <span className="rounded-full bg-forge-accent-soft px-2.5 py-0.5 text-xs text-forge-accent">
                {tool.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-forge-muted">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

import { ShieldCheck } from 'lucide-react';
import { CORE_SWATCHES } from './lib/tokens';

export function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <header className="border-b border-border-subtle pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-accent-primary">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>v0.1.0-dev · Design System Foundation</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            GHOSTTRACE
          </h1>
          <p className="mt-2 text-lg text-accent-primary">
            Every Trace Tells a Story.
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Local-first digital forensics and incident investigation platform.
            This build establishes the React, TypeScript, Vite, and Tailwind CSS
            foundation along with shared color, typography, spacing, and
            reduced-motion tokens.
          </p>
        </header>

        <section aria-labelledby="palette-heading" className="py-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="palette-heading"
              className="text-sm font-semibold uppercase tracking-wider text-text-secondary"
            >
              Color Tokens
            </h2>
            <p className="font-mono text-xs text-text-muted">
              src/styles/tokens.css
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SWATCHES.map((swatch) => (
              <article
                key={swatch.token}
                className="overflow-hidden rounded-xl border border-border-subtle bg-surface"
              >
                <div
                  className="h-14 w-full border-b border-border-subtle"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-medium text-text-primary">
                      {swatch.label}
                    </h3>
                    <span className="font-mono text-xs text-text-secondary">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-text-muted">{swatch.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="typography-heading"
          className="grid grid-cols-1 gap-6 border-t border-border-subtle py-12 md:grid-cols-2"
        >
          <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
            <h2
              id="typography-heading"
              className="text-sm font-semibold uppercase tracking-wider text-text-secondary"
            >
              Typography Scale
            </h2>
            <div className="mt-5 space-y-4">
              <p className="text-2xl font-semibold tracking-tight text-text-primary">
                Incident Timeline Heading
              </p>
              <p className="text-sm leading-relaxed text-text-secondary">
                Body text preserves readability across long forensic logs,
                evidence descriptions, and methodology notes without visual
                noise.
              </p>
              <p className="font-mono text-xs text-accent-primary">
                SHA-256 · 2026-12-01T10:11:28Z · EventRecordID: 104301
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-text-secondary">
              Build Status
            </h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                <dt className="text-text-secondary">Frontend stack</dt>
                <dd className="font-mono text-xs text-status-ok">
                  React · Vite · TS · Tailwind
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                <dt className="text-text-secondary">Reduced motion</dt>
                <dd className="font-mono text-xs text-status-ok">
                  Respects OS preference
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                <dt className="text-text-secondary">Backend API</dt>
                <dd className="font-mono text-xs text-text-muted">
                  Scheduled (Phase 1 · Day 06)
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Next milestone</dt>
                <dd className="font-mono text-xs text-accent-secondary">
                  Public website (Day 03)
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;

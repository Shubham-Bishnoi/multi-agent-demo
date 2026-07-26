'use client'

import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { cn } from '@/lib/utils'
import { resourceCategories, resources } from '@/data/resources'

export function ResourcesGrid() {
  const [active, setActive] = useState<string>('All')

  const filtered = useMemo(
    () => (active === 'All' ? resources : resources.filter((r) => r.type === active)),
    [active],
  )

  const featured = filtered.find((r) => r.featured) ?? filtered[0]
  const rest = filtered.filter((r) => r !== featured)

  return (
    <div className="flex flex-col gap-10">
      {/* Filters */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {resourceCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200',
              active === c
                ? 'border-transparent bg-brand-blue text-white shadow-brand-soft'
                : 'border-border bg-card text-navy hover:border-brand-blue/40 hover:text-brand-blue',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-3xl border border-border bg-card p-10 text-center text-muted-foreground shadow-brand-soft">
          Nothing published in this category yet — check back soon.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Featured */}
          {featured && (
            <ScrollReveal>
              <article className="group flex flex-col gap-5 rounded-3xl border border-border bg-card p-8 shadow-brand-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(7,22,47,0.1)] md:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue">
                    {featured.type}
                  </span>
                  <span className="text-xs text-muted-foreground">{featured.date}</span>
                </div>
                <h2 className="max-w-3xl text-balance text-2xl font-semibold tracking-tight text-navy md:text-4xl">
                  {featured.title}
                </h2>
                <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
                  {featured.summary}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue">
                  Read more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </article>
            </ScrollReveal>
          )}

          {/* Secondary grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((r, i) => (
              <ScrollReveal key={r.title} delay={(i % 3) * 0.08}>
                <article className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-brand-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(7,22,47,0.1)]">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-navy">{r.type}</span>
                    <span className="text-xs text-muted-foreground">{r.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-navy">{r.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{r.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

import { Globe2, MapPin } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { PanoramicFeature } from '@/components/ui/enterprise-visuals'
import { ENTERPRISE_VISUALS } from '@/components/ui/enterprise-visuals-data'
import { locations, contact } from '@/data/site-content'

export function GlobalPresenceSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        {/* Panoramic introduction; the delivery network and location cards follow below. */}
        <PanoramicFeature
          eyebrow="Global Presence"
          title="Global AI Transformation Presence"
          description="GFF AI operates across strategic, sovereign regions with a single Garage–Foundry–Factory delivery network — from Singapore and India to London, and beyond."
          imageSrc={ENTERPRISE_VISUALS.sovereign.src}
          imageAlt={ENTERPRISE_VISUALS.sovereign.alt}
          accent={ENTERPRISE_VISUALS.sovereign.accent}
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Abstract network visual */}
          <ScrollReveal>
            <div className="glass-panel relative flex h-full min-h-72 flex-col items-center justify-center gap-6 overflow-hidden rounded-3xl border border-border p-10 shadow-brand-soft">
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(24rem 16rem at 30% 30%, rgba(239,35,60,0.06), transparent 60%), radial-gradient(24rem 16rem at 70% 70%, rgba(21,93,252,0.08), transparent 60%), radial-gradient(20rem 14rem at 60% 20%, rgba(168,85,247,0.06), transparent 60%)',
                }}
              />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue shadow-brand-soft">
                <Globe2 className="h-9 w-9" aria-hidden="true" />
              </span>
              <div className="relative flex flex-col items-center gap-2 text-center">
                <p className="text-2xl font-semibold tracking-tight text-navy">One delivery network</p>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Singapore as global hub, India for engineering and delivery, London for enterprise advisory —
                  expanding into the USA, Australia, and the Middle East.
                </p>
              </div>
              <div className="relative flex flex-wrap items-center justify-center gap-2">
                {[...locations.active, ...locations.future].map((loc) => (
                  <span
                    key={loc.city}
                    className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-navy"
                  >
                    {loc.city}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Location cards */}
          <div className="flex flex-col gap-4">
            {locations.active.map((loc, i) => (
              <ScrollReveal key={loc.city} delay={i * 0.08}>
                <div className="flex items-start justify-between gap-4 rounded-3xl border border-border bg-card p-6 shadow-brand-soft">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-navy">{loc.city}</h3>
                      <p className="text-sm text-muted-foreground">{loc.role}</p>
                      {loc.lead && <p className="mt-1 text-sm font-medium text-navy">{loc.lead}</p>}
                    </div>
                  </div>
                  <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue">
                    Active
                  </span>
                </div>
              </ScrollReveal>
            ))}
            <ScrollReveal delay={0.24}>
              <div className="rounded-3xl border border-dashed border-border bg-secondary/50 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {locations.future.map((loc) => (
                    <span
                      key={loc.city}
                      className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {loc.city} — Future
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  {contact.email} · {contact.phone}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

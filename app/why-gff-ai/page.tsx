import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/page-hero'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { SectionHeader } from '@/components/ui/section-header'
import { BrandButton } from '@/components/ui/brand-button'
import { MediaFeatureCard } from '@/components/ui/enterprise-visuals'
import { ENTERPRISE_VISUALS } from '@/components/ui/enterprise-visuals-data'
import { journeyStages } from '@/data/site-content'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Why GFF AI — The Enterprise AI Transformation Company',
  description:
    'Our mission, model, and philosophy: moving enterprises from AI experiments to governed, production-scale AI operations.',
}

const storyBlocks = [
  {
    eyebrow: 'Mission',
    title: 'Move AI from experiments to enterprise operations',
    body: 'Most enterprise AI never leaves the pilot stage. Our mission is to change that — turning ambition into governed, production-scale AI operating systems that compound in value.',
  },
  {
    eyebrow: 'Vision',
    title: 'Every enterprise, AI-native',
    body: 'We believe the next generation of leading companies will run on AI operating models — agent meshes, knowledge graph foundations, and human-in-the-loop governance woven into how work happens.',
  },
  {
    eyebrow: 'The Model',
    title: 'Garage → Foundry → Factory',
    body: 'A single delivery model that carries you from discovery to engineered systems to scaled operations. No handoff gaps. No orphaned pilots. One accountable path from idea to production.',
  },
  {
    eyebrow: 'Operating Model',
    title: 'An AI operating system, not a project',
    body: 'We build the durable layer — platforms, governance, marketplaces, and operations — so every new AI initiative starts further ahead than the last one.',
  },
  {
    eyebrow: 'Leadership Approach',
    title: 'Strategy and engineering in one room',
    body: 'Our teams pair enterprise strategists with AI engineers and governance specialists. Decisions are made where architecture, risk, and business value meet.',
  },
  {
    eyebrow: 'Global Model',
    title: 'Strategic hubs, one delivery network',
    body: 'Singapore as global hub, India for engineering and delivery, London for enterprise advisory — with expansion into the USA, Australia, and the Middle East.',
  },
  {
    eyebrow: 'Technology Philosophy',
    title: 'Governed, composable, model-agnostic',
    body: 'We design for change: composable agent architectures, knowledge graph foundations, and governance layers that outlast any single model or vendor.',
  },
]

const differentiators = [
  'One model from discovery to production',
  'Agentic AI with human-in-the-loop governance',
  'Knowledge graph foundation, not prompt spaghetti',
  'Reusable platforms and marketplace assets',
  'Managed AI operations after go-live',
  'Enterprise-grade compliance and audit readiness',
]

export default function WhyGffAiPage() {
  return (
    <>
      <PageHero
        eyebrow="Why GFF AI"
        title={
          <>
            The enterprise AI <span className="text-brand-gradient">transformation</span> company
          </>
        }
        subtitle="From discovery to production — one system, one accountable partner, one operating model for enterprise AI."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-16 px-4 sm:px-6 lg:px-8 md:gap-24">
          {storyBlocks.map((block, i) => (
            <ScrollReveal key={block.eyebrow}>
              <div
                className={cn(
                  'flex flex-col gap-8 md:items-center',
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse',
                )}
              >
                <div className="flex flex-1 flex-col gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">{block.eyebrow}</p>
                  <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy md:text-4xl">
                    {block.title}
                  </h2>
                  <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{block.body}</p>
                </div>
                <div className="glass-panel flex flex-1 items-center justify-center rounded-3xl border border-border p-10 shadow-brand-soft">
                  <span className="text-brand-gradient text-6xl font-semibold tracking-tight">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Responsible AI governance — primary feature illustration. */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MediaFeatureCard
            eyebrow="Responsible AI"
            title="Governance woven in from day one"
            description="Approvals, risk controls, human-in-the-loop review, audit trails, and policy checks — a thin, transparent layer that contains and validates every AI decision without slowing delivery."
            imageSrc={ENTERPRISE_VISUALS.governance.src}
            imageAlt={ENTERPRISE_VISUALS.governance.alt}
            accent={ENTERPRISE_VISUALS.governance.accent}
            imageSide="left"
          />
        </div>
      </section>

      <section className="bg-brand-soft-gradient py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Journey"
            title="Six stages. One operating model."
            subtitle="Every engagement moves through a proven progression from discovery to scale."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {journeyStages.map((stage, i) => (
              <ScrollReveal key={stage.name} delay={(i % 3) * 0.08}>
                <div className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-7 shadow-brand-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Stage {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-xl font-semibold text-navy">{stage.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{stage.purpose}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Differentiators" title="Why enterprises choose GFF AI" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <ScrollReveal key={d} delay={(i % 3) * 0.08}>
                <div className="flex h-full items-center gap-4 rounded-3xl border border-border bg-card p-6 shadow-brand-soft">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-gradient" aria-hidden="true" />
                  <p className="text-base font-medium text-navy">{d}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="flex justify-center">
            <BrandButton href="/build-with-gff" size="lg">
              See How We Work
            </BrandButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/page-hero'
import { ResourcesGrid } from '@/components/resources/resources-grid'
import { MediaFeatureCard } from '@/components/ui/enterprise-visuals'
import { ENTERPRISE_VISUALS } from '@/components/ui/enterprise-visuals-data'

export const metadata: Metadata = {
  title: 'Resources — GFF AI',
  description:
    'Research, whitepapers, case studies, architecture library, videos, webinars, events, and developer documentation from GFF AI.',
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Research & <span className="text-brand-gradient">Intelligence</span>
          </>
        }
        subtitle="Perspectives, architectures, and field lessons from building enterprise AI in production."
      />

      {/* Research & intelligence introduction, above the resource library. */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MediaFeatureCard
            eyebrow="Research & Intelligence"
            title="A knowledge graph beneath every insight"
            description="Organizational knowledge, field research, and reference architectures connected into one intelligence foundation — powering the perspectives and libraries below."
            imageSrc={ENTERPRISE_VISUALS.research.src}
            imageAlt={ENTERPRISE_VISUALS.research.alt}
            accent={ENTERPRISE_VISUALS.research.accent}
            imageSide="right"
          />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ResourcesGrid />
        </div>
      </section>
    </>
  )
}

import { EXPERIMENTS_DATA } from '../../data/capabilities.js'
import { EditorialContainer, EditorialGrid, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { Tag } from '../ui/Tag.jsx'

/**
 * Compact warm-oat creative experiments pinboard strip.
 */
export function ExperimentsStrip() {
  return (
    <SurfaceBand
      id="experiments"
      tone="oat"
      labelledBy="experiments-heading"
      className="border-b border-[var(--surface-border)]"
    >
      <EditorialContainer className="py-16 sm:py-20">
        <EditorialGrid className="items-end gap-y-6">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--surface-ink-subtle)] uppercase">
              {EXPERIMENTS_DATA.eyebrow}
            </p>
            <h2 id="experiments-heading" className="mt-2.5 text-ink">
              {EXPERIMENTS_DATA.heading}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="max-w-xl text-sm leading-relaxed text-[var(--surface-ink-muted)] lg:ml-auto">
              {EXPERIMENTS_DATA.subtitle}
            </p>
          </div>
        </EditorialGrid>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXPERIMENTS_DATA.items.map((item) => (
            <article
              key={item.id}
              className="hover-lift flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--surface-border)] bg-canvas/85 p-6 transition-colors duration-200 hover:border-[var(--surface-border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-terracotta">
                    {item.index}
                  </span>
                  <Tag tone={item.tone}>{item.medium}</Tag>
                </div>

                <h3 className="mt-4 font-editorial text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--surface-ink-muted)]">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </EditorialContainer>
    </SurfaceBand>
  )
}

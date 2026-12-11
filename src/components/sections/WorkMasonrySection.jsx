import { useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence } from 'motion/react'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects.js'
import { EditorialContainer, EditorialGrid, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { CategoryFilter } from '../ui/CategoryFilter.jsx'
import { SoundEffectBadge } from '../ui/SoundEffectBadge.jsx'
import { ProjectDrawer } from '../overlays/ProjectDrawer.jsx'
import { ProjectCard } from './ProjectCard.jsx'

/**
 * Chapter 02 — The Inventions (#work).
 * Asymmetric comic-book project showcase featuring all six verified projects (001-006),
 * category filtering, scroll-triggered reveals, and the Case Study Drawer.
 */
export function WorkMasonrySection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(rafId)
  }, [activeCategory])

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length }
    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] ?? 0) + 1
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <SurfaceBand
      id="work"
      tone="cream"
      labelledBy="work-heading"
      className="comic-paper-texture comic-halftone border-b-4 border-ink"
    >
      <EditorialContainer className="py-16 sm:py-24 lg:py-28">
        <EditorialGrid className="items-end gap-y-8 border-b-[3px] border-ink pb-8">
          <div className="lg:col-span-6">
            <CaptionBox tone="red">CHAPTER 02 — THE INVENTIONS</CaptionBox>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <h2
                id="work-heading"
                className="font-comic text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.95] tracking-[0.03em] text-ink uppercase"
              >
                THINGS I&rsquo;VE <span className="text-spider-red">BUILT.</span>
              </h2>
              <SoundEffectBadge
                word="BAM!"
                tone="yellow"
                rotate="-6deg"
                className="hidden text-2xl sm:inline-block"
              />
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
              Six engineering projects spanning operational infrastructure, algorithmic systems, and
              real-time computer vision. Click any comic panel to open the full case study.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end">
            <CategoryFilter
              categories={PROJECT_CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
              counts={categoryCounts}
            />
          </div>
        </EditorialGrid>

        <div data-testid="project-editorial-list" className="mt-8 space-y-2 sm:mt-10">
          <AnimatePresence mode="popLayout" onExitComplete={() => ScrollTrigger.refresh()}>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </EditorialContainer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </SurfaceBand>
  )
}

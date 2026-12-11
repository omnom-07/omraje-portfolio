import { Tabs } from '@base-ui/react/tabs'
import clsx from 'clsx'

/**
 * Accessible comic-book issue tab filter built on Base UI Tabs.
 * Animates background/color only (zero layout-property transitions) for clean 375px wrapping.
 */
export function CategoryFilter({ categories, activeCategory, onChange, counts = {} }) {
  return (
    <Tabs.Root value={activeCategory} onValueChange={onChange}>
      <Tabs.List
        aria-label="Filter projects by category"
        className="comic-border comic-shadow-sm inline-flex max-w-full flex-wrap items-center gap-1.5 bg-white p-1.5"
      >
        {categories.map((category) => {
          const count = counts[category]
          return (
            <Tabs.Tab
              key={category}
              value={category}
              className={clsx(
                'comic-panel-interactive inline-flex cursor-pointer items-center gap-2 border-2 border-transparent px-3 py-1.5 font-mono text-xs font-bold tracking-[0.04em] uppercase transition-[background-color,color] duration-180 ease-out select-none sm:text-xs motion-reduce:duration-0',
                'text-ink hover:border-ink hover:bg-comic-yellow data-[active]:border-ink data-[active]:bg-spider-red data-[active]:text-white',
              )}
            >
              <span>{category}</span>
              {typeof count === 'number' && (
                <span className="font-mono text-[10px] opacity-85">[{count}]</span>
              )}
            </Tabs.Tab>
          )
        })}
      </Tabs.List>
    </Tabs.Root>
  )
}

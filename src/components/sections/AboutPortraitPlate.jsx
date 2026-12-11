import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'

/**
 * Vintage comic-book scrapbook frame for the personal sunset photograph (#origin).
 * Retains natural sky colors and appearance inside a thick-bordered halftone matte panel.
 */
export function AboutPortraitPlate({ imageSrc, fallbackSrc, imageAlt, caption, edition }) {
  return (
    <ComicPanel
      as="figure"
      tone="paper"
      shadow="blue"
      tilt="left"
      halftone
      className="mx-auto max-w-md overflow-hidden p-3 sm:p-4 lg:max-w-none"
    >
      <div className="flex items-center justify-between border-b-2 border-ink pb-2.5">
        <CaptionBox tone="red">ORIGIN · PANEL 01</CaptionBox>
        <span className="font-annotation text-xs font-bold tracking-[0.04em] text-ink">
          {edition}
        </span>
      </div>

      <div
        style={{ aspectRatio: '3 / 4' }}
        className="comic-border relative mt-3 w-full overflow-hidden bg-paper-dark"
      >
        <div className="js-portrait-parallax h-[108%] w-full -translate-y-[4%]">
          <picture className="block h-full w-full">
            {fallbackSrc && <source srcSet={imageSrc} type="image/webp" />}
            <img
              src={fallbackSrc || imageSrc}
              alt={imageAlt || caption}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </picture>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-2 border-t-2 border-ink bg-paper px-3 py-2.5 font-mono text-[11px] font-bold tracking-[0.04em] text-ink uppercase">
        <span>{caption}</span>
        <span aria-hidden="true" className="font-annotation text-xs text-classic-blue">
          #001
        </span>
      </figcaption>
    </ComicPanel>
  )
}

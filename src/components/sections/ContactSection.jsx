import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import { PORTFOLIO_DATA } from '../../data/portfolio.js'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { EditorialContainer, EditorialGrid, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { Button } from '../ui/Button.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'
import { SpeechBubble } from '../ui/SpeechBubble.jsx'

const EASE_OUT = [0.23, 1, 0.32, 1]

async function copyTextWithFallback(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return { ok: true, method: 'clipboard' }
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== 'undefined' && typeof document.execCommand === 'function') {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.select()

    try {
      const copied = document.execCommand('copy')
      if (copied) {
        return { ok: true, method: 'execCommand' }
      }
    } catch {
      // Fall through to manual guidance
    } finally {
      document.body.removeChild(textarea)
    }
  }

  return { ok: false }
}

/**
 * Final Chapter — Contact Section (#contact).
 * Bold vintage comic callout with one-click email copy, clipboard fallback, Sonner toast,
 * and structured GitHub / LinkedIn / Instagram / Email panels.
 */
export function ContactSection() {
  const { prefersReducedMotion } = useMediaCapabilities()
  const [copied, setCopied] = useState(false)
  const resetTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    const result = await copyTextWithFallback(PORTFOLIO_DATA.contact.email)

    if (result.ok) {
      setCopied(true)
      toast.success('Email copied to clipboard', {
        description: PORTFOLIO_DATA.contact.email,
      })

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
      resetTimerRef.current = setTimeout(() => {
        setCopied(false)
      }, 2000)
      return
    }

    toast.error('Clipboard unavailable', {
      description: `Please copy manually: ${PORTFOLIO_DATA.contact.email}`,
    })
  }

  const handleSocialClick = (event, item) => {
    if (!item.isPlaceholder) return
    event.preventDefault()
    toast.info(`${item.label} link placeholder`, {
      description: 'Update this URL in src/data/portfolio.js when ready.',
    })
  }

  const canObserveViewport = typeof IntersectionObserver !== 'undefined'

  return (
    <SurfaceBand
      id="contact"
      tone="paper-dark"
      labelledBy="contact-heading"
      className="comic-paper-texture comic-halftone relative overflow-hidden"
    >
      <EditorialContainer className="py-16 sm:py-24 lg:py-28">
        <motion.div
          initial={
            prefersReducedMotion || !canObserveViewport
              ? { opacity: 0 }
              : { opacity: 0, y: 12 }
          }
          {...(canObserveViewport
            ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } }
            : { animate: { opacity: 1, y: 0 } })}
          transition={{ duration: prefersReducedMotion ? 0.18 : 0.44, ease: EASE_OUT }}
        >
          <EditorialGrid className="items-start gap-y-10">
            {/* Left 7 columns: Comic callout invitation & email actions */}
            <div className="lg:col-span-7 lg:pr-6">
              <CaptionBox tone="red">{PORTFOLIO_DATA.contact.eyebrow}</CaptionBox>

              <h2
                id="contact-heading"
                className="mt-4 max-w-2xl font-comic text-[clamp(2.6rem,5.8vw,4.8rem)] leading-[0.94] tracking-[0.03em] text-ink uppercase"
              >
                {PORTFOLIO_DATA.contact.headline}
              </h2>

              <SpeechBubble tone="white" tail="bottom-left" className="mt-6 max-w-xl">
                <p className="font-display text-base leading-snug text-ink sm:text-lg">
                  {PORTFOLIO_DATA.contact.invitation}
                </p>
              </SpeechBubble>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${PORTFOLIO_DATA.contact.email}`}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-comic-yellow" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied email' : PORTFOLIO_DATA.contact.email}</span>
                </Button>

                <Button
                  href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                  variant="secondary"
                  size="lg"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open mail client</span>
                </Button>
              </div>
            </div>

            {/* Right 5 columns: Comic channel dispatch ledger */}
            <div className="lg:col-span-5">
              <ComicPanel tone="white" shadow="blue" className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                  <CaptionBox tone="yellow">TRANSMISSION CHANNELS</CaptionBox>
                  <span className="font-mono text-[10px] font-bold text-classic-blue uppercase">
                    DIRECT
                  </span>
                </div>

                <ul className="mt-4 space-y-3">
                  {PORTFOLIO_DATA.contact.links.map((item) => {
                    const isExternal = item.href.startsWith('http')
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          onClick={(event) => handleSocialClick(event, item)}
                          className="comic-panel-interactive comic-border-thin group flex items-center justify-between gap-4 bg-paper px-4 py-3 text-ink hover:bg-comic-yellow"
                        >
                          <span className="font-display text-base tracking-tight uppercase group-hover:text-spider-red sm:text-lg">
                            {item.label}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-ink-muted">
                            <span>{item.handlePlaceholder}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </ComicPanel>
            </div>
          </EditorialGrid>
        </motion.div>
      </EditorialContainer>
    </SurfaceBand>
  )
}

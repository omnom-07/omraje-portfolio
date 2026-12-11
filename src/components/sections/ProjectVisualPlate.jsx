/**
 * Vintage comic-ink architectural SVG plates acting as unmistakable visual placeholders
 * until verified project screenshots are supplied.
 */
function renderVariantArtwork(variant) {
  switch (variant) {
    case 'intelligrid':
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" role="presentation">
          <rect width="640" height="400" fill="#E8D9B8" />
          <g stroke="rgba(23,23,23,0.14)" strokeWidth="1.5">
            <line x1="96" y1="0" x2="96" y2="400" />
            <line x1="246" y1="0" x2="246" y2="400" />
            <line x1="396" y1="0" x2="396" y2="400" />
            <line x1="546" y1="0" x2="546" y2="400" />
          </g>
          <path
            d="M96 276 C175 262, 200 172, 286 172 C372 172, 412 128, 546 112"
            fill="none"
            stroke="#145A9C"
            strokeWidth="4"
          />
          <rect x="148" y="218" width="30" height="92" fill="#145A9C" stroke="#171717" strokeWidth="2.5" />
          <rect x="224" y="176" width="30" height="134" fill="#171717" stroke="#171717" strokeWidth="2.5" />
          <rect x="300" y="138" width="30" height="172" fill="#C62828" stroke="#171717" strokeWidth="2.5" />
          <rect x="376" y="192" width="30" height="118" fill="#FFFFFF" stroke="#171717" strokeWidth="2.5" />
          <rect x="452" y="122" width="30" height="188" fill="#F4C542" stroke="#171717" strokeWidth="2.5" />
          <circle cx="315" cy="138" r="9" fill="#F4C542" stroke="#171717" strokeWidth="3" />
        </svg>
      )

    case 'cargo':
      return (
        <svg viewBox="0 0 560 420" className="h-full w-full" role="presentation">
          <rect width="560" height="420" fill="#F3E8CE" />
          <g stroke="rgba(23,23,23,0.14)" strokeWidth="1.5">
            <line x1="0" y1="112" x2="560" y2="112" />
            <line x1="0" y1="308" x2="560" y2="308" />
          </g>
          <rect x="92" y="88" width="144" height="94" fill="#145A9C" stroke="#171717" strokeWidth="3" />
          <rect x="252" y="88" width="216" height="94" fill="#F4C542" stroke="#171717" strokeWidth="3" />
          <rect x="92" y="198" width="240" height="110" fill="#C62828" stroke="#171717" strokeWidth="3" />
          <rect x="348" y="198" width="120" height="110" fill="#FFFFFF" stroke="#171717" strokeWidth="3" />
          <path
            d="M92 344 Q280 310 468 344"
            fill="none"
            stroke="#171717"
            strokeWidth="3"
            strokeDasharray="7 6"
          />
          <circle cx="92" cy="344" r="7" fill="#171717" />
          <circle cx="468" cy="344" r="7" fill="#C62828" stroke="#171717" strokeWidth="2" />
        </svg>
      )

    case 'airport':
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" role="presentation">
          <rect width="640" height="400" fill="#E8D9B8" />
          <circle cx="320" cy="190" r="134" fill="#FFFFFF" stroke="#171717" strokeWidth="3" />
          <circle
            cx="320"
            cy="190"
            r="96"
            fill="none"
            stroke="#C62828"
            strokeWidth="3"
            strokeDasharray="8 6"
          />
          <line x1="116" y1="264" x2="524" y2="116" stroke="#171717" strokeWidth="5" />
          <line x1="168" y1="108" x2="472" y2="274" stroke="#145A9C" strokeWidth="3.5" />
          <circle cx="320" cy="190" r="13" fill="#F4C542" stroke="#171717" strokeWidth="3" />
          <rect x="132" y="340" width="142" height="12" fill="#171717" />
          <rect x="288" y="340" width="92" height="12" fill="#C62828" stroke="#171717" strokeWidth="2" />
        </svg>
      )

    case 'netcolor':
      return (
        <svg viewBox="0 0 500 400" className="h-full w-full" role="presentation">
          <rect width="500" height="400" fill="#F3E8CE" />
          <g stroke="#171717" strokeWidth="3">
            <line x1="140" y1="120" x2="275" y2="92" />
            <line x1="140" y1="120" x2="215" y2="235" />
            <line x1="140" y1="120" x2="118" y2="275" />
            <line x1="275" y1="92" x2="380" y2="178" />
            <line x1="275" y1="92" x2="215" y2="235" />
            <line x1="215" y1="235" x2="380" y2="178" />
            <line x1="215" y1="235" x2="328" y2="306" />
            <line x1="118" y1="275" x2="215" y2="235" />
            <line x1="380" y1="178" x2="328" y2="306" />
          </g>
          <circle cx="140" cy="120" r="22" fill="#C62828" stroke="#171717" strokeWidth="3" />
          <circle cx="275" cy="92" r="20" fill="#145A9C" stroke="#171717" strokeWidth="3" />
          <circle cx="215" cy="235" r="24" fill="#171717" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="380" cy="178" r="20" fill="#F4C542" stroke="#171717" strokeWidth="3" />
          <circle cx="118" cy="275" r="18" fill="#F4C542" stroke="#171717" strokeWidth="3" />
          <circle cx="328" cy="306" r="19" fill="#145A9C" stroke="#171717" strokeWidth="3" />
        </svg>
      )

    case 'traffic':
      return (
        <svg viewBox="0 0 640 360" className="h-full w-full" role="presentation">
          <rect width="640" height="360" fill="#E8D9B8" />
          <line x1="0" y1="180" x2="640" y2="180" stroke="rgba(23,23,23,0.18)" strokeWidth="38" />
          <line x1="320" y1="0" x2="320" y2="360" stroke="rgba(23,23,23,0.18)" strokeWidth="38" />
          <rect
            x="112"
            y="148"
            width="92"
            height="56"
            fill="#FFFFFF"
            stroke="#C62828"
            strokeWidth="3.5"
            strokeDasharray="7 4"
          />
          <rect
            x="414"
            y="152"
            width="86"
            height="50"
            fill="#FFFFFF"
            stroke="#145A9C"
            strokeWidth="3.5"
            strokeDasharray="7 4"
          />
          <rect x="286" y="102" width="68" height="156" rx="34" fill="#171717" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="320" cy="138" r="14" fill="#C62828" />
          <circle cx="320" cy="180" r="14" fill="#F4C542" />
          <circle cx="320" cy="222" r="14" fill="#145A9C" />
        </svg>
      )

    case 'drowsiness':
    default:
      return (
        <svg viewBox="0 0 560 420" className="h-full w-full" role="presentation">
          <rect width="560" height="420" fill="#F3E8CE" />
          <path
            d="M116 210 Q280 96 444 210 Q280 324 116 210 Z"
            fill="#FFFFFF"
            stroke="#171717"
            strokeWidth="4"
          />
          <circle cx="280" cy="210" r="56" fill="#145A9C" stroke="#171717" strokeWidth="3" />
          <circle cx="280" cy="210" r="22" fill="#171717" />
          <circle cx="292" cy="198" r="7" fill="#F4C542" />
          <line x1="184" y1="114" x2="376" y2="114" stroke="#C62828" strokeWidth="3" />
          <line x1="184" y1="306" x2="376" y2="306" stroke="#C62828" strokeWidth="3" />
          <circle cx="196" cy="210" r="5" fill="#C62828" stroke="#171717" strokeWidth="2" />
          <circle cx="364" cy="210" r="5" fill="#C62828" stroke="#171717" strokeWidth="2" />
        </svg>
      )
  }
}

/**
 * Comic-framed visual placeholder artwork keyed to each project's domain.
 */
export function ProjectVisualPlate({ variant, index }) {
  return (
    <div className="comic-halftone relative h-full w-full select-none">
      {renderVariantArtwork(variant)}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between border-2 border-ink bg-comic-yellow px-3 py-1">
        <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-ink uppercase">
          Visual Placeholder
        </span>
        <span className="font-mono text-[10px] font-bold text-spider-red">FIG. {index}</span>
      </div>
    </div>
  )
}

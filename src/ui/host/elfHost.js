/**
 * Inline fed-up elf host (SVG). Mouth and eyelids are driven via data attributes + CSS.
 */
export function elfHostSvgHtml() {
  return `
    <svg
      class="host-elf"
      viewBox="0 0 280 320"
      role="img"
      aria-label="Elf game host"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hostElfHat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#e84552" />
          <stop offset="100%" stop-color="#a81e2a" />
        </linearGradient>
        <linearGradient id="hostElfSkin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f5d4b8" />
          <stop offset="100%" stop-color="#d9a87c" />
        </linearGradient>
        <filter id="hostElfShadow" x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.35" />
        </filter>
      </defs>
      <g filter="url(#hostElfShadow)">
        <ellipse cx="140" cy="298" rx="72" ry="14" fill="rgba(0,0,0,0.28)" />
        <!-- Hat -->
        <path
          fill="url(#hostElfHat)"
          d="M58 118 Q140 28 222 118 L205 142 Q140 78 75 142 Z"
        />
        <circle cx="215" cy="112" r="14" fill="#f4f8f5" stroke="#ccc" stroke-width="2" />
        <!-- Face -->
        <ellipse cx="140" cy="168" rx="78" ry="88" fill="url(#hostElfSkin)" />
        <!-- Ears -->
        <ellipse cx="62" cy="168" rx="22" ry="30" fill="url(#hostElfSkin)" transform="rotate(-18 62 168)" />
        <ellipse cx="218" cy="168" rx="22" ry="30" fill="url(#hostElfSkin)" transform="rotate(18 218 168)" />
        <!-- Brows (unimpressed) -->
        <path fill="none" stroke="#6b4a35" stroke-width="5" stroke-linecap="round" d="M88 128 Q108 118 128 128" />
        <path fill="none" stroke="#6b4a35" stroke-width="5" stroke-linecap="round" d="M152 128 Q172 118 192 128" />
        <!-- Eyes -->
        <g class="host-elf__eyes" data-host-eyes>
          <ellipse class="host-elf__eye" cx="108" cy="158" rx="11" ry="14" fill="#fff" />
          <ellipse class="host-elf__eye" cx="172" cy="158" rx="11" ry="14" fill="#fff" />
          <circle cx="110" cy="160" r="5.5" fill="#2d4a38" />
          <circle cx="174" cy="160" r="5.5" fill="#2d4a38" />
          <ellipse class="host-elf__lid host-elf__lid--left" cx="108" cy="158" rx="12" ry="14" fill="url(#hostElfSkin)" />
          <ellipse class="host-elf__lid host-elf__lid--right" cx="172" cy="158" rx="12" ry="14" fill="url(#hostElfSkin)" />
        </g>
        <!-- Nose -->
        <ellipse cx="140" cy="178" rx="8" ry="6" fill="#c98d65" />
        <!-- Mouth -->
        <g class="host-elf__mouth" data-host-mouth>
          <path
            class="host-elf__mouth-closed"
            fill="none"
            stroke="#8b4a42"
            stroke-width="4"
            stroke-linecap="round"
            d="M118 198 Q140 208 162 198"
          />
          <ellipse
            class="host-elf__mouth-open"
            cx="140"
            cy="202"
            rx="16"
            ry="10"
            fill="#5c2828"
          />
        </g>
        <!-- Collar -->
        <path fill="#1a6b4f" d="M78 238 Q140 268 202 238 L202 252 Q140 278 78 252 Z" />
        <path fill="#f4c14f" d="M95 246 L108 268 L122 246 M158 246 L172 268 L185 246" opacity="0.9" />
      </g>
    </svg>`;
}
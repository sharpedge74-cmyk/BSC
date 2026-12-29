/**
 * Accessible inline SVG diagrams using theme-aware CSS variables so they stay
 * crisp and readable in both Warm Alabaster (light) and Evening Linen (dark) themes.
 */

export function TapePlacementDiagram() {
  return (
    <figure className="rounded-lg border border-line bg-surface-card p-5">
      <svg
        viewBox="0 0 420 220"
        className="h-auto w-full"
        role="img"
        aria-labelledby="tape-diag-title tape-diag-desc"
      >
        <title id="tape-diag-title">Horizontal tape placement for bust and underbust</title>
        <desc id="tape-diag-desc">
          Side-by-side torso line illustration showing two level horizontal measuring lines:
          the fuller bust line across the fullest part of the chest, and the underbust line
          directly beneath the breast fold, parallel to the floor.
        </desc>

        <line
          x1="24"
          y1="196"
          x2="396"
          y2="196"
          stroke="var(--bsp-line-strong)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <text x="24" y="212" fill="var(--bsp-ink-subtle)" fontSize="11" fontFamily="DM Sans, sans-serif">
          Keep both tape lines parallel to the floor
        </text>

        <g transform="translate(55, 22)">
          <text
            x="48"
            y="0"
            textAnchor="middle"
            fill="var(--bsp-ink-muted)"
            fontSize="11"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
          >
            FRONT VIEW
          </text>
          <path
            d="M28 18 L68 18 C76 26 84 44 82 70 C84 88 82 104 74 114 L70 156 M28 18 C20 26 12 44 14 70 C12 88 14 104 22 114 L26 156"
            fill="var(--bsp-surface)"
            stroke="var(--bsp-diag-outline)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22 76 C30 92 44 92 48 80 C52 92 66 92 74 76"
            fill="none"
            stroke="var(--bsp-ink-subtle)"
            strokeWidth="1.2"
          />
          <line
            x1="0"
            y1="74"
            x2="96"
            y2="74"
            stroke="var(--bsp-diag-bust)"
            strokeWidth="2.5"
            strokeDasharray="6 3"
          />
          <circle cx="0" cy="74" r="3.5" fill="var(--bsp-diag-bust)" />
          <line x1="0" y1="100" x2="96" y2="100" stroke="var(--bsp-diag-under)" strokeWidth="2.5" />
          <circle cx="0" cy="100" r="3.5" fill="var(--bsp-diag-under)" />
        </g>

        <g transform="translate(215, 22)">
          <text
            x="36"
            y="0"
            textAnchor="middle"
            fill="var(--bsp-ink-muted)"
            fontSize="11"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
          >
            SIDE CHECK
          </text>
          <path
            d="M26 18 L48 18 C52 34 54 50 62 66 C74 78 68 96 52 102 L48 156 M26 18 C20 42 20 84 24 156"
            fill="var(--bsp-surface)"
            stroke="var(--bsp-diag-outline)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="6"
            y1="74"
            x2="78"
            y2="74"
            stroke="var(--bsp-diag-bust)"
            strokeWidth="2.5"
            strokeDasharray="6 3"
          />
          <line x1="6" y1="100" x2="78" y2="100" stroke="var(--bsp-diag-under)" strokeWidth="2.5" />
        </g>

        <g transform="translate(310, 82)">
          <line
            x1="0"
            y1="8"
            x2="22"
            y2="8"
            stroke="var(--bsp-diag-bust)"
            strokeWidth="2.5"
            strokeDasharray="5 2"
          />
          <text x="28" y="12" fill="var(--bsp-ink)" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Full Bust
          </text>
          <text x="28" y="26" fill="var(--bsp-ink-muted)" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            Snug, no squishing
          </text>

          <line x1="0" y1="54" x2="22" y2="54" stroke="var(--bsp-diag-under)" strokeWidth="2.5" />
          <text x="28" y="58" fill="var(--bsp-ink)" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Underbust
          </text>
          <text x="28" y="72" fill="var(--bsp-ink-muted)" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            Level under breast fold
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
        Check your back in a mirror to confirm the tape stays level—dipping or lifting changes the reading by an inch or more.
      </figcaption>
    </figure>
  );
}

export function SixMeasurementDiagram() {
  return (
    <figure className="rounded-lg border border-line bg-surface-card p-5">
      <svg
        viewBox="0 0 540 165"
        className="h-auto w-full"
        role="img"
        aria-labelledby="six-diag-title six-diag-desc"
      >
        <title id="six-diag-title">Three bust measuring positions for Advanced Mode</title>
        <desc id="six-diag-desc">
          Three simple side-profile posture icons illustrating standing upright, leaning forward
          at a 90-degree angle, and lying flat on the back while measuring the fullest part of the bust.
        </desc>

        <g transform="translate(20, 14)">
          <rect x="0" y="0" width="150" height="122" rx="6" fill="var(--bsp-canvas)" stroke="var(--bsp-line)" />
          <text x="75" y="22" textAnchor="middle" fill="var(--bsp-ink)" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
            1. Standing
          </text>
          <path
            d="M66 36 L66 104 M66 48 C82 54 90 66 78 78 L66 80"
            fill="var(--bsp-accent-soft)"
            stroke="var(--bsp-diag-outline)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="66" cy="34" r="5" fill="var(--bsp-surface)" stroke="var(--bsp-diag-outline)" strokeWidth="1.5" />
          <line x1="52" y1="67" x2="94" y2="67" stroke="var(--bsp-diag-bust)" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="75" y="114" textAnchor="middle" fill="var(--bsp-ink-muted)" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            Arms relaxed at sides
          </text>
        </g>

        <g transform="translate(195, 14)">
          <rect x="0" y="0" width="150" height="122" rx="6" fill="var(--bsp-canvas)" stroke="var(--bsp-line)" />
          <text x="75" y="22" textAnchor="middle" fill="var(--bsp-ink)" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
            2. Leaning (90°)
          </text>
          <path
            d="M44 102 L44 64 L102 64"
            fill="none"
            stroke="var(--bsp-diag-outline)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="108" cy="64" r="5" fill="var(--bsp-surface)" stroke="var(--bsp-diag-outline)" strokeWidth="1.5" />
          <path d="M74 64 C74 82 88 86 92 64" fill="var(--bsp-accent-soft)" stroke="var(--bsp-diag-outline)" strokeWidth="1.4" />
          <line x1="83" y1="54" x2="83" y2="92" stroke="var(--bsp-diag-bust)" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="75" y="114" textAnchor="middle" fill="var(--bsp-ink-muted)" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            Bend forward at waist
          </text>
        </g>

        <g transform="translate(370, 14)">
          <rect x="0" y="0" width="150" height="122" rx="6" fill="var(--bsp-canvas)" stroke="var(--bsp-line)" />
          <text x="75" y="22" textAnchor="middle" fill="var(--bsp-ink)" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
            3. Lying Flat
          </text>
          <line x1="22" y1="86" x2="128" y2="86" stroke="var(--bsp-line-strong)" strokeWidth="1.5" />
          <path d="M30 85 L108 85" fill="none" stroke="var(--bsp-diag-outline)" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="114" cy="80" r="5" fill="var(--bsp-surface)" stroke="var(--bsp-diag-outline)" strokeWidth="1.5" />
          <path d="M74 85 C74 66 90 66 94 85" fill="var(--bsp-accent-soft)" stroke="var(--bsp-diag-outline)" strokeWidth="1.4" />
          <line x1="84" y1="60" x2="84" y2="94" stroke="var(--bsp-diag-bust)" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="75" y="114" textAnchor="middle" fill="var(--bsp-ink-muted)" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            On your back, soft breath
          </text>
        </g>

        <text x="270" y="154" textAnchor="middle" fill="var(--bsp-ink-subtle)" fontSize="11" fontFamily="DM Sans, sans-serif">
          Combine these three bust readings with Loose, Snug, and Tight underbust readings for multi-measurement accuracy.
        </text>
      </svg>
    </figure>
  );
}

export function SisterSizeDiagonalDiagram() {
  const rows = [
    { band: '30', cells: ['30B', '30C', '30D', '30DD'], hi: 2 },
    { band: '32', cells: ['32B', '32C', '32D', '32DD'], hi: 1 },
    { band: '34', cells: ['34B', '34C', '34D', '34DD'], hi: 0 },
  ];
  return (
    <figure className="rounded-lg border border-line bg-surface-card p-5">
      <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        Same Cup Volume Diagonal · UK 32C Family
      </div>
      <div className="grid grid-cols-5 gap-2 text-center font-mono text-sm tabular-nums">
        <div className="py-2 text-xs font-sans font-semibold text-ink-subtle">Band</div>
        <div className="py-2 text-xs font-sans text-ink-subtle">Col 1</div>
        <div className="py-2 text-xs font-sans text-ink-subtle">Col 2</div>
        <div className="py-2 text-xs font-sans text-ink-subtle">Col 3</div>
        <div className="py-2 text-xs font-sans text-ink-subtle">Col 4</div>
        {rows.map((row, rIdx) => (
          <div key={row.band} className="contents">
            <div className="flex items-center justify-center rounded bg-surface py-2.5 text-xs font-semibold text-ink-muted">
              {row.band}
            </div>
            {row.cells.map((cell, cIdx) => {
              const isMatch = cIdx === row.hi;
              const isCenter = rIdx === 1 && cIdx === 1;
              return (
                <div
                  key={cell}
                  className={`flex items-center justify-center rounded py-2.5 border ${
                    isCenter
                      ? 'border-accent-fill bg-accent-fill text-white font-semibold'
                      : isMatch
                      ? 'border-accent/40 bg-accent-soft text-accent font-semibold'
                      : 'border-line bg-canvas text-ink-muted'
                  }`}
                >
                  {cell}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
        Moving down one band (32 → 30) means going up one cup (C → D). Moving up one band (32 → 34) means going down one cup (C → B). All three highlighted sizes—<strong>30D, 32C, and 34B</strong>—hold roughly the same cup volume.
      </figcaption>
    </figure>
  );
}

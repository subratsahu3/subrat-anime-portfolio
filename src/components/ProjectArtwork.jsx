/**
 * Crisp geometric vector thumbnails in the Aizen (royal violet) × Ichigo (crimson-orange)
 * palette, echoing the custom vector card thumbnails on the reference portfolio.
 */
export default function ProjectArtwork({ variant, id }) {
  const gradId = `reiatsu-grad-${id}-${variant}`;
  const glowId = `reiatsu-glow-${id}-${variant}`;

  return (
    <svg
      viewBox="0 0 400 225"
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="45%" stopColor="#6d28d9" />
          <stop offset="78%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <radialGradient id={glowId} cx="55%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#dc2626" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#050508" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="225" fill="#09070f" />
      <rect width="400" height="225" fill={`url(#${glowId})`} />

      {/* Subtle tactical grid */}
      <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
        <line x1="0" y1="56" x2="400" y2="56" />
        <line x1="0" y1="112" x2="400" y2="112" />
        <line x1="0" y1="168" x2="400" y2="168" />
        <line x1="100" y1="0" x2="100" y2="225" />
        <line x1="200" y1="0" x2="200" y2="225" />
        <line x1="300" y1="0" x2="300" y2="225" />
      </g>

      {variant === 'prism' && (
        <g>
          <polygon points="200,32 276,162 124,162" fill="none" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <polygon points="200,58 248,144 152,144" fill={`url(#${gradId})`} fillOpacity="0.18" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          <line x1="88" y1="142" x2="312" y2="82" stroke={`url(#${gradId})`} strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="200" cy="112" r="8" fill="#f8fafc" />
        </g>
      )}

      {variant === 'bars' && (
        <g>
          {[48, 86, 64, 128, 96, 152, 118].map((h, i) => (
            <rect
              key={i}
              x={82 + i * 36}
              y={182 - h}
              width="20"
              height={h}
              rx="3"
              fill={i >= 4 ? `url(#${gradId})` : 'rgba(255,255,255,0.16)'}
              opacity={0.9}
            />
          ))}
          <polyline
            points="92,134 128,96 164,118 200,54 236,86 272,36 308,66"
            fill="none"
            stroke="#f8fafc"
            strokeWidth="1.8"
            strokeOpacity="0.7"
          />
        </g>
      )}

      {variant === 'wave' && (
        <g fill="none">
          <path d="M20,145 Q110,45 200,115 T380,82" stroke={`url(#${gradId})`} strokeWidth="3.2" />
          <path d="M20,162 Q115,75 200,132 T380,104" stroke="rgba(255,255,255,0.38)" strokeWidth="1.4" />
          <path d="M20,128 Q105,22 200,98 T380,62" stroke="#a855f7" strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="200" cy="115" r="5" fill="#f97316" />
        </g>
      )}

      {variant === 'grid' && (
        <g>
          <rect x="92" y="46" width="96" height="62" rx="8" fill="rgba(168,85,247,0.14)" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          <rect x="206" y="46" width="102" height="132" rx="8" fill="rgba(249,115,22,0.1)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
          <rect x="92" y="122" width="96" height="56" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />
          <line x1="224" y1="80" x2="288" y2="80" stroke={`url(#${gradId})`} strokeWidth="3" strokeLinecap="round" />
          <line x1="224" y1="100" x2="270" y2="100" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {variant === 'shield' && (
        <g>
          <path
            d="M200,34 L274,64 L262,140 C252,172 226,188 200,198 C174,188 148,172 138,140 L126,64 Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.16"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
          />
          <path
            d="M200,62 L242,80 L234,132 C227,152 214,162 200,170 C186,162 173,152 166,132 L158,80 Z"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.3"
          />
          <circle cx="200" cy="112" r="10" fill="#f8fafc" />
        </g>
      )}

      {variant === 'nodes' && (
        <g>
          <g stroke={`url(#${gradId})`} strokeWidth="1.6" strokeOpacity="0.8">
            <line x1="110" y1="74" x2="200" y2="112" />
            <line x1="290" y1="68" x2="200" y2="112" />
            <line x1="128" y1="168" x2="200" y2="112" />
            <line x1="278" y1="162" x2="200" y2="112" />
            <line x1="110" y1="74" x2="290" y2="68" strokeOpacity="0.3" />
          </g>
          {[
            [110, 74, 9],
            [290, 68, 9],
            [128, 168, 8],
            [278, 162, 8],
            [200, 112, 16],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill={i === 4 ? `url(#${gradId})` : '#0f0c18'}
              stroke="#f8fafc"
              strokeWidth={i === 4 ? 2 : 1.5}
            />
          ))}
        </g>
      )}

      {variant === 'diamond' && (
        <g transform="translate(200,112)">
          <rect x="-54" y="-54" width="108" height="108" transform="rotate(45)" fill="none" stroke={`url(#${gradId})`} strokeWidth="2.4" />
          <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" fill={`url(#${gradId})`} fillOpacity="0.2" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
          <circle r="7" fill="#ffffff" />
        </g>
      )}

      {variant === 'slash' && (
        <g>
          <path d="M55,185 Q195,95 345,38" stroke={`url(#${gradId})`} strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.22" />
          <path d="M55,185 Q195,95 345,38" stroke={`url(#${gradId})`} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M72,196 Q208,110 356,54" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </g>
      )}

      {variant === 'eclipse' && (
        <g>
          <circle cx="200" cy="112" r="56" fill="none" stroke={`url(#${gradId})`} strokeWidth="3" />
          <circle cx="200" cy="112" r="46" fill="#050508" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="78" y1="168" x2="322" y2="56" stroke={`url(#${gradId})`} strokeWidth="2.4" />
          <circle cx="238" cy="76" r="10" fill="#f97316" opacity="0.65" />
        </g>
      )}
    </svg>
  );
}

import { useReducedMotion } from 'motion/react'

const SVG_NODES = [
  { label: 'Discovery', x: 96, y: 138, anchor: 'end' as const },
  { label: 'Requirements', x: 168, y: 58, anchor: 'middle' as const },
  { label: 'Design', x: 318, y: 108, anchor: 'start' as const },
  { label: 'Engineering', x: 326, y: 268, anchor: 'start' as const },
  { label: 'Outcomes', x: 136, y: 322, anchor: 'middle' as const },
]

export function HeroVisualFallback() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className="relative flex aspect-square w-full max-w-105 items-center justify-center lg:max-w-none"
      role="img"
      aria-label="Diagram of a central product core connected to discovery, requirements, design, engineering and outcomes nodes"
    >
      <svg
        viewBox="0 0 420 420"
        className="size-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#0f766e" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0a1020" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="205" r="150" fill="url(#coreGlow)" />

        {[78, 118, 152].map((r) => (
          <circle
            key={r}
            cx="210"
            cy="205"
            r={r}
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.18"
            strokeDasharray="4 6"
          />
        ))}

        <g>
          {SVG_NODES.map((node) => (
            <line
              key={node.label}
              x1="210"
              y1="205"
              x2={node.x}
              y2={node.y}
              stroke="#5eead4"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="5 5"
              className={reduceMotion ? undefined : 'motion-safe:animate-dash-flow'}
            />
          ))}
        </g>

        <g style={{ transformOrigin: '210px 205px' }}>
          <polygon
            points="210,152 256,179 256,231 210,258 164,231 164,179"
            fill="#0f766e"
            fillOpacity="0.85"
            stroke="#5eead4"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          <polygon
            points="210,152 210,205 256,179"
            fill="#14b8a6"
            fillOpacity="0.45"
          />
          <polygon
            points="210,205 256,231 256,179"
            fill="#0a1020"
            fillOpacity="0.35"
          />
          <polygon
            points="210,205 256,231 210,258"
            fill="#115e59"
            fillOpacity="0.7"
          />
          <polygon
            points="210,205 210,258 164,231"
            fill="#134e4a"
            fillOpacity="0.8"
          />
          <polygon
            points="210,205 164,231 164,179"
            fill="#0f766e"
            fillOpacity="0.55"
          />
          <polygon
            points="210,205 164,179 210,152"
            fill="#2dd4bf"
            fillOpacity="0.35"
          />
          <polygon
            points="210,124 282,165 282,245 210,286 138,245 138,165"
            fill="none"
            stroke="#5eead4"
            strokeOpacity="0.25"
            strokeWidth="0.8"
          />
        </g>

        <g>
          {SVG_NODES.map((node, i) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r="12"
                fill="none"
                stroke="#5eead4"
                strokeOpacity="0.3"
                className={reduceMotion ? undefined : 'motion-safe:animate-node-breathe'}
                style={{ animationDelay: `${i * 0.5}s` }}
              />
              <rect
                x={node.x - 5.5}
                y={node.y - 5.5}
                width="11"
                height="11"
                transform={`rotate(45 ${node.x} ${node.y})`}
                fill="#0a1020"
                stroke="#5eead4"
                strokeWidth="1.4"
              />
              <circle cx={node.x} cy={node.y} r="2.2" fill="#99f6e4" />
            </g>
          ))}
        </g>
      </svg>

      <ul className="pointer-events-none absolute inset-0" aria-hidden="true">
        {SVG_NODES.map((node) => {
          const left = `${(node.x / 420) * 100}%`
          const top = `${(node.y / 420) * 100}%`
          const offset =
            node.anchor === 'end'
              ? '-translate-x-[calc(100%+14px)] -translate-y-1/2'
              : node.anchor === 'start'
                ? 'translate-x-[14px] -translate-y-1/2'
                : '-translate-x-1/2 -translate-y-[calc(100%+12px)]'
          return (
            <li
              key={node.label}
              style={{ left, top }}
              className={`absolute ${offset} inline-flex items-center gap-1.5 rounded-sm border border-white/10 bg-ink-950/85 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] whitespace-nowrap text-teal-300 uppercase`}
            >
              <span className="size-1 rounded-full bg-teal-300" />
              {node.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

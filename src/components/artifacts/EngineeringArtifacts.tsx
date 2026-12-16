import { Check, CircleDot, Clock3, GitBranch } from 'lucide-react'
import type { EngineeringStage } from '../../data/portfolio'
import { ArtifactFrame } from './ArtifactFrame'

type Artifact = EngineeringStage['artifact']

function DependencyMapSvg({ artifact }: { artifact: Extract<Artifact, { kind: 'dependency-map' }> }) {
  const nodeById = new Map(artifact.nodes.map((n) => [n.id, n]))
  return (
    <div>
      <svg
        viewBox="0 0 480 290"
        className="h-auto w-full"
        role="img"
        aria-label="Dependency map connecting Product and BA, External API Partner, Engineering, QA and Operations, and Release and Support"
      >
        <defs>
          <marker id="dep-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1L7 4L0 7Z" fill="#5eead4" fillOpacity="0.75" />
          </marker>
        </defs>

        {artifact.links.map((link) => {
          const from = nodeById.get(link.from)
          const to = nodeById.get(link.to)
          if (!from || !to) return null
          const x1 = (from.x / 100) * 480
          const y1 = (from.y / 100) * 290
          const x2 = (to.x / 100) * 480
          const y2 = (to.y / 100) * 290
          const dx = x2 - x1
          const dy = y2 - y1
          const len = Math.hypot(dx, dy) || 1
          const sx = x1 + (dx / len) * 44
          const sy = y1 + (dy / len) * 26
          const ex = x2 - (dx / len) * 46
          const ey = y2 - (dy / len) * 28
          const mx = (sx + ex) / 2
          const my = (sy + ey) / 2
          return (
            <g key={`${link.from}-${link.to}`}>
              <line
                x1={sx}
                y1={sy}
                x2={ex}
                y2={ey}
                stroke="#5eead4"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                markerEnd="url(#dep-arrow)"
              />
              <rect x={mx - 48} y={my - 9} width="96" height="16" rx="2" fill="#101a2e" />
              <text
                x={mx}
                y={my + 2.5}
                textAnchor="middle"
                fill="#b6c2d4"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                {link.label}
              </text>
            </g>
          )
        })}

        {artifact.nodes.map((node) => {
          const cx = (node.x / 100) * 480
          const cy = (node.y / 100) * 290
          const isBa = node.role === 'ba'
          const isExternal = node.role === 'external'
          return (
            <g key={node.id}>
              <rect
                x={cx - 66}
                y={cy - 22}
                width="132"
                height="44"
                rx="3"
                fill={isBa ? '#0f766e' : '#152136'}
                fillOpacity={isBa ? 0.55 : 1}
                stroke={isBa ? '#5eead4' : isExternal ? '#94a3b8' : '#31435f'}
                strokeWidth={isBa ? 1.4 : 1}
                strokeDasharray={isExternal ? '4 3' : undefined}
              />
              <text
                x={cx}
                y={cy - 3}
                textAnchor="middle"
                fill="#faf9f6"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.label}
              </text>
              <text
                x={cx}
                y={cy + 12}
                textAnchor="middle"
                fill={isBa ? '#99f6e4' : '#94a3b8'}
                fontSize="8.5"
                fontFamily="var(--font-mono)"
              >
                {node.sublabel}
              </text>
            </g>
          )
        })}
      </svg>
      <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
        {artifact.notes.map((note) => (
          <li key={note} className="flex gap-2.5 text-xs leading-relaxed text-ink-300">
            <GitBranch aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-teal-300" />
            {note}
          </li>
        ))}
      </ul>
    </div>
  )
}

function BehaviourSpec({ artifact }: { artifact: Extract<Artifact, { kind: 'behaviour-spec' }> }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">Illustrative system behaviour specification for a scheduled payment instruction</caption>
      <tbody className="divide-y divide-white/10">
        {artifact.rows.map((row) => (
          <tr key={row.aspect}>
            <th
              scope="row"
              className="w-28 py-2.5 pr-3 align-top font-mono text-[10px] font-medium tracking-wide text-teal-300 uppercase sm:w-36"
            >
              {row.aspect}
            </th>
            <td className="py-2.5 text-xs leading-relaxed text-ink-200 sm:text-sm">
              {row.specification}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function AcceptanceScenarios({ artifact }: { artifact: Extract<Artifact, { kind: 'acceptance-scenarios' }> }) {
  return (
    <div className="space-y-4">
      {artifact.scenarios.map((scenario) => {
        const isHappy = scenario.type === 'Happy path'
        return (
          <div key={scenario.title} className="border-l-2 border-teal-400/70 pl-4">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold text-white">{scenario.title}</h4>
              <span
                className={`rounded-sm px-1.5 py-0.5 font-mono text-[9px] tracking-wide uppercase ${
                  isHappy ? 'bg-teal-300/15 text-teal-300' : 'bg-white/10 text-ink-200'
                }`}
              >
                {scenario.type}
              </span>
            </div>
            <dl className="mt-2.5 space-y-1.5">
              {(['given', 'when', 'then'] as const).map((kw) => (
                <div key={kw} className="grid grid-cols-[3.5rem_1fr] gap-2 text-xs leading-relaxed sm:text-sm">
                  <dt className="font-mono font-semibold text-teal-300 uppercase">{kw}</dt>
                  <dd className="text-ink-200">{scenario[kw]}</dd>
                </div>
              ))}
            </dl>
          </div>
        )
      })}
    </div>
  )
}

function ValidationChecklist({ artifact }: { artifact: Extract<Artifact, { kind: 'validation-checklist' }> }) {
  return (
    <ul className="divide-y divide-white/10">
      {artifact.items.map((item) => (
        <li key={item.check} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
          <span
            className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-sm border ${
              item.status === 'Confirmed'
                ? 'border-teal-300 bg-teal-300/15 text-teal-300'
                : 'border-ink-600 bg-ink-850 text-ink-300'
            }`}
          >
            {item.status === 'Confirmed' ? (
              <Check aria-hidden="true" className="size-3" strokeWidth={3} />
            ) : item.status === 'In review' ? (
              <Clock3 aria-hidden="true" className="size-3" />
            ) : (
              <CircleDot aria-hidden="true" className="size-3" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">{item.check}</span>
              <span className="font-mono text-[9px] tracking-[0.12em] text-ink-400 uppercase">
                {item.status}
              </span>
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-300">{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

function ReleaseLoop({ artifact }: { artifact: Extract<Artifact, { kind: 'release-loop' }> }) {
  const positions = [
    { x: 26, y: 26 },
    { x: 74, y: 26 },
    { x: 74, y: 74 },
    { x: 26, y: 74 },
  ]
  return (
    <div>
      <svg
        viewBox="0 0 400 220"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Release-readiness loop: dependency check, stakeholder communication, deployment support, and post-launch follow-up feeding back into the next cycle"
      >
        <defs>
          <marker id="loop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1L7 4L0 7Z" fill="#5eead4" />
          </marker>
        </defs>
        <path d="M118 56 H262" stroke="#5eead4" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#loop-arrow)" />
        <path d="M308 70 V150" stroke="#5eead4" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#loop-arrow)" />
        <path d="M282 164 H118" stroke="#5eead4" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#loop-arrow)" />
        <path d="M92 150 V70" stroke="#5eead4" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#loop-arrow)" />

        <circle cx="200" cy="110" r="28" fill="#0f766e" fillOpacity="0.35" stroke="#5eead4" strokeOpacity="0.6" />
        <text x="200" y="107" textAnchor="middle" fill="#99f6e4" fontSize="9" fontFamily="var(--font-mono)">NEXT</text>
        <text x="200" y="119" textAnchor="middle" fill="#99f6e4" fontSize="9" fontFamily="var(--font-mono)">SPRINT</text>

        {artifact.steps.map((step, i) => {
          const pos = positions[i]
          const cx = (pos.x / 100) * 400
          const cy = (pos.y / 100) * 220
          return (
            <g key={step.label}>
              <rect x={cx - 78} y={cy - 16} width="156" height="32" rx="3" fill="#152136" stroke="#2dd4bf" strokeOpacity="0.6" />
              <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans)">
                {step.label}
              </text>
            </g>
          )
        })}
      </svg>
      <ol className="mt-3 grid grid-cols-1 gap-2 border-t border-white/10 pt-3 sm:grid-cols-2">
        {artifact.steps.map((step, i) => (
          <li key={step.label} className="text-xs leading-relaxed text-ink-300">
            <span className="font-mono text-[10px] text-teal-300">0{i + 1} </span>
            <strong className="font-semibold text-ink-200">{step.label}:</strong> {step.detail}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function EngineeringArtifact({ artifact, label }: { artifact: Artifact; label: string }) {
  const meta =
    artifact.kind === 'dependency-map'
      ? '5 actors · 4 handoffs'
      : artifact.kind === 'behaviour-spec'
        ? 'v1.0 · Generic payment rule'
        : artifact.kind === 'acceptance-scenarios'
          ? '2 scenarios · BDD format'
          : artifact.kind === 'validation-checklist'
            ? '5 readiness checks'
            : '4-step feedback loop'

  return (
    <ArtifactFrame label={label} meta={meta} dark>
      {artifact.kind === 'dependency-map' ? <DependencyMapSvg artifact={artifact} /> : null}
      {artifact.kind === 'behaviour-spec' ? <BehaviourSpec artifact={artifact} /> : null}
      {artifact.kind === 'acceptance-scenarios' ? <AcceptanceScenarios artifact={artifact} /> : null}
      {artifact.kind === 'validation-checklist' ? <ValidationChecklist artifact={artifact} /> : null}
      {artifact.kind === 'release-loop' ? <ReleaseLoop artifact={artifact} /> : null}
    </ArtifactFrame>
  )
}

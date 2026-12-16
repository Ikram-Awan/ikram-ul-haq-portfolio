import { ArrowRight, Check } from 'lucide-react'
import { SANITIZED_ARTIFACT_NOTICE, type ProcessFlowNode, type SampleStory } from '../../data/portfolio'
import { ArtifactFrame } from './ArtifactFrame'

export function SampleStoryArtifact({ story }: { story: SampleStory }) {
  return (
    <div className="space-y-4">
      <ArtifactFrame
        label="Sample backlog item"
        meta={`${story.id} · Priority: ${story.priority} · ${story.estimate}`}
        notice={SANITIZED_ARTIFACT_NOTICE}
      >
        <div className="border-l-2 border-teal-700 pl-4">
          <h4 className="font-display text-lg font-medium text-slate-900">{story.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 italic">“{story.userStory}”</p>
        </div>
        <div className="mt-4">
          <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-teal-700 uppercase">
            Acceptance criteria
          </p>
          <ol className="mt-2 space-y-2">
            {story.acceptanceCriteria.map((criterion, i) => (
              <li key={criterion} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                <span className="font-mono text-[10px] text-teal-700 tabular">AC{i + 1}</span>
                {criterion}
              </li>
            ))}
          </ol>
        </div>
      </ArtifactFrame>

      <ArtifactFrame label="Requirements-to-validation checklist" meta="Traceability check">
        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {story.checklist.map((item) => (
            <li key={item.label} className="flex items-center gap-2.5 text-sm text-slate-700">
              <span
                className={`inline-flex size-5 shrink-0 items-center justify-center rounded-sm border ${
                  item.done ? 'border-teal-700 bg-teal-700/10 text-teal-700' : 'border-paper-300'
                }`}
              >
                {item.done ? <Check aria-hidden="true" className="size-3" strokeWidth={3} /> : null}
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </ArtifactFrame>
    </div>
  )
}

export function ProcessFlowArtifact({ steps }: { steps: ProcessFlowNode[] }) {
  return (
    <ArtifactFrame
      label="Generic feature-delivery pathway"
      meta="5 stages · Discovery to measurement"
      notice={SANITIZED_ARTIFACT_NOTICE}
    >
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.label} className="relative border border-paper-300 bg-paper-100 p-3">
            <span className="font-mono text-[9px] text-teal-700 tabular">0{index + 1}</span>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{step.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.sublabel}</p>
            {index < steps.length - 1 ? (
              <ArrowRight
                aria-hidden="true"
                className="absolute top-1/2 -right-2.5 z-10 hidden size-3 -translate-y-1/2 text-teal-700 lg:block"
              />
            ) : null}
          </li>
        ))}
      </ol>
    </ArtifactFrame>
  )
}

import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import type { ModelComparisonRow } from '../../data/portfolio'

const MAX_F1 = 62

export function ModelComparisonChart({ rows }: { rows: ModelComparisonRow[] }) {
  const reduceMotion = useReducedMotion()
  const [showTable, setShowTable] = useState(false)

  const honestRows = rows.filter((r) => !r.invalid)
  const invalidRows = rows.filter((r) => r.invalid)

  const renderRow = (row: ModelComparisonRow, index: number, offsetY: number) => {
    const y = offsetY + index * 30
    const barWidth = (row.f1 / MAX_F1) * 260
    return (
      <g key={row.model}>
        {row.highlight ? (
          <rect x="0" y={y - 3} width="440" height="27" rx="2" fill="#0f766e" fillOpacity="0.08" />
        ) : null}
        <text
          x="0"
          y={y + 13}
          fill={row.invalid ? '#64748b' : row.highlight ? '#0f766e' : '#1f2937'}
          fontSize="10"
          fontWeight={row.highlight ? 700 : 500}
          fontFamily="var(--font-sans)"
        >
          {row.model}
        </text>
        <motion.rect
          x="152"
          y={y + 4}
          width={barWidth}
          height="10"
          rx="1"
          fill={row.invalid ? '#94a3b8' : row.highlight ? '#0f766e' : '#5eead4'}
          fillOpacity={row.invalid ? 0.55 : row.highlight ? 1 : 0.75}
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.65, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '152px center' }}
        />
        {row.invalid ? (
          <text x="156" y={y + 12.5} fill="#faf9f6" fontSize="8" fontFamily="var(--font-mono)">
            INVALID
          </text>
        ) : null}
        <text
          x={158 + barWidth}
          y={y + 13}
          fill={row.invalid ? '#64748b' : '#111827'}
          fontSize="10"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          {row.f1.toFixed(2)}%
        </text>
      </g>
    )
  }

  return (
    <div>
      <svg
        viewBox="0 0 440 252"
        className="h-auto w-full"
        role="img"
        aria-label="Horizontal bar chart of minority-class F1 score on the sealed test set. Focal Loss 54.45%, Stacking Ensemble 54.44%, CNN-LSTM 54.36%, XGBoost 53.30%, honest CTGAN 52.90%, honest SMOTE-ENN 51.22%. A deliberately leaky CTGAN run reached 58.14% but is invalid due to data leakage."
      >
        {[0, 20, 40, 60].map((tick) => {
          const x = 152 + (tick / MAX_F1) * 260
          return (
            <g key={tick}>
              <line x1={x} y1="4" x2={x} y2="228" stroke="#e5e2d9" strokeWidth="1" />
              <text x={x} y="244" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="var(--font-mono)">
                {tick}%
              </text>
            </g>
          )
        })}
        <text x="152" y="-6" fill="#64748b" fontSize="8.5" fontFamily="var(--font-mono)">
          Sealed-test minority-class F1 (0–62% scale)
        </text>

        {honestRows.map((row, i) => renderRow(row, i, 10))}
        <line x1="0" y1="196" x2="440" y2="196" stroke="#d4d0c5" strokeDasharray="3 3" />
        <text x="0" y="208" fill="#64748b" fontSize="8" fontFamily="var(--font-mono)">
          Evaluation integrity check (excluded from honest comparison):
        </text>
        {invalidRows.map((row, i) => renderRow(row, i, 206))}
      </svg>

      <div className="mt-3 border-t border-paper-200 pt-2.5">
        <button
          type="button"
          onClick={() => setShowTable((v) => !v)}
          aria-expanded={showTable}
          aria-controls="bnpl-chart-table"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-medium text-teal-700 hover:text-teal-800"
        >
          {showTable ? 'Hide exact data table' : 'View exact data table & AUC-ROC'}
        </button>
        <table id="bnpl-chart-table" className="sr-only">
          <caption>Verified model comparison on the sealed test set (BNPL Vulnerability Predictor dissertation)</caption>
          <thead>
            <tr><th>Model</th><th>Minority F1 (%)</th><th>AUC-ROC</th><th>Note</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.model}><td>{r.model}</td><td>{r.f1.toFixed(2)}%</td><td>{r.auc ?? '—'}</td><td>{r.note ?? ''}</td></tr>
            ))}
          </tbody>
        </table>
        {showTable ? (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-paper-300 font-mono text-[10px] tracking-wide text-slate-600 uppercase">
                  <th scope="col" className="py-2 pr-3">Model</th>
                  <th scope="col" className="py-2 pr-3">F1 (%)</th>
                  <th scope="col" className="py-2 pr-3">AUC-ROC</th>
                  <th scope="col" className="py-2">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-200">
                {rows.map((r) => (
                  <tr key={r.model} className={r.highlight ? 'bg-teal-700/[0.06] font-semibold' : ''}>
                    <td className="py-2 pr-3 text-slate-800">{r.model}</td>
                    <td className="py-2 pr-3 font-mono tabular">{r.f1.toFixed(2)}</td>
                    <td className="py-2 pr-3 font-mono tabular">{r.auc?.toFixed(4) ?? '—'}</td>
                    <td className="py-2 text-slate-600">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  )
}

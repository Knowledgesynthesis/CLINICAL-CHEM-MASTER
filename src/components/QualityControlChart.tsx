import { useId, useState } from 'react'

const runs = [
  {
    label: 'Set A',
    scores: [-1.1, -0.8, -0.6, -0.2, 0.1, 0.5, 0.8, 1.2],
    interpretation: 'The control rises on seven consecutive transitions. All eight values remain within ±2 SD. Review the trend against the assay’s QC plan and the timing of reagent or calibration changes. This series alone does not meet the 1₃s or 2₂s rejection rule.',
  },
  {
    label: 'Set B',
    scores: [-0.4, 0.5, -0.3, 0.2, 0.7, 0.4, 2.3, 2.6],
    interpretation: 'Runs 7 and 8 are +2.3 and +2.6 SD for the same control level. They meet the 2₂s rejection rule across consecutive runs. Hold affected results and investigate a possible systematic shift.',
  },
  {
    label: 'Set C',
    scores: [0.3, -0.4, 0.6, -0.2, 0.1, 0.7, -0.5, -3.3],
    interpretation: 'Run 8 is −3.3 SD. This single result meets the 1₃s rejection rule. Hold affected results and investigate. The isolated point does not establish the cause of the failure.',
  },
]

const controlMean = 100
const controlSD = 2
const levels = [3, 2, 1, 0, -1, -2, -3]

function plotY(score: number) {
  return 122 - score * 25
}

function signed(value: number) {
  return value > 0 ? `+${value}` : String(value).replace('-', '−')
}

export function QualityControlChart() {
  const [selected, setSelected] = useState(0)
  const chartId = useId()
  const { scores, interpretation } = runs[selected]
  const points = scores.map((value, index) => ({ x: 52 + index * 49, y: plotY(value) }))

  return (
    <figure className="space-y-4 rounded-lg border bg-background p-3 sm:p-5">
      <figcaption>
        <p className="font-semibold">Read eight runs of a glucose control</p>
        <p className="text-sm text-muted-foreground">These simulated runs use one control level with a mean of 100 mg/dL and an SD of 2 mg/dL. Which pattern needs investigation?</p>
      </figcaption>

      <label className="inline-flex flex-wrap items-center gap-2 text-sm font-medium">
        Control series
        <select
          className="rounded-md border bg-background px-3 py-2"
          value={selected}
          onChange={event => setSelected(Number(event.target.value))}
        >
          {runs.map((run, index) => <option key={run.label} value={index}>{run.label}</option>)}
        </select>
      </label>

      <svg
        viewBox="0 0 422 254" role="img" aria-labelledby={chartId}
        className="mx-auto block w-full max-w-xl"
      >
        <title id={chartId}>{runs[selected].label} glucose control, SD from the mean by run. Values in order: {scores.map(signed).join(', ')} SD.</title>
        <text x="5" y="17" fill="currentColor" fontSize="13">SD from mean</text>
        {levels.map(level => (
          <g key={level}>
            <line
              x1="43" x2="406" y1={plotY(level)} y2={plotY(level)}
              stroke="currentColor" strokeOpacity={level === 0 ? 0.7 : 0.3}
              strokeDasharray={level === 0 ? undefined : '4 4'}
            />
            <text x="34" y={plotY(level) + 4} textAnchor="end" fill="currentColor" fontSize="14">{signed(level)}</text>
          </g>
        ))}
        <polyline
          points={points.map(({ x, y }) => `${x},${y}`).join(' ')}
          fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary"
        />
        {points.map(({ x, y }, index) => (
          <g key={index}>
            <circle cx={x} cy={y} r="4" fill="currentColor" className="text-primary" />
            <text x={x} y="226" textAnchor="middle" fill="currentColor" fontSize="14">{index + 1}</text>
          </g>
        ))}
        <text x="224" y="248" textAnchor="middle" fill="currentColor" fontSize="14">Run</text>
      </svg>

      <div key={selected} className="space-y-3 text-sm">
        <details>
          <summary className="cursor-pointer font-medium">View control values</summary>
          <table className="mt-2 w-full text-left tabular-nums">
            <caption className="sr-only">{runs[selected].label} control measurements</caption>
            <thead className="border-b">
              <tr><th scope="col" className="py-1">Run</th><th scope="col">Glucose (mg/dL)</th><th scope="col">SD from mean</th></tr>
            </thead>
            <tbody>
              {scores.map((score, index) => (
                <tr key={index} className="border-b">
                  <th scope="row" className="py-1 font-normal">{index + 1}</th>
                  <td>{(controlMean + controlSD * score).toFixed(1)}</td>
                  <td>{signed(score)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        <details>
          <summary className="cursor-pointer font-semibold text-primary">Reveal interpretation</summary>
          <p className="mt-2">{interpretation}</p>
        </details>
      </div>
    </figure>
  )
}

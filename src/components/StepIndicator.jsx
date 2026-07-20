const STEPS = ['Pilih Cedant', 'Pilih File', 'Konfirmasi']
const ACCENT = '#0f766e'

/**
 * @param {{ step: number }} props  — step is 1-based (1 | 2 | 3)
 */
export default function StepIndicator({ step }) {
  return (
    <div className="d-flex flex-column gap-2" style={{ maxWidth: 360 }}>
      {/* Segmented bar */}
      <div className="d-flex gap-1">
        {STEPS.map((_, i) => {
          const num = i + 1
          const filled = step >= num
          return (
            <div
              key={num}
              style={{
                height: 5,
                flex: 1,
                borderRadius: 3,
                background: filled ? ACCENT : '#e2e8f0',
                transition: 'background .3s',
              }}
            />
          )
        })}
      </div>

      {/* Labels */}
      <div className="d-flex justify-content-between">
        {STEPS.map((label, i) => {
          const num = i + 1
          const active = step === num
          const done = step > num
          return (
            <span
              key={label}
              style={{
                fontSize: 10.5,
                fontWeight: active ? 700 : 500,
                color: active || done ? ACCENT : '#94a3b8',
              }}
            >
              {label}
            </span>
          )
        })}
      </div>
    </div>
  )
}
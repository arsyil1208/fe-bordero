const STEPS = ['Pilih Cedant', 'Pilih File', 'Konfirmasi']

/**
 * @param {{ step: number }} props  — step is 1-based (1 | 2 | 3)
 */
export default function StepIndicator({ step }) {
  return (
    <div className="d-flex align-items-center">
      {STEPS.map((label, i) => {
        const num = i + 1
        const done = step > num
        const active = step === num

        return (
          <div key={label} className="d-flex align-items-center">
            {/* Circle + label */}
            <div className="d-flex align-items-center gap-1">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                style={{
                  width: 26,
                  height: 26,
                  fontSize: 11,
                  background: done ? '#10b981' : active ? '#6366f1' : '#e2e8f0',
                  color: done || active ? '#fff' : '#94a3b8',
                  boxShadow: active ? '0 0 0 4px rgba(99,102,241,0.15)' : 'none',
                  transition: 'all .3s',
                }}
              >
                {done ? <i className="bi bi-check" /> : num}
              </div>

              <span
                className="d-none d-md-inline"
                style={{
                  fontSize: 11,
                  fontWeight: active ? 600 : 400,
                  color: active ? '#6366f1' : done ? '#10b981' : '#94a3b8',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </span>
            </div>

            {/* Connector line (skip after last step) */}
            {i < STEPS.length - 1 && (
              <div
                className="mx-2"
                style={{
                  width: 28,
                  height: 2,
                  background: done ? '#10b981' : '#e2e8f0',
                  transition: 'background .3s',
                  flexShrink: 0,
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

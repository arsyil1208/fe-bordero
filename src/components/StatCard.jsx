/**
 * @param {{
 *   icon: string,
 *   iconBg: string,
 *   iconColor: string,
 *   value: string,
 *   label: string,
 *   trend: string,
 *   trendUp: boolean
 * }} props
 */
export default function StatCard({ icon, iconBg, iconColor, value, label, trend, trendUp }) {
  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body d-flex align-items-center gap-3 py-3">
        {/* Icon */}
        <div
          className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
          style={{ width: 46, height: 46, background: iconBg }}
        >
          <i className={`bi ${icon}`} style={{ fontSize: 20, color: iconColor }} />
        </div>

        {/* Value + label */}
        <div className="flex-grow-1">
          <div className="fw-bold text-dark" style={{ fontSize: 22, lineHeight: 1 }}>
            {value}
          </div>
          <div className="text-secondary" style={{ fontSize: 12, marginTop: 2 }}>
            {label}
          </div>
        </div>

        {/* Trend badge */}
        <span
          className="badge rounded-pill"
          style={{
            fontSize: 11,
            fontWeight: 600,
            background: trendUp ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
            color: trendUp ? '#15803d' : '#b91c1c',
          }}
        >
          {trend}
        </span>
      </div>
    </div>
  )
}

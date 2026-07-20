import CedantSearch from './CedantSearch'
import { PRODUCTS, PLANS } from '../constants/data'

/**
 * @param {{
 *   cedant: object|null, onCedantChange: (c: object|null) => void,
 *   product: string, onProductChange: (v: string) => void,
 *   plan: string, onPlanChange: (v: string) => void,
 *   periodType: 'single'|'range', onPeriodTypeChange: (v: string) => void,
 *   startPeriod: string, onStartPeriodChange: (v: string) => void,
 *   endPeriod: string, onEndPeriodChange: (v: string) => void,
 *   onRefresh: () => void,
 *   onProcess: () => void,
 *   onDownload: () => void,
 *   loading?: boolean,
 * }} props
 */
export default function BorderoFilterBar({
  cedant, onCedantChange,
  product, onProductChange,
  plan, onPlanChange,
  periodType, onPeriodTypeChange,
  startPeriod, onStartPeriodChange,
  endPeriod, onEndPeriodChange,
  onRefresh, onProcess, onDownload,
  loading = false,
}) {
  return (
    <div className="rounded-4 mb-3 p-4" style={{ background: '#fff', border: '1px solid #e2e8f0' }}>

      {/* Baris 1 — Cedant / Product / Plan */}
      <div className="d-flex flex-wrap gap-3 mb-3">
        <div style={{ flex: '1 1 260px', minWidth: 220 }}>
          <label className="form-label fw-semibold text-secondary" style={{ fontSize: 12 }}>
            Cedant
          </label>
          <CedantSearch selected={cedant} onSelect={onCedantChange} />
        </div>

        <div style={{ flex: '0 1 200px', minWidth: 160 }}>
          <label className="form-label fw-semibold text-secondary" style={{ fontSize: 12 }}>
            Product
          </label>
          <select
            className="form-select form-select-sm"
            style={{ fontSize: 13 }}
            value={product}
            onChange={(e) => onProductChange(e.target.value)}
          >
            <option value="">Semua</option>
            {PRODUCTS.map((p) => (
              <option key={p.code} value={p.code}>{p.name}</option>
            ))}
          </select>
        </div>

        <div style={{ flex: '0 1 200px', minWidth: 160 }}>
          <label className="form-label fw-semibold text-secondary" style={{ fontSize: 12 }}>
            Plan
          </label>
          <select
            className="form-select form-select-sm"
            style={{ fontSize: 13 }}
            value={plan}
            onChange={(e) => onPlanChange(e.target.value)}
          >
            <option value="">Semua</option>
            {PLANS.map((p) => (
              <option key={p.code} value={p.code}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Baris 2 — Periode (kiri) & tombol aksi (kanan) */}
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 pt-3" style={{ borderTop: '1px solid #f1f5f9' }}>
        <div className="d-flex flex-wrap align-items-end gap-2">
          <div>
            <label className="form-label fw-semibold text-secondary d-block" style={{ fontSize: 12 }}>
              Tipe Periode
            </label>
            <select
              className="form-select form-select-sm"
              style={{ fontSize: 13, width: 110 }}
              value={periodType}
              onChange={(e) => onPeriodTypeChange(e.target.value)}
            >
              <option value="single">Single</option>
              <option value="range">Range</option>
            </select>
          </div>

          <div>
            <label className="form-label fw-semibold text-secondary d-block" style={{ fontSize: 12 }}>
              {periodType === 'range' ? 'Dari' : 'Periode'}
            </label>
            <input
              type="month"
              className="form-control form-control-sm"
              style={{ fontSize: 13, width: 150 }}
              value={startPeriod}
              onChange={(e) => onStartPeriodChange(e.target.value)}
            />
          </div>

          {periodType === 'range' && (
            <div>
              <label className="form-label fw-semibold text-secondary d-block" style={{ fontSize: 12 }}>
                Sampai
              </label>
              <input
                type="month"
                className="form-control form-control-sm"
                style={{ fontSize: 13, width: 150 }}
                value={endPeriod}
                onChange={(e) => onEndPeriodChange(e.target.value)}
              />
            </div>
          )}
        </div>

        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-sm border rounded-3 d-flex align-items-center justify-content-center"
            style={{ width: 34, height: 34, padding: 0, background: '#f8fafc', flexShrink: 0 }}
            title="Refresh"
            onClick={onRefresh}
            disabled={loading}
          >
            <i className={`bi bi-arrow-clockwise ${loading ? 'spin' : ''}`} style={{ fontSize: 13 }} />
          </button>
          <button
            className="btn btn-sm text-white fw-semibold px-3"
            style={{ fontSize: 12.5, background: '#334155', border: 'none', whiteSpace: 'nowrap' }}
            onClick={onProcess}
            disabled={loading}
          >
            Process
          </button>
          <button
            className="btn btn-sm fw-semibold px-3"
            style={{ fontSize: 12.5, background: '#fff', color: '#334155', border: '1px solid #cbd5e1', whiteSpace: 'nowrap' }}
            onClick={onDownload}
            disabled={loading}
          >
            Unduh
          </button>
        </div>
      </div>
    </div>
  )
}